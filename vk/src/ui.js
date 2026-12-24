/* VK-only: показываем портрет после обработки и повторяем проверку рекламы,
   пока открыта головоломка. Ошибки рисунка не должны блокировать диалог. */
(function () {
  'use strict';
  function preparePortrait(frame, img, src, fit) {
    frame.style.visibility = 'hidden';
    img.onload = function () {
      try { fit(img, src); }
      catch (error) { console.warn('Не удалось обработать портрет:', error); }
      frame.style.visibility = '';
    };
    img.onerror = function () { frame.style.visibility = ''; };
  }
  function refreshPuzzleAds(isLive, update) {
    if (!isLive()) return;
    window.VKGame.refreshAds().then(function () {
      if (!isLive()) return;
      update();
      setTimeout(function () { refreshPuzzleAds(isLive, update); }, 30000);
    });
  }
  // Каждое действие требует отдельного добровольного подтверждения. Параллельные
  // запросы блокируются, пока платформа не ответит или не произойдёт тайм-аут.
  var requestingReward = false;
  function requestAdReward(description, onSuccess, onFailure) {
    if (requestingReward) return;
    requestingReward = true;
    function fail() { requestingReward = false; onFailure(); }
    function show() {
      try {
        window.VKGame.rewarded(onSuccess, function (result) {
          requestingReward = false;
          if (!result) onFailure();
        }, description);
      } catch (_) { fail(); }
    }
    if (window.VKGame.adsAvailable()) { show(); return; }
    window.VKGame.refreshAds().then(function (ready) {
      if (ready) show(); else fail();
    }, fail);
  }
  // Стрелка — только на существующей зоне выхода; нажатия не меняются.
  function drawExitGuide(ctx, spots) {
    var exit = spots.find(function (spot) { return spot.exit; });
    if (!exit) return;
    var x = exit.a * 10, y = exit.b * 10;
    ctx.save();
    ctx.lineJoin = 'miter';
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#4a291e';
    ctx.fillStyle = '#ffda87';
    ctx.beginPath();
    ctx.moveTo(x - 9, y - 20);
    ctx.lineTo(x + 9, y - 20);
    ctx.lineTo(x + 9, y + 3);
    ctx.lineTo(x + 21, y + 3);
    ctx.lineTo(x, y + 24);
    ctx.lineTo(x - 21, y + 3);
    ctx.lineTo(x - 9, y + 3);
    ctx.closePath();
    ctx.stroke(); ctx.fill(); ctx.restore();
  }
  window.VKUI = Object.freeze({preparePortrait:preparePortrait, refreshPuzzleAds:refreshPuzzleAds,
    requestAdReward:requestAdReward, drawExitGuide:drawExitGuide});
})();
