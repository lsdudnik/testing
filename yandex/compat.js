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
  // DOM-методы, отсутствующие в старых Safari/Android Browser.
  function fragment(args) {
    var f = document.createDocumentFragment();
    for (var i = 0; i < args.length; i++) {
      var node = args[i];
      f.appendChild(node instanceof Node ? node : document.createTextNode(String(node)));
    }
    return f;
  }
  [Element.prototype, Document.prototype, DocumentFragment.prototype].forEach(function (proto) {
    if (!proto.append) proto.append = function () { this.appendChild(fragment(arguments)); };
    if (!proto.prepend) proto.prepend = function () { this.insertBefore(fragment(arguments), this.firstChild); };
  });
  [Element.prototype, CharacterData.prototype, DocumentType.prototype].forEach(function (proto) {
    if (!proto.remove) proto.remove = function () { if (this.parentNode) this.parentNode.removeChild(this); };
    if (!proto.after) proto.after = function () {
      if (this.parentNode) this.parentNode.insertBefore(fragment(arguments), this.nextSibling);
    };
    if (!proto.replaceWith) proto.replaceWith = function () {
      if (this.parentNode) this.parentNode.replaceChild(fragment(arguments), this);
    };
  });
  if (!Element.prototype.matches) Element.prototype.matches = Element.prototype.webkitMatchesSelector || Element.prototype.msMatchesSelector;
  if (!Element.prototype.closest) Element.prototype.closest = function (selector) {
    var node = this;
    while (node && node.nodeType === 1) { if (node.matches(selector)) return node; node = node.parentElement; }
    return null;
  };
  if (!window.CSS || !window.CSS.supports || !window.CSS.supports('display', 'grid') || !window.CSS.supports('--test', '0')) {
    document.documentElement.classList.add('legacy-browser');
  }
  if (!Element.prototype.replaceChildren) Element.prototype.replaceChildren = function () {
    while (this.firstChild) this.removeChild(this.firstChild);
    this.append.apply(this, arguments);
  };
  if (!("isConnected" in Node.prototype)) Object.defineProperty(Node.prototype, 'isConnected', {
    get: function () { return document.documentElement.contains(this); }
  });
  if (!window.ResizeObserver) {
    window.ResizeObserver = function (callback) {
      var nodes = [], timer = null;
      function notify() {
        timer = null;
        callback(nodes.map(function (node) { return {target: node, contentRect: node.getBoundingClientRect()}; }));
      }
      function resize() { if (timer === null) timer = setTimeout(notify, 0); }
      this.observe = function (node) { if (nodes.indexOf(node) < 0) nodes.push(node); resize(); };
      this.unobserve = function (node) { var i = nodes.indexOf(node); if (i >= 0) nodes.splice(i, 1); };
      this.disconnect = function () { nodes = []; window.removeEventListener('resize', resize); if (timer !== null) clearTimeout(timer); timer = null; };
      window.addEventListener('resize', resize);
    };
  }
  if (window.CanvasRenderingContext2D) {
    var canvas = CanvasRenderingContext2D.prototype;
    if (!canvas.ellipse) canvas.ellipse = function (x, y, rx, ry, rotation, start, end, anticlockwise) {
      this.save(); this.translate(x, y); this.rotate(rotation); this.scale(rx, ry);
      this.arc(0, 0, 1, start, end, anticlockwise); this.restore();
    };
    if (!canvas.roundRect) canvas.roundRect = function (x, y, width, height, radius) {
      var r = Math.max(0, Math.min(Number(radius) || 0, Math.abs(width) / 2, Math.abs(height) / 2));
      this.moveTo(x + r, y); this.lineTo(x + width - r, y); this.arcTo(x + width, y, x + width, y + r, r);
      this.lineTo(x + width, y + height - r); this.arcTo(x + width, y + height, x + width - r, y + height, r);
      this.lineTo(x + r, y + height); this.arcTo(x, y + height, x, y + height - r, r);
      this.lineTo(x, y + r); this.arcTo(x, y, x + r, y, r); this.closePath(); return this;
    };
  }
  if (!('open' in document.createElement('details'))) {
    document.addEventListener('click', function (event) {
      var summary = event.target.closest && event.target.closest('summary');
      if (!summary || !summary.parentNode || summary.parentNode.tagName.toLowerCase() !== 'details') return;
      var details = summary.parentNode;
      if (details.hasAttribute('open')) details.removeAttribute('open'); else details.setAttribute('open', '');
    });
  }
  window.buroDialog = function (dialog) {
    if (typeof dialog.showModal !== 'function') window.dialogPolyfill.registerDialog(dialog);
  };
})();
