function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
/* Облако Яндекс Игр: локальная копия остаётся основной и доступна без сети. */
(function () {
  'use strict';

  var STORY = 'buro.story.3',
    ENDINGS = 'buro.endings',
    CLOUD_KEY = 'buroSave';
  var INTERVAL = 4000,
    START_TIMEOUT = 6000,
    RETRY = 15000;
  var player = null,
    timer = null,
    writing = false,
    dirty = false,
    lastWrite = 0;
  var writeTimes = [];
  var syncStatus = 'local';
  function readLocal() {
    var story = localStorage.getItem(STORY),
      endings = localStorage.getItem(ENDINGS);
    if (story === null && endings === null) return null;
    var value = {
      version: 1,
      story: story,
      endings: endings
    };
    if (!valid(value)) throw new Error('Некорректное локальное сохранение');
    return value;
  }
  function utf8Size(text) {
    var size = 0;
    for (var i = 0; i < text.length; i++) {
      var c = text.charCodeAt(i);
      if (c < 0x80) size++;else if (c < 0x800) size += 2;else if (c >= 0xd800 && c <= 0xdbff && i + 1 < text.length && text.charCodeAt(i + 1) >= 0xdc00 && text.charCodeAt(i + 1) <= 0xdfff) {
        size += 4;
        i++;
      } else size += 3;
    }
    return size;
  }
  function valid(value) {
    if (!value || value.version !== 1 || value.story !== null && typeof value.story !== 'string' || value.endings !== null && typeof value.endings !== 'string') return false;
    if ((value.story || '').length + (value.endings || '').length > 150000 || utf8Size(JSON.stringify(_defineProperty({}, CLOUD_KEY, value))) > 190000) return false;
    try {
      if (value.story !== null) {
        var parsed = JSON.parse(value.story);
        if (!parsed || _typeof(parsed) !== 'object' || Array.isArray(parsed)) return false;
      }
      if (value.endings !== null) {
        var _parsed = JSON.parse(value.endings);
        if (!Array.isArray(_parsed) || !_parsed.every(function (x) {
          return Number.isInteger(x);
        })) return false;
      }
      return true;
    } catch (_) {
      return false;
    }
  }
  function same(a, b) {
    return a.story === b.story && a.endings === b.endings;
  }
  function install(value) {
    var beforeStory = localStorage.getItem(STORY),
      beforeEndings = localStorage.getItem(ENDINGS);
    function put(key, data) {
      if (data === null) localStorage.removeItem(key);else localStorage.setItem(key, data);
    }
    try {
      put(STORY, value.story);
      put(ENDINGS, value.endings);
    } catch (error) {
      try {
        put(STORY, beforeStory);
        put(ENDINGS, beforeEndings);
      } catch (_) {}
      throw error;
    }
  }
  function schedule(delay) {
    if (!player || timer !== null || writing || !dirty) return;
    timer = setTimeout(function () {
      timer = null;
      write();
    }, delay);
  }
  function changed() {
    if (!player) return;
    dirty = true;
    schedule(Math.max(0, INTERVAL - (Date.now() - lastWrite)));
  }
  function write() {
    if (!player || writing || !dirty) return;
    var now = Date.now();
    writeTimes = writeTimes.filter(function (time) {
      return now - time < 300000;
    });
    if (writeTimes.length >= 90) {
      schedule(Math.max(1, 300001 - (now - writeTimes[0])));
      return;
    }
    var value;
    try {
      value = readLocal();
    } catch (_) {
      syncStatus = 'retry';
      schedule(RETRY);
      return;
    }
    if (!value) {
      dirty = false;
      return;
    }
    writing = true;
    dirty = false;
    lastWrite = Date.now();
    writeTimes.push(lastWrite);
    Promise.resolve().then(function () {
      return player.setData(_defineProperty({}, CLOUD_KEY, value), true);
    }).then(function () {
      writing = false;
      syncStatus = 'ready';
      if (dirty) schedule(Math.max(0, INTERVAL - (Date.now() - lastWrite)));
    }, function () {
      writing = false;
      dirty = true;
      syncStatus = 'retry';
      schedule(RETRY);
    });
  }
  function timeout(promise) {
    return new Promise(function (resolve, reject) {
      var id = setTimeout(function () {
        return reject(new Error('Истекло время подключения облака'));
      }, START_TIMEOUT);
      Promise.resolve(promise).then(function (value) {
        clearTimeout(id);
        resolve(value);
      }, function (error) {
        clearTimeout(id);
        reject(error);
      });
    });
  }
  // choose(local, remote) возвращает 'local' или 'cloud'; при ошибке работа только локально.
  function prepare(_x, _x2) {
    return _prepare.apply(this, arguments);
  }
  function _prepare() {
    _prepare = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(getPlayer, choose) {
      var result, local, remote, choice, _t3;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.p = _context2.n) {
          case 0:
            _context2.p = 0;
            if (!(typeof getPlayer !== 'function')) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2, false);
          case 1:
            _context2.n = 2;
            return timeout(Promise.resolve().then(getPlayer).then(/*#__PURE__*/function () {
              var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(candidate) {
                var _t, _t2;
                return _regenerator().w(function (_context) {
                  while (1) switch (_context.n) {
                    case 0:
                      if (!(!candidate || typeof candidate.getData !== 'function' || typeof candidate.setData !== 'function')) {
                        _context.n = 1;
                        break;
                      }
                      throw new Error('Облако недоступно');
                    case 1:
                      _t = candidate;
                      _context.n = 2;
                      return candidate.getData([CLOUD_KEY]);
                    case 2:
                      _t2 = _context.v;
                      return _context.a(2, {
                        candidate: _t,
                        data: _t2
                      });
                  }
                }, _callee);
              }));
              return function (_x3) {
                return _ref.apply(this, arguments);
              };
            }()));
          case 2:
            result = _context2.v;
            local = readLocal();
            if (!(!result.data || _typeof(result.data) !== 'object' || Array.isArray(result.data))) {
              _context2.n = 3;
              break;
            }
            throw new Error('Некорректный ответ облака');
          case 3:
            remote = result.data[CLOUD_KEY] !== undefined ? result.data[CLOUD_KEY] : null;
            if (!(remote !== null && !valid(remote))) {
              _context2.n = 4;
              break;
            }
            throw new Error('Некорректное облачное сохранение');
          case 4:
            if (!(local && remote && !same(local, remote))) {
              _context2.n = 8;
              break;
            }
            _context2.n = 5;
            return choose(local, remote);
          case 5:
            choice = _context2.v;
            if (!(choice === 'cloud')) {
              _context2.n = 6;
              break;
            }
            install(remote);
            _context2.n = 7;
            break;
          case 6:
            if (!(choice !== 'local')) {
              _context2.n = 7;
              break;
            }
            throw new Error('Выбор сохранения отменён');
          case 7:
            _context2.n = 9;
            break;
          case 8:
            if (!local && remote) install(remote);
          case 9:
            player = result.candidate;
            syncStatus = 'ready';
            if (local && (!remote || !same(local, remote)) && (!remote || same(readLocal(), local))) changed();
            return _context2.a(2, true);
          case 10:
            _context2.p = 10;
            _t3 = _context2.v;
            console.warn('Облачное сохранение недоступно в этой сессии:', _t3);
            return _context2.a(2, false);
        }
      }, _callee2, null, [[0, 10]]);
    }));
    return _prepare.apply(this, arguments);
  }
  function flush() {
    if (!player || !dirty || writing) return;
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
    write();
  }
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) flush();
  });
  window.YandexCloud = Object.freeze({
    prepare: prepare,
    changed: changed,
    status: function status() {
      return syncStatus;
    }
  });
})();
