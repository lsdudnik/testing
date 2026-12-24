/* Адаптер VK. Вызов Init должен происходить до загрузки ресурсов игры. */
(function () {
  'use strict';
  var api = window.vkBridge;
  var available = false, adAvailable = false, adRequest = false, adPending = false;
  var hidden = document.hidden, blurred = false, listeners = [], lastPaused = false;
  function isPaused() { return hidden || blurred || adPending; }
  function updatePause() {
    var paused = isPaused();
    if (paused === lastPaused) return;
    lastPaused = paused;
    listeners.slice().forEach(function (fn) { fn(paused); });
  }
  function onPauseChange(fn) {
    listeners.push(fn); fn(isPaused());
    return function () { listeners = listeners.filter(function (entry) { return entry !== fn; }); };
  }
  document.addEventListener('visibilitychange', function () { hidden = document.hidden; updatePause(); });
  window.addEventListener('blur', function () { blurred = true; updatePause(); });
  window.addEventListener('focus', function () { blurred = false; updatePause(); });
  ['keydown', 'keyup', 'click', 'pointerdown', 'pointerup', 'touchstart'].forEach(function (type) {
    document.addEventListener(type, function (event) {
      if (!isPaused()) return;
      if (event.cancelable) event.preventDefault();
      event.stopImmediatePropagation();
    }, true);
  });
  function wait(ms) {
    return new Promise(function (resolve) {
      var remaining = Math.max(0, ms), started = 0, timer = null, unsubscribe = function () {};
      function run(paused) {
        if (timer !== null) { clearTimeout(timer); timer = null; remaining = Math.max(0, remaining - (performance.now() - started)); }
        if (paused) return;
        started = performance.now();
        timer = setTimeout(function () { timer = null; unsubscribe(); resolve(); }, remaining);
      }
      unsubscribe = onPauseChange(run);
    });
  }
  var initialized = new Promise(function (resolve) {
    var settled = false;
    var timer = setTimeout(function () { finish(false); }, 6000);
    function finish(ok) { if (settled) return; settled = true; clearTimeout(timer); available = ok; resolve(); }
    if (!api || typeof api.send !== 'function') return finish(false);
    try { Promise.resolve(api.send('VKWebAppInit', {})).then(function (data) { finish(!!(data && data.result === true)); }, function () { finish(false); }); }
    catch (_) { finish(false); }
  });
  function refreshAds() {
    if (!available || adRequest) return Promise.resolve(false);
    return Promise.resolve().then(function () {
      return api.send('VKWebAppCheckNativeAds', {ad_format:'reward', use_waterfall:false});
    }).then(function (data) { adAvailable = !!(data && data.result === true); return adAvailable; }, function () {
      adAvailable = false; return false;
    });
  }
  function confirmReward(callback, description) {
    var dialog = document.createElement('dialog');
    var text = document.createElement('p');
    var yes = document.createElement('button');
    var no = document.createElement('button');
    var oldFocus = document.activeElement;
    var closed = false;
    dialog.setAttribute('aria-label', 'Подтверждение просмотра рекламы');
    text.textContent = 'Посмотреть рекламу, чтобы ' + (description || 'открыть подробное решение этой головоломки') + '?';
    yes.textContent = 'Посмотреть рекламу'; no.textContent = 'Не сейчас';
    dialog.appendChild(text); dialog.appendChild(yes); dialog.appendChild(no);
    function finish(answer) {
      if (closed) return; closed = true;
      if (dialog.open) dialog.close();
      if (dialog.parentNode) dialog.parentNode.removeChild(dialog);
      if (oldFocus && typeof oldFocus.focus === 'function') oldFocus.focus();
      callback(answer);
    }
    yes.addEventListener('click', function () { finish(true); });
    no.addEventListener('click', function () { finish(false); });
    dialog.addEventListener('cancel', function (event) { event.preventDefault(); finish(false); });
    try {
      document.body.appendChild(dialog);
      if (typeof dialog.showModal !== 'function') window.dialogPolyfill.registerDialog(dialog);
      dialog.showModal(); no.focus();
    } catch (_) { finish(false); }
  }
  function rewarded(onReward, done, description) {
    if (!available || !adAvailable || adRequest || isPaused()) return done(false);
    // Отдельное диалоговое окно, работающее и внутри iframe VK.
    adRequest = true;
    confirmReward(function (consented) {
      if (!consented) { adRequest = false; return done(false); }
      adAvailable = false; adPending = true; updatePause();
      var finished = false;
      // После таймаута повторный запрос запрещён до реального ответа VK.
      var timer = setTimeout(function () { if (finished) return; finished = true; adPending = false; updatePause(); done(false); }, 90000);
      function complete(success) {
        clearTimeout(timer); adRequest = false; adPending = false; updatePause();
        if (!finished) {
          finished = true;
          if (success) onReward();
          done(success);
        }
        refreshAds();
      }
      try {
        Promise.resolve(api.send('VKWebAppShowNativeAds', {ad_format:'reward', use_waterfall:false}))
          .then(function (data) { complete(!!(data && data.result === true)); }, function () { complete(false); });
      } catch (_) { complete(false); }
    }, description);
  }
  window.VKGame = Object.freeze({
    initialized: initialized,
    isAvailable: function () { return available; },
    send: function (name, params) { if (!available) return Promise.reject(new Error('VK Bridge недоступен')); return api.send(name, params); },
    refreshAds: refreshAds,
    adsAvailable: function () { return adAvailable && !adRequest; },
    rewarded: rewarded,
    interstitial: function (done) { done(); },
    ready: function () {}, isPaused: isPaused, onPauseChange: onPauseChange, wait: wait
  });
  initialized.then(refreshAds);
})();
