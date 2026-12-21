function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/* Адаптер отдельной сборки для Яндекс Игр. Офлайн-версия игры его не использует. */
(function () {
  'use strict';

  var sdk = null;
  var readySent = false;
  var platformPaused = false;
  var hidden = document.hidden;
  var blurred = false;
  var adPending = false;
  // После таймаута SDK может всё же открыть рекламу. Не запускаем второй
  // запрос, пока первый не завершится callback-ом, даже если игра продолжилась.
  var unresolvedAd = null;
  var openAds = new Set();
  var lastAdAt = performance.now();
  var AD_INTERVAL = 180000; // Наш добровольный интервал, а не требование платформы.
  var lastPaused = false;
  var pauseListeners = new Set();
  var isPaused = function isPaused() {
    return platformPaused || hidden || blurred || adPending || openAds.size > 0;
  };
  function updatePause() {
    var paused = isPaused();
    if (paused === lastPaused) return;
    lastPaused = paused;
    for (var _i = 0, _arr = _toConsumableArray(pauseListeners); _i < _arr.length; _i++) {
      var listener = _arr[_i];
      listener(paused);
    }
  }
  function onPauseChange(listener) {
    pauseListeners.add(listener);
    listener(isPaused());
    return function () {
      return pauseListeners.delete(listener);
    };
  }
  document.addEventListener('visibilitychange', function () {
    hidden = document.hidden;
    updatePause();
  });
  window.addEventListener('blur', function () {
    blurred = true;
    updatePause();
  });
  window.addEventListener('focus', function () {
    blurred = false;
    updatePause();
  });

  // При платформенной паузе не даём взаимодействовать даже с открытым диалогом.
  for (var _i2 = 0, _arr2 = ['keydown', 'keyup', 'click', 'pointerdown', 'pointerup', 'touchstart']; _i2 < _arr2.length; _i2++) {
    var type = _arr2[_i2];
    document.addEventListener(type, function (event) {
      if (!isPaused()) return;
      if (event.cancelable) event.preventDefault();
      event.stopImmediatePropagation();
    }, true);
  }

  // Таймер игры, который не расходует время во время рекламы или потери фокуса.
  // Он нужен, в частности, чтобы не пропустить показ мелодии в башне.
  function wait(ms) {
    return new Promise(function (resolve) {
      var remaining = Math.max(0, ms);
      var started = 0;
      var timer = null;
      var unsubscribe = function unsubscribe() {};
      function run(paused) {
        if (timer !== null) {
          clearTimeout(timer);
          timer = null;
          remaining = Math.max(0, remaining - (performance.now() - started));
        }
        if (paused) return;
        started = performance.now();
        timer = setTimeout(function () {
          timer = null;
          unsubscribe();
          resolve();
        }, remaining);
      }
      unsubscribe = onPauseChange(run);
    });
  }
  var initialized = new Promise(function (resolve, reject) {
    var settled = false;
    var timeout = setTimeout(function () {
      return fail(new Error('Превышено время подключения SDK'));
    }, 20000);
    function fail(error) {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      reject(error);
    }
    var script = document.createElement('script');
    script.async = true;
    // Путь для архива, загруженного на сервер Яндекс Игр.
    script.src = '/sdk.js';
    script.onerror = function () {
      return fail(new Error('Не удалось загрузить /sdk.js'));
    };
    script.onload = function () {
      if (settled) return;
      Promise.resolve().then(function () {
        if (!window.YaGames || typeof window.YaGames.init !== 'function') {
          throw new Error('SDK Яндекс Игр недоступен');
        }
        return window.YaGames.init();
      }).then(function (instance) {
        var _instance$features;
        if (settled) return;
        if (!instance || typeof instance.on !== 'function' || !((_instance$features = instance.features) !== null && _instance$features !== void 0 && _instance$features.LoadingAPI) || typeof instance.features.LoadingAPI.ready !== 'function') {
          throw new Error('SDK Яндекс Игр инициализирован не полностью');
        }
        // Даже для игры с одним языком платформа требует определить язык при запуске.
        var language = instance.environment.i18n.lang;
        document.documentElement.lang = language === 'ru' ? language : 'ru';
        instance.on('game_api_pause', function () {
          platformPaused = true;
          updatePause();
        });
        instance.on('game_api_resume', function () {
          platformPaused = false;
          updatePause();
        });
        sdk = instance;
        settled = true;
        clearTimeout(timeout);
        resolve();
      }).catch(fail);
    };
    document.head.append(script);
  });
  // Ошибка будет показана загрузочным экраном, когда завершится загрузка ресурсов.
  initialized.catch(function () {});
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
    var _sdk$adv;
    var method = kind === 'rewarded' ? 'showRewardedVideo' : 'showFullscreenAdv';
    if (isPaused() || unresolvedAd || typeof (sdk === null || sdk === void 0 || (_sdk$adv = sdk.adv) === null || _sdk$adv === void 0 ? void 0 : _sdk$adv[method]) !== 'function') {
      done(false);
      return;
    }
    var token = {};
    var finished = false,
      rewarded = false,
      opened = false;
    var watchdog;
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
    watchdog = setTimeout(function () {
      if (!opened) finish();
    }, 10000);
    try {
      sdk.adv[method]({
        callbacks: {
          onOpen: function onOpen() {
            opened = true;
            lastAdAt = performance.now();
            openAds.add(token);
            updatePause();
          },
          onRewarded: function onRewarded() {
            // onRewarded подтверждает награду, даже если SDK ответил позже таймаута.
            if (rewarded || kind !== 'rewarded') return;
            rewarded = true;
            onReward();
          },
          onClose: function onClose() {
            if (unresolvedAd === token) unresolvedAd = null;
            // SDK может ответить после истечения таймера ожидания открытия.
            if (finished) {
              openAds.delete(token);
              updatePause();
              return;
            }
            finish();
          },
          onError: function onError() {
            if (unresolvedAd === token) unresolvedAd = null;
            if (finished) {
              openAds.delete(token);
              updatePause();
              return;
            }
            finish();
          }
        }
      });
    } catch (_) {
      if (unresolvedAd === token) unresolvedAd = null;
      finish();
    }
  }
  function interstitial(done) {
    if (performance.now() - lastAdAt < AD_INTERVAL) return done();
    showAd('interstitial', function () {}, done);
  }
  function rewarded(onReward, done) {
    showAd('rewarded', onReward, done);
  }
  window.YandexBridge = Object.freeze({
    initialized: initialized,
    getPlayer: getPlayer,
    ready: ready,
    isPaused: isPaused,
    onPauseChange: onPauseChange,
    wait: wait,
    interstitial: interstitial,
    rewarded: rewarded
  });
})();
