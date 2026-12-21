/* Ограниченные дополнения для браузеров без отдельных современных API.
   Это не полифилл старого синтаксиса, CSS Grid или формата WebP. */
(function () {
  if (!Array.prototype.at) Object.defineProperty(Array.prototype, 'at', {
    configurable: true, writable: true, value: function (index) {
      var length = this.length >>> 0;
      var n = Number(index) || 0;
      n = n < 0 ? Math.ceil(n) : Math.floor(n);
      if (n < 0) n += length;
      return n < 0 || n >= length ? undefined : this[n];
    }
  });
  if (!Promise.allSettled) Promise.allSettled = function (items) {
    return Promise.all(Array.from(items, function (item) {
      return Promise.resolve(item).then(function (value) {
        return { status: 'fulfilled', value: value };
      }, function (reason) {
        return { status: 'rejected', reason: reason };
      });
    }));
  };
  if (!Element.prototype.replaceChildren) Element.prototype.replaceChildren = function () {
    while (this.firstChild) this.removeChild(this.firstChild);
    this.append.apply(this, arguments);
  };
  window.buroDialog = function (dialog) {
    if (typeof dialog.showModal !== 'function') window.dialogPolyfill.registerDialog(dialog);
  };
})();
