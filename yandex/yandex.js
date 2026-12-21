/* Адаптер отдельной сборки для Яндекс Игр. Офлайн-версия игры его не использует. */
(() => {
  'use strict';

  let sdk = null;
  let readySent = false;
  let platformPaused = false;
  let hidden = document.hidden;
  let blurred = false;
  let adPending = false;
  // После таймаута SDK может всё же открыть рекламу. Не запускаем второй
  // запрос, пока первый не завершится callback-ом, даже если игра продолжилась.
  let unresolvedAd = null;
  const openAds = new Set();
  let lastAdAt = performance.now();
  const AD_INTERVAL = 180000; // Наш добровольный интервал, а не требование платформы.
  let lastPaused = false;
  const pauseListeners = new Set();

  const isPaused = () => platformPaused || hidden || blurred || adPending || openAds.size > 0;
  function updatePause() {
    const paused = isPaused();
    if (paused === lastPaused) return;
    lastPaused = paused;
    for (const listener of [...pauseListeners]) listener(paused);
  }
  function onPauseChange(listener) {
    pauseListeners.add(listener);
    listener(isPaused());
    return () => pauseListeners.delete(listener);
  }

  document.addEventListener('visibilitychange', () => {
    hidden = document.hidden;
    updatePause();
  });
  window.addEventListener('blur', () => { blurred = true; updatePause(); });
  window.addEventListener('focus', () => { blurred = false; updatePause(); });

  // При платформенной паузе не даём взаимодействовать даже с открытым диалогом.
  for (const type of ['keydown', 'keyup', 'click', 'pointerdown', 'pointerup', 'touchstart']) {
    document.addEventListener(type, event => {
      if (!isPaused()) return;
      if (event.cancelable) event.preventDefault();
      event.stopImmediatePropagation();
    }, true);
  }

  // Таймер игры, который не расходует время во время рекламы или потери фокуса.
  // Он нужен, в частности, чтобы не пропустить показ мелодии в башне.
  function wait(ms) {
    return new Promise(resolve => {
      let remaining = Math.max(0, ms);
      let started = 0;
      let timer = null;
      let unsubscribe = () => {};
      function run(paused) {
        if (timer !== null) {
          clearTimeout(timer);
          timer = null;
          remaining = Math.max(0, remaining - (performance.now() - started));
        }
        if (paused) return;
        started = performance.now();
        timer = setTimeout(() => {
          timer = null;
          unsubscribe();
          resolve();
        }, remaining);
      }
      unsubscribe = onPauseChange(run);
    });
  }

  const initialized = new Promise((resolve, reject) => {
    let settled = false;
    const timeout = setTimeout(() => fail(new Error('Превышено время подключения SDK')), 20000);
    function fail(error) {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      reject(error);
    }
    const script = document.createElement('script');
    script.async = true;
    // Путь для архива, загруженного на сервер Яндекс Игр.
    script.src = '/sdk.js';
    script.onerror = () => fail(new Error('Не удалось загрузить /sdk.js'));
    script.onload = () => {
      if (settled) return;
      Promise.resolve().then(() => {
        if (!window.YaGames || typeof window.YaGames.init !== 'function') {
          throw new Error('SDK Яндекс Игр недоступен');
        }
        return window.YaGames.init();
      }).then(instance => {
        if (settled) return;
        if (!instance || typeof instance.on !== 'function' ||
            !instance.features?.LoadingAPI || typeof instance.features.LoadingAPI.ready !== 'function') {
          throw new Error('SDK Яндекс Игр инициализирован не полностью');
        }
        // Даже для игры с одним языком платформа требует определить язык при запуске.
        const language = instance.environment.i18n.lang;
        document.documentElement.lang = language === 'ru' ? language : 'ru';
        instance.on('game_api_pause', () => { platformPaused = true; updatePause(); });
        instance.on('game_api_resume', () => { platformPaused = false; updatePause(); });
        sdk = instance;
        settled = true;
        clearTimeout(timeout);
        resolve();
      }).catch(fail);
    };
    document.head.append(script);
  });
  // Ошибка будет показана загрузочным экраном, когда завершится загрузка ресурсов.
  initialized.catch(() => {});

  function getPlayer() {
    if (!sdk || typeof sdk.getPlayer !== 'function') return Promise.resolve(null);
    return sdk.getPlayer();
  }

  function ready() {
    if (!sdk || readySent) return;
    sdk.features.LoadingAPI.ready();
    readySent = true;
  }

  // Реклама вызывается только по явному действию. Все пути завершаются один раз;
  // пропущенная/недоступная реклама не блокирует продолжение игры.
  function showAd(kind, onReward, done) {
    const method = kind === 'rewarded' ? 'showRewardedVideo' : 'showFullscreenAdv';
    if (isPaused() || unresolvedAd || typeof sdk?.adv?.[method] !== 'function') {
      done(false);
      return;
    }
    const token = {};
    let finished = false, rewarded = false, opened = false;
    let watchdog;
    adPending = true;
    unresolvedAd = token;
    updatePause();
    function finish() {
      if (finished) return;
      finished = true;
      clearTimeout(watchdog);
      adPending = false;
      openAds.delete(token);
      updatePause();
      done(rewarded);
    }
    // Не прерываем уже открытый ролик по таймеру.
    watchdog = setTimeout(() => { if (!opened) finish(); }, 10000);
    try {
      sdk.adv[method]({ callbacks: {
        onOpen() {
          opened = true;
          lastAdAt = performance.now();
          openAds.add(token);
          updatePause();
        },
        onRewarded() {
          // onRewarded подтверждает награду, даже если SDK ответил позже таймаута.
          if (rewarded || kind !== 'rewarded') return;
          rewarded = true;
          onReward();
        },
        onClose() {
          if (unresolvedAd === token) unresolvedAd = null;
          // SDK может ответить после истечения таймера ожидания открытия.
          if (finished) { openAds.delete(token); updatePause(); return; }
          finish();
        },
        onError() {
          if (unresolvedAd === token) unresolvedAd = null;
          if (finished) { openAds.delete(token); updatePause(); return; }
          finish();
        }
      }});
    } catch (_) { if (unresolvedAd === token) unresolvedAd = null; finish(); }
  }
  function interstitial(done) {
    if (performance.now() - lastAdAt < AD_INTERVAL) return done();
    showAd('interstitial', () => {}, done);
  }
  function rewarded(onReward, done) { showAd('rewarded', onReward, done); }

  window.YandexBridge = Object.freeze({ initialized, getPlayer, ready, isPaused, onPauseChange, wait, interstitial, rewarded });
})();
