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
  // Рисуем указатель только там, где уже существует игровая зона выхода.
  // Обработка нажатий остаётся прежней, включая запреты перехода по сюжету.
  function drawExitGuide(ctx, spots) {
    var exit = spots.find(function (spot) { return spot.exit; });
    if (!exit) return;
    var x = exit.a * 10, y = exit.b * 10;
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#4a291e';
    ctx.fillStyle = '#ffda87';
    ctx.beginPath();
    ctx.moveTo(x - 14, y - 18);
    ctx.lineTo(x + 14, y - 18);
    ctx.lineTo(x + 14, y + 3);
    ctx.lineTo(x + 30, y + 3);
    ctx.lineTo(x, y + 28);
    ctx.lineTo(x - 30, y + 3);
    ctx.lineTo(x - 14, y + 3);
    ctx.closePath();
    ctx.stroke(); ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.font = 'bold 27px sans-serif';
    ctx.lineWidth = 5;
    ctx.strokeText('Выход', x, y - 23);
    ctx.fillText('Выход', x, y - 23);
    ctx.restore();
  }
  window.VKUI = Object.freeze({preparePortrait:preparePortrait, refreshPuzzleAds:refreshPuzzleAds, drawExitGuide:drawExitGuide});
})();
