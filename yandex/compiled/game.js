'use strict';

/* ── Мягкая анимация и свет · BuroFX ────────────────────────────────────────
   Подключается к движку тремя вызовами из draw():
     BuroFX.back(a, room, t, dt, RM)   – свет за персонажами (камин, лампы, окна, лучи)
     BuroFX.glint / BuroFX.twinkle     – мягкое мерцание у предметов, которые можно взять
     BuroFX.front(a, room, t, dt, RM)  – пылинки, снег квартала, тёплый отсвет на героях, виньетка
   Данные об источниках света (FXDATA) запечены из самих фонов скриптом tools/bake.py.
   При prefers-reduced-motion свет остаётся, но не мерцает и не двигается. */
/* ── Мягкая анимация и свет · BuroFX ────────────────────────────────────────
   Подключается к движку тремя вызовами из draw():
     BuroFX.back(a, room, t, dt, RM)   – свет за персонажами (камины и печи, лампы, окна, лучи)
     BuroFX.glint / BuroFX.twinkle     – мягкое мерцание у предметов, которые можно взять
     BuroFX.front(a, room, t, dt, RM)  – пылинки, снег квартала, тёплый отсвет на героях, виньетка
   Данные об источниках света (FXDATA) запечены из самих фонов скриптом tools/bake.py.
   При prefers-reduced-motion свет остаётся, но не мерцает и не двигается. */
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _globalThis$addEventL, _globalThis$addEventL2, _document$fonts, _document$getElementB, _document$getElementB2;
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _toArray(r) { return _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableRest(); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _createForOfIteratorHelper(r, t) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!e) { if (Array.isArray(r) || (e = _unsupportedIterableToArray(r)) || t && r && "number" == typeof r.length) { e && (r = e); var _n3 = 0, F = function F() {}; return { s: F, n: function n() { return _n3 >= r.length ? { done: !0 } : { done: !1, value: r[_n3++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, i = !1; return { s: function s() { e = e.call(r); }, n: function n() { var r = e.next(); return a = r.done, r; }, e: function e(r) { i = !0, o = r; }, f: function f() { try { if (!a) { var r = e.return; if (null != r && (r = r.call(e), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (i) throw o; } } }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
var BuroFX = function () {
  var D = {
    "0": {
      "lamps": [{
        "x": 1234,
        "y": 349,
        "r": 69,
        "c": [248, 240, 235],
        "k": 0.93,
        "cool": false
      }, {
        "x": 881,
        "y": 299,
        "r": 57,
        "c": [252, 241, 174],
        "k": 0.79,
        "cool": false
      }, {
        "x": 999,
        "y": 859,
        "r": 56,
        "c": [251, 227, 226],
        "k": 0.69,
        "cool": false
      }],
      "sparks": [{
        "x": 270,
        "y": 48,
        "s": 7,
        "c": [254, 247, 222],
        "cool": false
      }, {
        "x": 1441,
        "y": 340,
        "s": 18,
        "c": [248, 240, 239],
        "cool": true
      }, {
        "x": 492,
        "y": 270,
        "s": 12,
        "c": [253, 249, 212],
        "cool": false
      }, {
        "x": 1259,
        "y": 36,
        "s": 7,
        "c": [253, 249, 218],
        "cool": false
      }, {
        "x": 466,
        "y": 55,
        "s": 8,
        "c": [253, 247, 220],
        "cool": false
      }, {
        "x": 261,
        "y": 281,
        "s": 7,
        "c": [249, 244, 215],
        "cool": false
      }, {
        "x": 1041,
        "y": 832,
        "s": 9,
        "c": [245, 249, 252],
        "cool": true
      }, {
        "x": 1176,
        "y": 36,
        "s": 7,
        "c": [254, 250, 225],
        "cool": false
      }, {
        "x": 304,
        "y": 45,
        "s": 8,
        "c": [254, 248, 213],
        "cool": false
      }, {
        "x": 1296,
        "y": 46,
        "s": 8,
        "c": [254, 249, 223],
        "cool": false
      }, {
        "x": 1333,
        "y": 48,
        "s": 8,
        "c": [254, 248, 220],
        "cool": false
      }, {
        "x": 836,
        "y": 30,
        "s": 17,
        "c": [251, 241, 130],
        "cool": false
      }, {
        "x": 1033,
        "y": 356,
        "s": 10,
        "c": [248, 234, 137],
        "cool": false
      }, {
        "x": 339,
        "y": 37,
        "s": 7,
        "c": [254, 245, 214],
        "cool": false
      }, {
        "x": 424,
        "y": 36,
        "s": 7,
        "c": [253, 249, 222],
        "cool": false
      }, {
        "x": 1336,
        "y": 347,
        "s": 14,
        "c": [250, 247, 245],
        "cool": true
      }, {
        "x": 1132,
        "y": 55,
        "s": 7,
        "c": [254, 246, 214],
        "cool": false
      }, {
        "x": 851,
        "y": 280,
        "s": 18,
        "c": [242, 246, 250],
        "cool": true
      }, {
        "x": 511,
        "y": 815,
        "s": 18,
        "c": [244, 247, 251],
        "cool": true
      }, {
        "x": 1139,
        "y": 814,
        "s": 9,
        "c": [245, 247, 250],
        "cool": true
      }, {
        "x": 1017,
        "y": 280,
        "s": 18,
        "c": [242, 246, 250],
        "cool": true
      }, {
        "x": 1402,
        "y": 751,
        "s": 17,
        "c": [253, 246, 145],
        "cool": false
      }, {
        "x": 936,
        "y": 281,
        "s": 18,
        "c": [242, 248, 252],
        "cool": true
      }, {
        "x": 1476,
        "y": 802,
        "s": 10,
        "c": [251, 238, 216],
        "cool": false
      }, {
        "x": 492,
        "y": 771,
        "s": 18,
        "c": [244, 247, 252],
        "cool": true
      }, {
        "x": 596,
        "y": 209,
        "s": 8,
        "c": [250, 238, 120],
        "cool": false
      }],
      "windows": [[576, 109, 703, 272], [734, 110, 869, 274], [899, 111, 1028, 274]],
      "mask": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAyAAAAHCCAYAAAAXY63IAAAXM0lEQVR42u3da3KjSBaA0fTE7IvUypxamWBlmh9lxhTFIxMShK1zIip6ustCEmDP/SweH8/nMwAAAJzhP1YBAAAgQAAAAAECAAAgQAAAAAECAAAgQAAAAAECAAAIEAAAAAECAAAIEAAAAAECAAAIEAAAQIAAAAAIEAAAQIAAAAAIEAAAQIAAAAACBAAAQIAAAAACBAAAQIAAAAACBAAAECAAAAACBAAAECAAAAACBAAAECAAAIAAAQAAECAAAIAAAQAAECAAAIAAAQAAECAAAIAAAQAABAgAAIAAAQAABAgAAIAAAQAABAgAACBAAAAABAgAACBAAAAABAgAACBAAAAAAQIAACBAAAAAAQIAACBAAAAAAQIAAAgQAAAAAQIAAAgQAAAAAQIAAAgQgFeJX38AgBf6r1UAXCAMQgihDSGkha9rv/5sjY3Pr3/eM5aZRl8TNsRLWvj3VHH9pYn3UbL84WOHy0ozy0kr7y8VxN/aNp17H5+D7Zgqrsel/z5+Dzn7RSrcV9uZ74N08D4EcKqP5/NpLQCvjI/H1//uQgjNytffMiJkuMwc42W2Ga8jRzcaLJuZv9tjuNzbYIAtff23r4G2GW2LbmLoblbe3/gxa9tjuP7bUQQ1heu5xnqcWn4q3KemXluc2Hen1s3U90H39c8j9iEAAQK8lS0/gD4qxkeoMLyvDaBhZpn3sO+32Cl8f6oTCiJu6xDdZg7Gw8fkbo+5AMq1Z11Orcdw0D4wjK2t+2rt+AIQIMBb2TLwzw1dewe6I4b3o4bmrevuTGeuz73r8sz/I7x9/fNRcXmtHyXAT+IkdOCVmo2PaSvHx9bX8krpF27bd/AQH4AAAfiZ4dJWjI+fqA3fv03n94ac+AAECMDFIuTxxusg2Q2qrMPuxOer8VziAxAgAC+MkHfVBoc5/TT9+Uu3jY/9EB+AAAFAfFmXJfHRx+Ntx2MBBAjAD9eFcw/D4f3E0b+3Ox4LIEAAXuReKT7i1x8RwlHajVHRHRAjMXzf8BFAgABk6m9et+dKUFN37f4pESKWfpatV26betyecOiX8RmmL2kNIEAAZuKjH5zasP2k3jgzoP2E4d45IHXEF0TIY+fjmrDtCmhT4WM/AgQIQEY4tBWWEVcGtatHiHuA1NGe/HxNpceVvO4YXLIaECAAuwa4djRclQ5W6eRgOmpwFiE/M6C7nftMzqV42xDC82tffwSfdAACBKBKhGyJj5wASRUGtvvXoBgnBsquUgS14fqf1Fz99Z0dozHMf8LW3+sjrsRlzNgv+v33048L4Go+ns+ntQC8yqt+AC0dgrU1aoamfkPdD4Vrh3+VBsiVf7Pdr4ejX+d9Z0gcvR/eB+Ext/2m9oulfXHuU5At6/rDjyLgTD4BAa7mjN+Yz13956j4iG8cH/37v+onISXb475xPaSwfsGD0v3isRI0AAIEICM2+gH9dsLAWuNcktz4GF69KFZ8/Vferu0v21f7kPgI+efe5JyrERfWV7vyXMMISeIDECAA6+IgNIafDrThnN+a7z2XZCwtxMfU0PhbpYlBurnwPlgaEmthsPU1bImQ4Tp3bxhAgADsHADPipBHxWX1QZMWlvvbI+QxGqp/8m/ml861WNs3U8H3QBPmDw2ci5Dxa4sBQIAArGpHw/vc349d9be9fdCsXX3opwyLW9fzYyE+unCdSwinhfe4dChZTliN72I+tx88Ro9JGcEz9dpaP04AAQKwHh/NaBjMGdTnLm9LXXvW89ylhvtD7doLRUgM/553NHdVqhTKPtVpwp+rbD1C3lWuuoUAaWbiJgQnoAMCBGDTsNtODGjNwtfVjJAzTnyvqTt42R871vNcZIyH+rUIOXN7tIP3eVuIhc8dg/4wQqbiYy641+Iiig9AgADkGQ587czAl7uMpbBY+037LZx34ns/WKdK6+6I1xZ3PN9cZHQLw/Xc+Q05z1nrpo7D97l1X8xZN+3gfXcZATIXH+OLNmz9NOkWAE7mRoTAlY2Hr6X7aEwNauNPSx4L8ZEz9B054NdaR0e/tqXn2/Pehttn6qpTzQnr8sj1vBRgpTcjXIrEklDKuUwwgAAB3jZCSofjnE9VlgawIyLkqIG51mvNHUhT+Pck+xrvLQ7ez9Yh/Cilw33Ja21H73/pudeWlfs6xQfwMg7BAq6uH7ZKbuJ3D+uXM73/kgEsVgyl3MsDp/DvoTs1brLYhuMOf7pqfPTrcy1QuoJ16OIMgAABWBmY1oavnAG5HQzinxlD32coO5yrhqZy9BwxnOdGSDsRIUuPjRmDdsn7q70u0+jP8+tPu3Mdp8z32K6s6ybzfefuu+9wQ0zgohyCBbw6PpYOmZobpnLPEZi6Udtj47JqqnW40pGfDOQcorN1++QsO/f91ViXR2/zufc7fo/j99IHW+75L1veh0OxAAECvJXxD6CPgmGqH5yWvm7qikzNxmXVdg/7rt509A/vnPMW9myfj4rvb8+6TGH9ppFHRchzYb3n7IvDbbTnfXwEgBM5BAt4pW40oI0Hw6XHlcZHCPOXdX0EN3LLjY+Uua6W1uk9c2D/TR4TMTylv3Fhzr7YjALEuR+AAAFY0QdBF6YPv+pWhuOUOZyFzMHvJzlyQF9adyU34msWImZN+wsH6j5CcgIu572PL6QQN6wz0QIIEOAtIySE9fM/buHPoSJx9DX3lSH2tw5iRw/oU7+x9wlRnfWae2jVLfN7Z/jvTeE+H20SQIAA7xggTfi+uk8K205azhnQ5uTedftqAXJ0EJT8xv4IvzV4uswoaFciZHhFrBjKL0ogPgABArxlfDxGA9X4EJ9uJT5SmD9Uq834+vHd0n9KhJw1nD8OeK5Y6Wt+anzEmbCYu7JVToRsuSJaGwAECPBmcoamnPs9TIVDWomWcXwMl3X/+ru7TXTYdo8FYfrb4mMqLJYOh1qKkG5HINa+lwqAAAF+xEBWa1CKmUNuznCbwvfhYDeb6dQI+a3xcQ/Ln26s3Ul+KqhrHDrovB7gdP+1CoAXiiH//II+QuaGtHZmyB1/ivE5+vu180v6IbHmUNyFffcA+U0RsrR9fovcc5iW9sc02gfHhw7mfh8BvJwbEQKvDpDSwX5uQNszgOXciC1VHo733oHaD+9ve2/qeOTwvrSdp/b/ufcyfo3DQ7a2fB+V7v8A1TgEC3ilWvHRD2FHnkCeKi8/Vhhsz9B9DahXPjm/ffG2WNtvauz/zcS/t+H3HrIGCBCAl1u7GtbasHeFaKg9dN9OWOdxR+DdTniNez9JqhEwa+HQFqzvVLhs8QEIEIAXDnJnDeXvEnxxIsBy338fBkdukxrxEcPx50404c8hc3Fj9ETf/oAAAbh2hBx5+dyrDIMxHPvb77TwvGsRMg6DI7ZJjfgI4dzL0K7d2HFq/z56OwMIEOCtbPk0ISdCUuEgu2X4fbU2HPtpzNq9OubcTxrq0w/d59du7Njv3yn8e+Wrmt9HAAIEeEtx4/C0NnzmDsAlv0WPFxx+t66/vRHSZK6nI9U8bOpqA3wT/lxx7TPztcfgfjWAAAGoOkTfB8NWzn07cobTkvhow7+Hz+wdWttK6+7o8xdSYWA0JwZaPHEfrKXmiflLd1YHECAAGwfA29dA+zEIgLll5MZHSQAMl/kYxEfcMfDVOnn6sTKcfkz86TY+V85z9s+bDoyFoUf4WRFS+8T8duLfRQggQAAyh79mx6Aew/qx9VsCZCpo9v7WuQt1Pv1IK88RKwza3SDscuMjZq7HmvvOFZc1dA/TJ+aLBUCAALwoPh47IiGEbVcJWjqZPYblKxXF0WvsKj1v6XrrNg7SORHSbXifaea/NQfvPzXdDlhemtnmeyOkLfheAhAgABcYmJYue9qsBE/c+bypwrprDnrs3CcZa+EytV5y1lP34nW5FlF74mMtNvdESKrwveRTGECAAG8XIDXsHWDjaIje8j66H7Tu4sa/z4me0ji7VVh/baV12objT+qfe977jn13a3x04dz7oAAIEODSAdIVLmfrADv+LfVtw2NCKPvNeRf2/6Y9zbznbud6X/r7R8Fry9k2w/W4dRvWuiFhCPWv3lUSYu1B771bWK9NECCAAAHeTLMwNMXCZS0NsDkD8HAQvBU+Zvi4nPiIldbf+D3nLntt2E8L733L+5t6vqn1OPy6LpTfcX2vuW2YE0bjy+uWRmZbGGDD9770uuPK9k5+DAECBHgnt8oD+tygmzsAD4fB0sfkREjN+Bi/59Jlzw2lS8sZvr+pSMu9+tbSeozhz+FIa4Nz7fiY24Y5l1weX15363ZeC8OccJ7bFsNl3wfB1PoxBJzt4/l8WgvAK8XwfWhPrQG9DX8+XZm69GkTym9CWPqYEP7+zXIfNOmC6z8NXmPYOJD27y1mfm27Y3vGwbB/9H6ZJob44WFo94Ney/D9pvD3J4Vr+2Fc2ddiEB2AAAH4a7CreZO+YdDsCZ12sAz2bZfSyOm32yt+W59GgdEOYuDo1xMnntcnFsCv4BAs4Ara8H0VoL2XuB2GRn+S7fC/Df97CSfs1onCnO3bb7NhSLYveL2fg9ebGx81IjWNlh9DnQsXAFyCT0CAKw2nOZbuUZFC2WVUcz4JaVeW6bfS27bv0sn8zcZttTeC+08Zwsr+OHWTxhDqfDrSv45an94BCBCAHfExNwBuWcbSYNt+xUxu0PQDZxQjRdt37hydPcG4Z+jfst/MPXZLhIyX1X/q8Tg5xgAECPDrlQ6Ac9Gw9SZyw+VtXU4X/v3Ntfiof6f7/kpOqWLsHfF/hPdQfshU7uvwqRsgQABODJC1S70O//m5YbCtcSfsuUN0om1bVa1B/Ij/I9x6L5tHpfc8tf8BCBCAggH1qIHuKFOH6PQnUyfbuIp7pXX5PHgfqLXP5sTH1Lr2iQkgQAC+pJD3KcWeAeqVEVJzMBUh9feNowNkGJ1tweuc2me3xocIAS7HZXiBq9s7OF1x6GreNECO8Lj4umzC35fzzQ3zqYhZi5ZmJYIABAjAwfHhfV1DDGXn42xZ/t7tERaG93v4vk/N3ljKCbVmImLajMfdDlo/AAIEEB/e14+KjyMPgatxg752YdkxfF+S+Vbh9bYr66opeFyc+JpxKN0DgAABOH1Iv8oQ9o6Hwhx9/k2Nw9nahfgYf92twuttN4TaZ/j3ylaP8O8d0z8LggdAgABvp73Q89zC96V4jxyW320gvJ3wHPGH7bPNRDjkhFp/Hkkbvj8p6Zc1tQznfgACBGBimJsaUNNJzzMckvsh7ugISbbx5Uxt99pX7OpmIiQtxMd9JkKmzhF5CF5AgADkD6jjQS0e9Dz3hfhYGkZrub/pQNiGED5Gf7qL74cl/20pOm6Dffo2EQifC1GcQr1DvmIAECAA2YNgLWliQJx6vpwI2XLIVmvznhJ6W17L58Lw3n9NG/I/GRneiDIOtn9OUAyjOPcxaxFy9csVAwIE4DTjKDjzcq1zJzDHlUHzzEO2fnuEXMFjZXh/hulDn7a8t/TCKH+MYkgQAwIEeEvtSYNpnBk0U+bX9cafmqTC18D13E7ar9vMiIkH7jePr6BqgnNEAAECvHGAdBNDUs2haykqxofZrF2NqPTrhz5FyGX3wVuoe27KeLjPjY8a9zUpfZ0AAgSgsrWhPw3Cp2S4LL3HhcuiHhcQtZYRD4iQnPjoT1iPC4EUMl5bF655kj+AAAEuNTyOh7Mz7xY+fK6SQ3Fyf5s9HByjzT25/mttv5rBWmOA7zL3leEJ60vfJx8rr224j9UMKQABAoiPQmliGLtPPFcb8q9SlPOb6DhYpviY3wduX9uj/5Mz1B8dqnHiuUoG+n77r4XAljCdWubUcnIi5GYXBM728Xw+rQXgVZ4nxMc4RIb/XBrwHgsDW7sQUFuHStbXf7/u+/V+xnpOo/1lbpuvbfvh47rRe60R8EvrIoV/ry7Xn2vS2t0AAQK8k+EAdeZhVyXD5+dKIPXv4f71teLjnGg8M0LmXlP42ub3kHfieFshOpb2z6V1EYNL8AICBOD/w1AyEPHL4vUMMfz9SdHN9xEgQABAvJ4RIeIDECAAAABjroIFAAAIEAAAQIAAAAAIEAAAQIAAAAAIEAAAQIAAAAACBAAAQIAAAAACBAAAQIAAAAACBAAAECAAAAACBAAAECAAAAACBAAAECAAAIAAAQAAECAAAIAAAQAAECAAAIAAAQAABAgAAIAAAQAABAgAAIAAAQAABAgAACBAAAAABAgAACBAAAAABAgAACBAAAAABAgAACBAAAAAAQIAACBAAAAAAQIAACBAAAAAAQIAAAgQAAAAAQIAAAgQAAAAAQIAAAgQAABAgAAAAAgQAABAgAAAAAgQAABAgAAAAAIEAABAgAAAAAIEAABAgAAAAAIEAAAQIAAAAAIEAAAQIAAAAAIEAAAQIAAAAAIEAAAQIAAAgAABAAAQIAAAgAABAAAQIAAAgAABAAAECAAAgAABAAAECAAAgAABAAAECAAAIEAAAAAECAAAIEAAAAAECAAAIEAAAAABAgAAIEAAAAABAgAAIEAAAAABAgAACBAAAAABAgAACBAAAAABAgAACBAAAAABAgAACBAAAECAAAAACBAAAECAAAAACBAAAECAAAAAAgQAAECAAAAAAgQAAECAAAAAAgQAABAgAAAAAgQAABAgAAAAAgQAABAgAACAAAEAABAgAACAAAEAABAgAACAAAEAAAQIAACAAAEAAAQIAACAAAEAAAQIAAAgQAAAAAQIAAAgQAAAAAQIAAAgQAAAAAQIAAAgQAAAAAECAAAgQAAAAAECAAAgQAAAAAECAAAIEAAAAAECAAAIEAAAAAECAAAIEAAAQIAAAAAIEAAAQIAAAAAIEAAAQIAAAAACBAAAQIAAAAACBAAAQIAAAAACBAAAECAAAAACBAAAECAAAAACBAAAECAAAAACBAAAECAAAIAAAQAAECAAAIAAAQAAECAAAIAAAQAABAgAAIAAAQAABAgAAIAAAQAABAgAACBAAAAABAgAACBAAAAABAgAACBAAAAAAQIAACBAAAAAAQIAACBAAAAAAQIAAAgQAAAAAQIAAAgQAAAAAQIAAAgQAAAAAQIAAAgQAABAgAAAAAgQAABAgAAAAAgQAABAgAAAAAIEAABAgAAAAAIEAABAgAAAAAIEAAAQIAAAAAIEAAAQIAAAAAIEAAAQIAAAgAABAAAQIAAAgAABAAAQIAAAgAABAAAECAAAgAABAAAECAAAgAABAAAECAAAIEAAAAAECAAAIEAAAAAECAAAIEAAAAAECAAAIEAAAAABAgAAIEAAAAABAgAAIEAAAAABAgAACBAAAAABAgAACBAAAAABAgAACBAAAECAAAAACBAAAECAAAAACBAAAECAAAAAAgQAAECAAAAAAgQAAECAAAAAAgQAABAgAAAAAgQAABAgAAAAAgQAABAgAAAAAgQAABAgAACAAAEAABAgAACAAAEAABAgAACAAAEAAAQIAACAAAEAAAQIAACAAAEAAAQIAAAgQAAAAAQIAAAgQAAAAAQIAAAgQAAAAAECAAAgQAAAAAECAAAgQAAAAAECAAAIEAAAAAECAAAIEAAAAAECAAAIEAAAAAECAAAIEAAAQIAAAAAIEAAAQIAAAAAIEAAAQIAAAAACBAAAQIAAAAACBAAAQIAAAAACBAAAECAAAAACBAAAECAAAAACBAAAECAAAIAAAQAAECAAAIAAAQAAECAAAIAAAQAABAgAAIAAAQAABAgAAIAAAQAABAgAACBAAAAABAgAACBAAAAABAgAACBAAAAABAgAACBAAAAAAQIAACBAAAAAAQIAACBAAAAAAQIAAAgQAAAAAQIAAAgQAAAAAQIAAAgQAABAgAAAAAgQAABAgAAAAAgQAABAgAAAAAIEAABAgAAAAAIEAABAgAAAAAIEAAB4Z/8D8W4tl9N5xskAAAAASUVORK5CYII=",
      "lum": [37, 76, 80, 41, 51, 71, 72, 60, 78, 66, 62, 73, 76, 89, 82, 88, 88, 85, 84, 78, 71, 60, 65, 80, 61, 70, 70, 54, 39, 46, 46, 40, 48, 81, 92, 62, 115, 68, 74, 66, 54, 69, 81, 70, 79, 82, 55, 84, 81, 59, 85, 77, 74, 79, 77, 83, 70, 76, 79, 61, 70, 92, 72, 70, 48, 89, 95, 72, 97, 59, 80, 57, 60, 125, 92, 95, 108, 129, 68, 116, 106, 69, 124, 111, 108, 90, 115, 140, 159, 134, 136, 124, 107, 72, 58, 67, 54, 138, 101, 77, 118, 52, 72, 61, 53, 68, 54, 83, 112, 129, 73, 121, 100, 69, 126, 104, 86, 49, 90, 130, 143, 152, 147, 99, 131, 74, 52, 64, 78, 86, 81, 89, 82, 52, 64, 57, 62, 61, 80, 68, 91, 117, 68, 102, 97, 62, 107, 104, 76, 43, 111, 142, 117, 115, 117, 131, 146, 70, 86, 84, 64, 85, 84, 86, 89, 80, 95, 79, 52, 72, 79, 86, 120, 116, 91, 111, 90, 102, 120, 117, 116, 52, 54, 84, 55, 65, 132, 88, 75, 50, 94, 84, 55, 95, 146, 149, 76, 70, 118, 63, 53, 77, 83, 55, 89, 106, 80, 80, 46, 103, 66, 64, 72, 54, 55, 121, 87, 88, 102, 90, 69, 57, 67, 63, 76, 104, 91, 103, 116, 95, 85, 82, 91, 81, 77, 56, 53, 95, 60, 55, 48, 63, 45, 65, 74, 60, 81, 112, 99, 83, 84, 84, 80, 83, 57, 58, 63, 88, 125, 95, 77, 70, 77, 82, 90, 70, 107, 123, 75, 72, 76, 75, 73, 82, 86, 149, 95, 73, 62, 62, 62, 70, 70, 65, 66, 56, 68, 65, 70, 87, 127, 80, 66, 52, 64, 93, 115, 79, 82, 90, 72, 73, 71, 75, 69, 71, 74, 89, 77, 83, 58, 58, 58, 69, 70, 60, 65, 51, 64, 76, 82, 109, 122, 111, 73, 74, 80, 154, 100, 78, 83, 77, 49, 49, 51, 49, 51, 51, 48, 74, 81, 84, 75, 91, 88, 73, 67, 68, 62, 69, 100, 91, 75, 84, 107, 88, 79, 79, 87, 139, 91, 75, 91, 90, 70, 66, 64, 69, 65, 67, 69, 88, 90, 78, 84, 144, 137, 84, 78, 79, 84, 98, 87, 86, 83, 82, 91, 83, 86, 79, 84, 109, 86, 78, 79, 79, 83, 80, 79, 86, 77, 78, 84, 80, 80, 80, 84, 111, 105, 84, 79, 78, 76, 74, 72, 60, 72, 114, 70, 83, 90, 103, 93, 94, 96, 82, 84, 93, 99, 85, 82, 81, 81, 82, 88, 105, 94, 82, 94, 84, 61, 84, 114, 102, 84, 62, 59, 60, 52, 68, 62, 67, 84, 86, 63, 83, 75, 78, 87, 129, 131, 104, 83, 79, 80, 84, 104, 133, 119, 85, 75, 67, 70, 64, 69, 75, 85, 66, 70, 48, 48, 57, 81, 72, 90, 84, 53, 73, 73, 137, 127, 144, 146, 135, 99, 101, 98, 101, 136, 147, 140, 130, 127, 61, 62, 55, 69, 96, 78, 82, 58, 48, 45, 47, 50, 52, 59, 54, 48, 57, 69, 128, 89, 102, 100, 102, 98, 98, 96, 96, 108, 96, 104, 88, 132, 61, 54, 57, 55, 53, 50, 102, 58, 45, 63, 66, 73, 100, 153, 94, 71, 73, 100, 99, 137, 132, 141, 118, 133, 151, 153, 126, 116, 137, 134, 134, 97, 100, 83, 124, 147, 89, 71, 64, 58, 61]
    },
    "1": {
      "lamps": [{
        "x": 800,
        "y": 348,
        "r": 84,
        "c": [251, 234, 157],
        "k": 0.64,
        "cool": false
      }, {
        "x": 588,
        "y": 694,
        "r": 69,
        "c": [252, 236, 188],
        "k": 0.82,
        "cool": false
      }, {
        "x": 174,
        "y": 282,
        "r": 74,
        "c": [249, 234, 238],
        "k": 0.61,
        "cool": false
      }, {
        "x": 954,
        "y": 803,
        "r": 55,
        "c": [252, 243, 231],
        "k": 0.86,
        "cool": false
      }, {
        "x": 563,
        "y": 727,
        "r": 54,
        "c": [253, 232, 177],
        "k": 0.75,
        "cool": false
      }],
      "sparks": [{
        "x": 199,
        "y": 803,
        "s": 18,
        "c": [250, 243, 233],
        "cool": false
      }, {
        "x": 1343,
        "y": 245,
        "s": 9,
        "c": [252, 243, 133],
        "cool": false
      }, {
        "x": 991,
        "y": 741,
        "s": 18,
        "c": [253, 243, 154],
        "cool": false
      }, {
        "x": 936,
        "y": 10,
        "s": 18,
        "c": [245, 243, 253],
        "cool": true
      }, {
        "x": 1029,
        "y": 803,
        "s": 18,
        "c": [250, 243, 235],
        "cool": false
      }, {
        "x": 119,
        "y": 228,
        "s": 8,
        "c": [241, 225, 251],
        "cool": true
      }, {
        "x": 241,
        "y": 232,
        "s": 11,
        "c": [253, 247, 205],
        "cool": false
      }, {
        "x": 275,
        "y": 803,
        "s": 18,
        "c": [250, 242, 226],
        "cool": false
      }, {
        "x": 1473,
        "y": 93,
        "s": 9,
        "c": [248, 245, 248],
        "cool": true
      }, {
        "x": 227,
        "y": 120,
        "s": 14,
        "c": [245, 242, 250],
        "cool": true
      }, {
        "x": 198,
        "y": 749,
        "s": 14,
        "c": [253, 244, 200],
        "cool": false
      }, {
        "x": 954,
        "y": 750,
        "s": 13,
        "c": [252, 246, 199],
        "cool": false
      }, {
        "x": 166,
        "y": 256,
        "s": 18,
        "c": [248, 244, 247],
        "cool": true
      }, {
        "x": 1372,
        "y": 253,
        "s": 10,
        "c": [250, 238, 216],
        "cool": false
      }, {
        "x": 367,
        "y": 804,
        "s": 13,
        "c": [240, 231, 249],
        "cool": true
      }, {
        "x": 513,
        "y": 757,
        "s": 13,
        "c": [252, 247, 177],
        "cool": false
      }, {
        "x": 1290,
        "y": 252,
        "s": 12,
        "c": [251, 243, 224],
        "cool": false
      }, {
        "x": 604,
        "y": 174,
        "s": 18,
        "c": [250, 243, 240],
        "cool": false
      }, {
        "x": 603,
        "y": 672,
        "s": 9,
        "c": [252, 230, 197],
        "cool": false
      }, {
        "x": 1240,
        "y": 756,
        "s": 9,
        "c": [251, 237, 222],
        "cool": false
      }, {
        "x": 1531,
        "y": 215,
        "s": 7,
        "c": [242, 237, 253],
        "cool": true
      }, {
        "x": 24,
        "y": 651,
        "s": 7,
        "c": [244, 234, 252],
        "cool": true
      }, {
        "x": 798,
        "y": 482,
        "s": 11,
        "c": [246, 239, 248],
        "cool": true
      }, {
        "x": 107,
        "y": 515,
        "s": 11,
        "c": [239, 224, 252],
        "cool": true
      }, {
        "x": 163,
        "y": 763,
        "s": 11,
        "c": [253, 249, 176],
        "cool": false
      }, {
        "x": 275,
        "y": 749,
        "s": 15,
        "c": [253, 246, 197],
        "cool": false
      }],
      "windows": [],
      "mask": null,
      "lum": [100, 118, 94, 104, 111, 116, 115, 125, 116, 124, 132, 115, 132, 110, 122, 128, 126, 120, 110, 130, 116, 126, 122, 121, 110, 134, 145, 151, 147, 144, 122, 95, 125, 101, 93, 100, 102, 156, 162, 113, 99, 112, 113, 123, 123, 136, 138, 120, 120, 141, 137, 121, 119, 113, 114, 121, 106, 82, 104, 89, 102, 104, 94, 117, 117, 125, 138, 147, 99, 133, 120, 122, 148, 104, 123, 121, 118, 110, 130, 97, 96, 131, 111, 120, 121, 142, 114, 120, 120, 123, 113, 117, 102, 114, 129, 112, 104, 120, 112, 115, 125, 120, 119, 124, 111, 139, 113, 117, 105, 111, 112, 127, 120, 115, 109, 106, 113, 109, 124, 115, 108, 93, 127, 101, 104, 113, 120, 110, 106, 118, 84, 95, 122, 110, 113, 108, 96, 112, 98, 117, 108, 122, 121, 121, 117, 124, 121, 111, 117, 98, 100, 118, 112, 104, 93, 101, 117, 116, 112, 113, 144, 159, 110, 138, 123, 109, 123, 105, 135, 138, 138, 123, 132, 132, 135, 128, 130, 136, 132, 132, 123, 136, 114, 95, 104, 113, 94, 103, 91, 92, 118, 144, 160, 143, 144, 140, 150, 146, 148, 151, 142, 153, 153, 147, 146, 150, 158, 134, 138, 156, 150, 145, 148, 153, 151, 141, 143, 148, 151, 150, 145, 144, 149, 155, 126, 166, 171, 171, 180, 151, 169, 174, 175, 174, 176, 175, 174, 175, 180, 144, 143, 179, 176, 173, 171, 176, 176, 174, 176, 170, 150, 177, 174, 168, 165, 122, 97, 139, 169, 175, 172, 150, 167, 171, 175, 178, 175, 172, 173, 167, 130, 133, 136, 127, 164, 170, 172, 176, 177, 174, 173, 168, 147, 177, 175, 170, 143, 96, 149, 120, 150, 171, 177, 151, 168, 176, 174, 174, 171, 175, 178, 177, 160, 120, 124, 159, 174, 176, 175, 172, 173, 174, 177, 168, 151, 176, 173, 160, 126, 154, 121, 95, 122, 165, 185, 159, 173, 185, 171, 173, 176, 176, 193, 171, 142, 102, 105, 145, 174, 189, 173, 173, 174, 175, 190, 174, 157, 187, 166, 128, 93, 122, 135, 133, 147, 133, 147, 149, 149, 158, 152, 152, 148, 151, 157, 141, 117, 98, 101, 125, 141, 157, 152, 150, 153, 152, 159, 150, 151, 152, 135, 146, 134, 136, 136, 163, 150, 144, 165, 166, 163, 172, 141, 169, 142, 151, 163, 168, 161, 157, 159, 164, 176, 154, 161, 135, 169, 140, 171, 158, 160, 157, 166, 140, 166, 139, 116, 150, 156, 140, 94, 107, 137, 153, 141, 163, 145, 108, 115, 148, 154, 159, 158, 158, 127, 120, 114, 142, 160, 141, 166, 163, 134, 134, 148, 148, 151, 119, 120, 131, 89, 93, 107, 99, 94, 105, 141, 133, 85, 112, 106, 104, 119, 154, 156, 94, 98, 125, 114, 96, 122, 141, 134, 114, 118, 126, 116, 116, 143, 122, 162, 104, 90, 124, 85, 96, 114, 92, 150, 115, 100, 119, 123, 84, 121, 147, 151, 90, 127, 94, 94, 115, 104, 155, 117, 142, 136, 93, 142, 137, 108, 150, 156, 145, 139, 137, 134, 135, 136, 140, 156, 160, 125, 136, 136, 138, 137, 161, 162, 144, 133, 145, 142, 106, 154, 161, 150, 147, 150, 139, 151, 151, 143, 149, 129, 150, 128, 127, 143, 132, 125, 128, 149, 131, 126, 127, 127, 141, 128, 142, 144, 127, 127, 142, 137, 126, 131, 152, 127, 124, 129, 144, 126, 126, 150, 131]
    },
    "2": {
      "lamps": [],
      "sparks": [{
        "x": 1059,
        "y": 489,
        "s": 11,
        "c": [243, 248, 248],
        "cool": true
      }, {
        "x": 762,
        "y": 179,
        "s": 17,
        "c": [244, 251, 252],
        "cool": true
      }, {
        "x": 1044,
        "y": 364,
        "s": 14,
        "c": [252, 247, 191],
        "cool": false
      }, {
        "x": 1035,
        "y": 396,
        "s": 16,
        "c": [245, 249, 250],
        "cool": true
      }, {
        "x": 852,
        "y": 77,
        "s": 12,
        "c": [253, 250, 215],
        "cool": false
      }, {
        "x": 741,
        "y": 239,
        "s": 13,
        "c": [250, 247, 211],
        "cool": false
      }, {
        "x": 1315,
        "y": 841,
        "s": 9,
        "c": [250, 240, 200],
        "cool": false
      }, {
        "x": 1133,
        "y": 705,
        "s": 9,
        "c": [240, 253, 253],
        "cool": true
      }],
      "windows": [],
      "mask": null,
      "lum": [101, 146, 122, 100, 94, 128, 104, 93, 98, 140, 93, 98, 78, 86, 97, 118, 114, 81, 99, 74, 81, 100, 92, 103, 118, 117, 116, 116, 104, 125, 91, 95, 147, 150, 79, 91, 80, 106, 143, 105, 129, 133, 129, 136, 99, 107, 131, 137, 101, 125, 141, 139, 128, 119, 138, 93, 94, 70, 92, 83, 127, 130, 133, 110, 161, 78, 107, 137, 119, 99, 139, 130, 151, 102, 70, 111, 144, 129, 161, 120, 123, 143, 148, 134, 144, 115, 97, 100, 99, 99, 112, 109, 102, 103, 138, 139, 143, 78, 107, 147, 129, 103, 114, 164, 115, 88, 97, 74, 131, 141, 156, 88, 118, 130, 142, 133, 115, 97, 122, 123, 128, 96, 121, 132, 120, 116, 110, 156, 131, 68, 73, 101, 106, 91, 105, 156, 106, 114, 92, 73, 94, 168, 127, 119, 107, 114, 133, 129, 78, 108, 139, 140, 120, 135, 110, 133, 133, 115, 77, 147, 143, 67, 70, 95, 116, 111, 91, 159, 94, 124, 87, 75, 92, 150, 117, 125, 106, 99, 166, 93, 81, 94, 152, 110, 124, 137, 115, 113, 160, 106, 111, 156, 157, 74, 81, 106, 148, 134, 97, 183, 119, 121, 99, 66, 83, 170, 116, 86, 63, 80, 152, 93, 99, 111, 142, 114, 127, 129, 133, 124, 145, 120, 124, 175, 144, 99, 110, 106, 140, 122, 119, 174, 113, 139, 114, 97, 94, 187, 143, 106, 81, 90, 178, 94, 100, 114, 144, 118, 137, 144, 139, 123, 167, 127, 134, 166, 145, 85, 88, 100, 123, 106, 106, 181, 105, 112, 101, 106, 93, 182, 115, 95, 83, 89, 177, 106, 113, 101, 146, 113, 141, 142, 137, 122, 161, 108, 110, 171, 162, 73, 84, 97, 123, 110, 110, 189, 124, 117, 110, 114, 121, 191, 133, 100, 100, 109, 184, 95, 131, 115, 145, 116, 136, 131, 126, 117, 164, 115, 106, 171, 153, 117, 121, 123, 127, 110, 133, 165, 148, 153, 154, 159, 150, 170, 137, 142, 137, 116, 166, 112, 117, 106, 153, 136, 146, 150, 148, 139, 163, 135, 133, 161, 136, 96, 103, 117, 125, 101, 120, 159, 97, 146, 148, 151, 106, 166, 122, 106, 106, 120, 155, 119, 138, 143, 148, 144, 140, 139, 135, 136, 138, 134, 128, 161, 160, 113, 129, 137, 140, 120, 129, 151, 141, 145, 150, 152, 135, 158, 144, 142, 142, 139, 173, 130, 141, 129, 156, 129, 140, 138, 130, 127, 152, 121, 121, 151, 142, 130, 130, 126, 147, 144, 136, 168, 162, 157, 156, 152, 139, 180, 154, 161, 158, 150, 185, 142, 148, 142, 168, 143, 158, 146, 143, 135, 162, 129, 124, 149, 149, 120, 131, 133, 152, 144, 148, 176, 160, 166, 164, 174, 162, 193, 160, 175, 157, 153, 188, 149, 155, 158, 176, 151, 163, 164, 150, 143, 170, 131, 124, 154, 148, 128, 136, 138, 154, 147, 149, 175, 143, 154, 176, 159, 149, 192, 146, 162, 152, 150, 184, 141, 146, 155, 178, 151, 159, 151, 147, 146, 169, 131, 123, 161, 147, 123, 133, 126, 142, 130, 136, 173, 144, 153, 139, 145, 145, 178, 147, 163, 158, 145, 170, 128, 133, 138, 166, 150, 160, 164, 150, 137, 161, 132, 128, 152, 138, 117, 123, 125, 134, 134, 132, 155, 127, 128, 129, 134, 122, 166, 130, 129, 130, 140, 156, 138, 135, 132, 129, 140, 128, 138, 125, 130, 148, 119, 113, 141]
    },
    "3": {
      "lamps": [{
        "x": 1394,
        "y": 281,
        "r": 75,
        "c": [250, 224, 165],
        "k": 0.84,
        "cool": false
      }, {
        "x": 944,
        "y": 312,
        "r": 70,
        "c": [252, 247, 217],
        "k": 0.96,
        "cool": false
      }, {
        "x": 944,
        "y": 186,
        "r": 69,
        "c": [252, 248, 218],
        "k": 0.95,
        "cool": false
      }, {
        "x": 1296,
        "y": 289,
        "r": 69,
        "c": [252, 248, 219],
        "k": 0.93,
        "cool": false
      }, {
        "x": 1296,
        "y": 164,
        "r": 69,
        "c": [252, 248, 219],
        "k": 0.94,
        "cool": false
      }, {
        "x": 944,
        "y": 430,
        "r": 72,
        "c": [252, 226, 167],
        "k": 0.81,
        "cool": false
      }, {
        "x": 510,
        "y": 189,
        "r": 64,
        "c": [252, 248, 214],
        "k": 0.96,
        "cool": false
      }, {
        "x": 510,
        "y": 309,
        "r": 65,
        "c": [252, 246, 215],
        "k": 0.9,
        "cool": false
      }, {
        "x": 1440,
        "y": 470,
        "r": 60,
        "c": [251, 231, 185],
        "k": 1.0,
        "cool": false
      }, {
        "x": 990,
        "y": 432,
        "r": 63,
        "c": [251, 240, 190],
        "k": 0.85,
        "cool": false
      }],
      "sparks": [{
        "x": 339,
        "y": 34,
        "s": 7,
        "c": [254, 248, 215],
        "cool": false
      }, {
        "x": 554,
        "y": 41,
        "s": 10,
        "c": [253, 245, 215],
        "cool": false
      }, {
        "x": 1351,
        "y": 31,
        "s": 7,
        "c": [253, 247, 213],
        "cool": false
      }, {
        "x": 401,
        "y": 19,
        "s": 10,
        "c": [253, 244, 205],
        "cool": false
      }, {
        "x": 630,
        "y": 42,
        "s": 7,
        "c": [253, 247, 218],
        "cool": false
      }, {
        "x": 883,
        "y": 41,
        "s": 16,
        "c": [252, 247, 206],
        "cool": false
      }, {
        "x": 1261,
        "y": 33,
        "s": 9,
        "c": [252, 248, 209],
        "cool": false
      }, {
        "x": 1002,
        "y": 52,
        "s": 8,
        "c": [253, 248, 212],
        "cool": false
      }, {
        "x": 1196,
        "y": 20,
        "s": 14,
        "c": [252, 248, 203],
        "cool": false
      }, {
        "x": 1050,
        "y": 444,
        "s": 11,
        "c": [244, 249, 189],
        "cool": false
      }, {
        "x": 758,
        "y": 41,
        "s": 7,
        "c": [252, 246, 213],
        "cool": false
      }, {
        "x": 1106,
        "y": 37,
        "s": 9,
        "c": [253, 246, 213],
        "cool": false
      }, {
        "x": 1297,
        "y": 41,
        "s": 7,
        "c": [252, 248, 212],
        "cool": false
      }, {
        "x": 508,
        "y": 115,
        "s": 7,
        "c": [249, 241, 216],
        "cool": false
      }, {
        "x": 492,
        "y": 37,
        "s": 8,
        "c": [253, 248, 205],
        "cool": false
      }, {
        "x": 301,
        "y": 41,
        "s": 9,
        "c": [253, 244, 213],
        "cool": false
      }, {
        "x": 464,
        "y": 52,
        "s": 7,
        "c": [253, 247, 216],
        "cool": false
      }, {
        "x": 600,
        "y": 51,
        "s": 7,
        "c": [252, 248, 211],
        "cool": false
      }, {
        "x": 1464,
        "y": 259,
        "s": 13,
        "c": [250, 233, 158],
        "cool": false
      }, {
        "x": 268,
        "y": 44,
        "s": 11,
        "c": [253, 250, 212],
        "cool": false
      }, {
        "x": 1359,
        "y": 435,
        "s": 16,
        "c": [249, 242, 183],
        "cool": false
      }, {
        "x": 951,
        "y": 26,
        "s": 7,
        "c": [253, 246, 214],
        "cool": false
      }, {
        "x": 682,
        "y": 268,
        "s": 18,
        "c": [244, 246, 248],
        "cool": true
      }, {
        "x": 343,
        "y": 379,
        "s": 18,
        "c": [252, 229, 179],
        "cool": false
      }, {
        "x": 852,
        "y": 313,
        "s": 11,
        "c": [246, 248, 250],
        "cool": true
      }, {
        "x": 1490,
        "y": 365,
        "s": 14,
        "c": [252, 221, 165],
        "cool": false
      }],
      "windows": [[333, 128, 478, 315], [551, 124, 697, 388], [750, 127, 897, 388]],
      "mask": "data:image/png;base64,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AgAACCAAAAACCAAAIIAAAAACCAAAgAACAAAIIAAAAAIIAAAggAAAAAggAACAAAIAAAggAAAAAggAACCAAAAACCAAAIAAAgAACCAAAAACCAAAIIAAAAAIIAAAgAACAAAIIAAAAAIIAAAggAAAAAggAACAAAIAAAggAAAAAggAACCAAAAACCAAAIAAAgAACCAAAAACCAAAIIAAAAAIIAAAgAACAAAggAAAAAIIAAAggAAAAAggAACAAAIAACCAAAAAAggAACCAAAAACCAAAIAAAgAAIIAAAAACCAAAIIAAAAAIIAAAgAACAAAggAAAAAIIAAAggAAAAAggAACAAAIAACCAAAAAAggAACCAAAAACCAAAIAAAgAAIIAAAAACCAAAIIAAAAAIIAAAgAACAAAggAAAAAIIAACAAAIAAAggAACAAAIAACCAAAAAAggAAIAAAgAACCAAAIAAAgAAIIAAAAACCAAAgAACAAAIIAAAgAACAAAggAAAAAIIAACAAAIAAAggAACAAAIAACCAAAAAAggAAIAAAgAACCAAAIAAAgAAIIAAAAACCAAAgAACAAAIIAAAAAIIAAAggAAAAAIIAACAAAIAAAggAAAAAggAACCAAAAAAggAAIAAAgAACCAAAAACCAAAIIAAAAACCAAAgAACAAAIIAAAAAIIAAAggAAAAAIIAACAAAIAAAggAAAAAggAACCAAAAAAggAAIAAAgAACCAAAAACCAAAIIAAAAAIIAAAgAACAAAIIAAAAAIIAAAggAAAAAggAACAAAIAAAggAAAAAggAACCAAAAACCAAAIAAAgAACCAAAAACCAAAIIAAAAAIIAAAgAACAAAIIAAAAAIIAAAggAAAAAggAACAAAIAAAggAAAAAggAACCAAAAACCAAAIAAAgAACCAAAAACCAAAIIAAAAAIIAAAgAACAAAggAAAAAIIAAAggAAAAAggAACAAAIAACCAAAAAAggAACCAAAAACCAAAIAAAgAAIIAAAAACCAAAIIAAAAAIIAAAgAACAAAggAAAAAIIAAAggAAAAAggAACAAAIAACCAAAAAAggAACCAAAAACCAAAIAAAgAAIIAAAAACCAAAgAACAAAIIAAAgAACAAAggAAAAAIIAACAAAIAAAggAACAAAIAACCAAAAAAggAAIAAAgAACCAAAIAAAgAAIIAAAAACCAAAgAACAAAIIAAAgAACAAAggAAAAAIIAACAAAIAAAggAACAAAIAACCAAAAAh/E/zrHd/T2mDS8AAAAASUVORK5CYII=",
      "lum": [45, 43, 55, 53, 59, 72, 70, 55, 79, 70, 56, 64, 76, 50, 66, 67, 65, 77, 51, 79, 64, 57, 69, 82, 55, 68, 72, 49, 41, 50, 43, 44, 48, 66, 70, 85, 78, 52, 42, 45, 49, 60, 46, 52, 52, 44, 61, 49, 52, 49, 49, 57, 60, 44, 55, 49, 44, 56, 47, 42, 45, 49, 65, 48, 63, 36, 78, 103, 93, 56, 60, 81, 75, 62, 61, 53, 71, 57, 77, 57, 71, 57, 69, 66, 58, 73, 69, 55, 68, 74, 71, 55, 47, 40, 39, 67, 63, 39, 84, 111, 106, 46, 62, 92, 86, 89, 104, 91, 83, 87, 54, 89, 83, 88, 116, 76, 61, 65, 55, 59, 50, 105, 91, 80, 102, 79, 65, 64, 67, 43, 94, 97, 95, 52, 73, 101, 87, 92, 73, 96, 96, 92, 62, 99, 95, 93, 74, 61, 92, 88, 104, 90, 82, 68, 65, 47, 46, 56, 47, 65, 67, 57, 96, 82, 74, 53, 77, 115, 96, 101, 81, 116, 110, 109, 65, 112, 107, 108, 86, 66, 66, 65, 64, 65, 69, 109, 89, 82, 116, 93, 83, 65, 70, 95, 122, 72, 72, 68, 63, 88, 92, 102, 104, 115, 120, 110, 63, 124, 117, 108, 112, 98, 118, 126, 131, 106, 127, 82, 72, 57, 74, 75, 46, 65, 65, 75, 97, 107, 105, 87, 68, 71, 62, 47, 73, 107, 113, 102, 69, 113, 111, 109, 68, 77, 118, 98, 99, 124, 118, 73, 67, 50, 71, 82, 53, 64, 64, 61, 91, 92, 84, 92, 53, 66, 80, 84, 124, 102, 111, 97, 78, 100, 106, 106, 99, 123, 99, 100, 93, 88, 102, 71, 98, 68, 74, 71, 64, 62, 61, 71, 107, 140, 123, 105, 71, 68, 74, 75, 81, 51, 64, 60, 66, 49, 58, 55, 61, 71, 39, 74, 42, 77, 72, 67, 75, 77, 83, 62, 45, 63, 60, 80, 94, 115, 127, 103, 71, 80, 100, 77, 79, 85, 81, 73, 74, 70, 88, 84, 74, 69, 68, 75, 63, 85, 72, 62, 95, 78, 98, 69, 54, 79, 66, 81, 88, 135, 140, 91, 79, 90, 139, 98, 94, 85, 76, 72, 73, 83, 88, 74, 70, 74, 84, 89, 93, 142, 95, 79, 81, 88, 141, 107, 75, 71, 65, 72, 80, 119, 110, 84, 75, 83, 118, 89, 82, 69, 50, 52, 66, 95, 99, 65, 53, 50, 71, 78, 85, 120, 88, 77, 79, 79, 111, 93, 72, 65, 70, 78, 84, 107, 93, 80, 77, 85, 100, 78, 80, 78, 78, 71, 71, 74, 75, 73, 69, 79, 77, 76, 78, 104, 88, 77, 80, 82, 107, 93, 77, 65, 65, 70, 81, 101, 89, 75, 78, 85, 89, 85, 90, 95, 93, 96, 94, 98, 110, 97, 89, 92, 91, 83, 86, 91, 81, 79, 73, 81, 103, 91, 70, 65, 59, 67, 74, 86, 78, 75, 80, 85, 89, 84, 91, 97, 91, 84, 88, 85, 93, 91, 89, 89, 95, 87, 81, 92, 83, 76, 70, 73, 92, 80, 72, 60, 59, 66, 65, 79, 70, 66, 71, 77, 80, 79, 87, 87, 83, 79, 79, 76, 79, 82, 85, 88, 89, 87, 79, 80, 68, 67, 64, 67, 84, 77, 64, 57, 59, 68, 70, 72, 69, 66, 65, 70, 71, 71, 76, 76, 73, 72, 71, 75, 71, 72, 71, 78, 74, 70, 69, 73, 66, 67, 64, 67, 75, 73, 68, 56]
    },
    "4": {
      "lamps": [{
        "x": 240,
        "y": 154,
        "r": 81,
        "c": [246, 224, 190],
        "k": 1.0,
        "cool": false
      }, {
        "x": 1321,
        "y": 328,
        "r": 79,
        "c": [252, 244, 206],
        "k": 0.89,
        "cool": false
      }, {
        "x": 364,
        "y": 433,
        "r": 82,
        "c": [249, 227, 192],
        "k": 0.78,
        "cool": false
      }, {
        "x": 813,
        "y": 331,
        "r": 69,
        "c": [252, 242, 190],
        "k": 0.91,
        "cool": false
      }, {
        "x": 1334,
        "y": 419,
        "r": 63,
        "c": [247, 238, 214],
        "k": 0.91,
        "cool": false
      }, {
        "x": 1391,
        "y": 243,
        "r": 57,
        "c": [246, 232, 211],
        "k": 1.0,
        "cool": false
      }, {
        "x": 239,
        "y": 76,
        "r": 56,
        "c": [243, 233, 212],
        "k": 1.0,
        "cool": false
      }],
      "sparks": [{
        "x": 182,
        "y": 293,
        "s": 18,
        "c": [252, 245, 167],
        "cool": false
      }, {
        "x": 183,
        "y": 334,
        "s": 18,
        "c": [252, 244, 163],
        "cool": false
      }, {
        "x": 1347,
        "y": 243,
        "s": 15,
        "c": [243, 234, 217],
        "cool": false
      }, {
        "x": 660,
        "y": 448,
        "s": 11,
        "c": [250, 237, 188],
        "cool": false
      }, {
        "x": 913,
        "y": 300,
        "s": 14,
        "c": [249, 238, 178],
        "cool": false
      }, {
        "x": 533,
        "y": 448,
        "s": 13,
        "c": [251, 234, 179],
        "cool": false
      }, {
        "x": 1061,
        "y": 448,
        "s": 11,
        "c": [249, 233, 176],
        "cool": false
      }, {
        "x": 902,
        "y": 448,
        "s": 11,
        "c": [251, 234, 183],
        "cool": false
      }, {
        "x": 186,
        "y": 367,
        "s": 13,
        "c": [252, 238, 145],
        "cool": false
      }, {
        "x": 1455,
        "y": 316,
        "s": 9,
        "c": [251, 240, 203],
        "cool": false
      }],
      "windows": [[472, 104, 576, 378], [472, 377, 576, 430], [668, 104, 775, 430], [857, 104, 966, 430], [1078, 104, 1182, 430]],
      "mask": "data:image/png;base64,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AAIAAAggAAAAAggAACCAAAAACCAAAIAAAgAACCAAAAACCAAAIIAAAAAIIAAAgAACAAAggAAAAAIIAAAggAAAAAggAACAAAIAACCAAAAAAggAACCAAAAACCAAAIAAAgAAIIAAAAACCAAAIIAAAAAIIAAAgAACAAAggAAAAAIIAAAggAAAAAggAACAAAIAACCAAAAAAggAACCAAAAACCAAAIAAAgAAIIAAAAACCAAAgAACAAAIIAAAgAACAAAggAAAAAIIAACAAAIAAAggAACAAAIAACCAAAAAAggAAIAAAgAACCAAAIAAAgAAIIAAAAACCAAAgAACAAAIIAAAgAACAAAggAAAAAIIAACAAAIAAAggAACAAAIAACCAAAAAAggAAIAAAgAACCAAAAACCAAAIIAAAAACCAAAgAACAAAIIAAAAAIIAAAggAAAAAIIAACAAAIAAAggAAAAAggAACCAAAAAAggAAIAAAgAACCAAAAACCAAAIIAAAAACCAAAgAACAAAIIAAAAAIIAAAggAAAAAIIAACAAAIAAAggAAAAAggAACCAAAAAAggAAIAAAgAACCAAAAACCAAAIIAAAAAIIAAAgAACAAAIIAAAAAIIAAAggAAAAAggAACAAAIAAAggAAAAAggAACCAAAAACCAAAIAAAgAACCAAAAACCAAAIIAAAAAIIAAAgAACAAAIIAAAAAIIAAAggAAAAAggAACAAAIAAAggAAAAAggAACCAAAAACCAAAIAAAgAAIIAAAAACCAAAIIAAAAAIIAAAgAACAAAggAAAAAIIAAAggAAAAAggAACAAAIAACCAAAAAAggAACCAAAAACCAAAIAAAgAAIIAAAAACCAAAIIAAAAAIIAAAgAACAAAggAAAAAIIAAAggAAAAAggAACAAAIAACCAAAAAAggAAIAAAgAACCAAAIAAAgAAIIAAAAACCAAAgAACAAAIIAAAgAACAAAggAAAAAIIAACAAAIAAAggAACAAAIAACCAAAAAAggAAIAAAgAACCAAAIAAAgAAIIAAAAACCAAAgAACAAAIIAAAgAACAAAggAAAAAIIAACAAAIAAAggAACAAAIAACCAAAAAAggAAIAAAgAACCAAAAACCAAAIIAAAAACCAAAgAACAAAIIAAAAAIIAAAggAAAAAIIAACAAAIAAAggAAAAAggAACCAAAAAAggAAIAAAgAACCAAAAACCAAAIIAAAAACCAAAgAACAAAIIAAAAAIIAAAggAAAAAIIAACAAAIAAAggAAAAAggAACCAAAAACCAAAIAAAgAACCAAAABr/D9EdEIrEg/IWQAAAABJRU5ErkJggg==",
      "lum": [31, 28, 27, 73, 27, 54, 48, 43, 44, 40, 40, 42, 44, 47, 43, 43, 47, 44, 44, 47, 43, 43, 43, 43, 50, 49, 36, 70, 47, 43, 36, 35, 37, 35, 36, 83, 69, 68, 50, 54, 45, 46, 46, 45, 46, 50, 46, 45, 47, 47, 47, 47, 45, 45, 47, 43, 54, 61, 41, 83, 72, 46, 37, 35, 38, 61, 57, 85, 79, 70, 61, 66, 52, 63, 85, 65, 69, 69, 87, 59, 55, 72, 82, 61, 66, 64, 84, 64, 51, 56, 56, 78, 68, 62, 51, 49, 39, 62, 46, 86, 81, 71, 67, 51, 54, 77, 84, 95, 120, 86, 85, 72, 57, 82, 89, 85, 117, 95, 83, 77, 54, 53, 45, 95, 76, 70, 61, 58, 38, 64, 60, 78, 61, 44, 55, 62, 57, 82, 89, 84, 75, 81, 92, 77, 57, 88, 96, 77, 75, 81, 92, 86, 55, 57, 66, 77, 65, 62, 60, 59, 38, 64, 56, 83, 44, 117, 95, 59, 61, 90, 110, 87, 56, 99, 117, 91, 58, 109, 107, 87, 54, 101, 117, 94, 56, 59, 56, 47, 46, 49, 38, 37, 59, 67, 59, 93, 66, 135, 58, 79, 131, 104, 98, 85, 59, 98, 104, 101, 122, 99, 100, 101, 62, 80, 105, 93, 59, 80, 133, 67, 82, 99, 82, 55, 71, 70, 63, 106, 86, 73, 79, 101, 104, 87, 86, 79, 78, 81, 106, 82, 74, 93, 91, 75, 75, 73, 90, 83, 78, 85, 82, 73, 66, 81, 66, 55, 69, 58, 75, 108, 103, 83, 77, 131, 70, 91, 117, 86, 60, 109, 103, 86, 69, 103, 116, 74, 53, 97, 95, 95, 85, 75, 96, 85, 69, 80, 87, 57, 66, 71, 85, 108, 120, 91, 81, 86, 75, 89, 99, 83, 85, 96, 91, 75, 85, 89, 93, 81, 80, 98, 89, 73, 94, 80, 130, 108, 55, 121, 84, 55, 66, 110, 65, 91, 106, 77, 67, 88, 61, 61, 65, 60, 56, 67, 59, 65, 59, 61, 65, 61, 56, 67, 58, 64, 74, 63, 85, 78, 91, 95, 93, 84, 60, 90, 73, 91, 124, 87, 75, 81, 98, 97, 99, 87, 81, 95, 86, 100, 101, 85, 103, 85, 86, 91, 83, 97, 84, 75, 77, 83, 110, 91, 83, 70, 62, 80, 81, 105, 140, 96, 80, 88, 122, 112, 104, 96, 89, 93, 95, 114, 115, 97, 92, 91, 96, 103, 101, 134, 91, 79, 79, 92, 136, 102, 79, 66, 61, 75, 80, 99, 119, 88, 83, 86, 111, 105, 101, 76, 75, 74, 89, 106, 107, 89, 71, 74, 76, 102, 98, 119, 90, 80, 79, 87, 116, 94, 78, 64, 66, 78, 83, 94, 107, 86, 83, 86, 99, 96, 91, 94, 97, 100, 99, 100, 103, 100, 98, 98, 96, 90, 93, 100, 88, 83, 84, 87, 106, 93, 82, 68, 61, 71, 77, 84, 91, 78, 78, 81, 82, 81, 82, 84, 84, 88, 95, 98, 106, 93, 89, 84, 84, 79, 82, 86, 82, 77, 76, 81, 88, 81, 70, 61, 55, 60, 66, 72, 72, 66, 66, 68, 73, 73, 73, 70, 74, 79, 77, 78, 78, 73, 75, 76, 73, 71, 71, 72, 68, 66, 67, 70, 73, 70, 62, 56, 53, 58, 60, 61, 62, 62, 61, 62, 63, 66, 65, 66, 67, 67, 66, 64, 66, 66, 66, 64, 62, 65, 65, 61, 60, 61, 64, 62, 64, 60, 56, 53]
    },
    "5": {
      "lamps": [{
        "x": 81,
        "y": 230,
        "r": 74,
        "c": [251, 245, 201],
        "k": 0.99,
        "cool": false
      }, {
        "x": 1345,
        "y": 187,
        "r": 74,
        "c": [252, 246, 201],
        "k": 0.97,
        "cool": false
      }, {
        "x": 1519,
        "y": 230,
        "r": 73,
        "c": [252, 247, 209],
        "k": 0.96,
        "cool": false
      }, {
        "x": 252,
        "y": 186,
        "r": 74,
        "c": [252, 246, 197],
        "k": 0.91,
        "cool": false
      }, {
        "x": 1129,
        "y": 264,
        "r": 72,
        "c": [252, 247, 215],
        "k": 0.96,
        "cool": false
      }, {
        "x": 468,
        "y": 251,
        "r": 68,
        "c": [252, 247, 211],
        "k": 0.97,
        "cool": false
      }],
      "sparks": [{
        "x": 591,
        "y": 572,
        "s": 14,
        "c": [240, 249, 253],
        "cool": true
      }, {
        "x": 307,
        "y": 510,
        "s": 16,
        "c": [242, 245, 249],
        "cool": true
      }, {
        "x": 346,
        "y": 491,
        "s": 18,
        "c": [242, 246, 250],
        "cool": true
      }, {
        "x": 1068,
        "y": 535,
        "s": 18,
        "c": [252, 241, 152],
        "cool": false
      }, {
        "x": 1167,
        "y": 486,
        "s": 12,
        "c": [244, 249, 251],
        "cool": true
      }],
      "windows": [],
      "mask": null,
      "lum": [34, 33, 59, 48, 28, 35, 32, 39, 43, 32, 30, 34, 43, 31, 32, 31, 32, 33, 33, 46, 34, 30, 33, 44, 38, 32, 37, 38, 63, 50, 40, 32, 46, 54, 59, 44, 40, 40, 36, 37, 42, 41, 38, 39, 43, 40, 38, 40, 40, 40, 39, 44, 39, 40, 41, 41, 37, 36, 39, 63, 62, 63, 48, 44, 46, 75, 51, 61, 63, 58, 60, 57, 64, 53, 60, 61, 55, 57, 65, 92, 92, 62, 59, 54, 60, 61, 54, 63, 56, 60, 60, 77, 58, 39, 73, 48, 60, 77, 51, 52, 102, 111, 71, 69, 68, 86, 63, 62, 73, 77, 159, 182, 183, 162, 74, 71, 63, 60, 83, 66, 68, 69, 119, 83, 66, 45, 77, 60, 95, 135, 74, 94, 66, 86, 101, 88, 87, 93, 79, 85, 68, 135, 167, 104, 98, 170, 132, 69, 88, 76, 82, 86, 88, 103, 89, 61, 72, 60, 136, 95, 78, 51, 85, 102, 70, 89, 100, 104, 92, 108, 85, 74, 78, 154, 131, 104, 119, 135, 153, 81, 73, 83, 126, 102, 106, 111, 88, 67, 86, 67, 63, 79, 82, 46, 75, 92, 70, 92, 93, 99, 83, 95, 88, 94, 63, 132, 154, 97, 98, 172, 132, 64, 97, 84, 100, 102, 94, 109, 96, 73, 90, 80, 53, 85, 80, 48, 83, 101, 73, 95, 130, 111, 118, 91, 81, 74, 60, 90, 149, 183, 190, 155, 92, 58, 78, 78, 93, 80, 96, 102, 93, 82, 68, 79, 63, 83, 77, 46, 113, 113, 73, 84, 109, 97, 81, 84, 93, 81, 65, 70, 68, 94, 95, 71, 70, 70, 86, 89, 87, 90, 108, 111, 94, 53, 67, 64, 60, 80, 74, 46, 97, 123, 68, 99, 102, 107, 87, 87, 87, 91, 65, 74, 55, 60, 55, 59, 73, 68, 130, 79, 87, 97, 101, 126, 101, 66, 85, 55, 62, 76, 75, 47, 79, 92, 72, 89, 94, 102, 83, 83, 70, 100, 67, 71, 73, 93, 90, 75, 69, 67, 82, 80, 83, 89, 102, 100, 101, 70, 98, 67, 62, 77, 70, 57, 93, 123, 79, 94, 130, 124, 122, 80, 86, 97, 70, 64, 70, 73, 71, 71, 63, 76, 93, 90, 81, 98, 95, 104, 95, 78, 90, 79, 59, 72, 73, 60, 69, 55, 55, 68, 61, 60, 58, 75, 62, 59, 54, 65, 57, 56, 55, 58, 66, 52, 59, 63, 76, 58, 58, 58, 64, 88, 77, 50, 57, 74, 74, 57, 65, 88, 73, 75, 75, 75, 96, 76, 82, 82, 65, 65, 71, 95, 89, 70, 67, 62, 82, 86, 78, 98, 77, 74, 68, 76, 80, 64, 52, 75, 59, 64, 82, 138, 90, 75, 76, 90, 142, 91, 84, 78, 69, 68, 69, 82, 79, 68, 69, 69, 78, 84, 95, 139, 89, 76, 70, 85, 142, 94, 65, 58, 59, 69, 86, 135, 93, 76, 75, 88, 133, 89, 86, 91, 94, 106, 119, 155, 145, 111, 97, 88, 90, 91, 94, 133, 88, 76, 74, 88, 140, 94, 68, 62, 57, 62, 75, 113, 83, 71, 75, 84, 114, 86, 83, 83, 86, 93, 102, 129, 124, 100, 88, 82, 81, 82, 88, 113, 83, 76, 73, 79, 118, 86, 67, 61, 55, 64, 73, 93, 76, 69, 68, 74, 94, 76, 70, 69, 74, 79, 91, 110, 105, 85, 74, 70, 70, 70, 77, 92, 74, 66, 65, 74, 102, 80, 65, 55]
    },
    "6": {
      "lamps": [{
        "x": 529,
        "y": 181,
        "r": 84,
        "c": [255, 221, 156],
        "k": 0.94,
        "cool": false
      }, {
        "x": 589,
        "y": 335,
        "r": 73,
        "c": [253, 248, 205],
        "k": 0.85,
        "cool": false
      }, {
        "x": 815,
        "y": 337,
        "r": 71,
        "c": [252, 248, 204],
        "k": 0.91,
        "cool": false
      }, {
        "x": 1288,
        "y": 329,
        "r": 69,
        "c": [253, 248, 203],
        "k": 0.94,
        "cool": false
      }, {
        "x": 378,
        "y": 327,
        "r": 68,
        "c": [253, 249, 206],
        "k": 0.92,
        "cool": false
      }, {
        "x": 1067,
        "y": 99,
        "r": 62,
        "c": [252, 248, 203],
        "k": 0.8,
        "cool": false
      }],
      "sparks": [{
        "x": 1074,
        "y": 425,
        "s": 15,
        "c": [249, 235, 216],
        "cool": false
      }, {
        "x": 1014,
        "y": 267,
        "s": 18,
        "c": [245, 248, 250],
        "cool": true
      }, {
        "x": 89,
        "y": 67,
        "s": 9,
        "c": [251, 244, 253],
        "cool": true
      }, {
        "x": 652,
        "y": 267,
        "s": 15,
        "c": [244, 247, 250],
        "cool": true
      }, {
        "x": 296,
        "y": 364,
        "s": 12,
        "c": [246, 249, 252],
        "cool": true
      }, {
        "x": 461,
        "y": 328,
        "s": 12,
        "c": [249, 239, 253],
        "cool": true
      }, {
        "x": 236,
        "y": 199,
        "s": 14,
        "c": [253, 231, 150],
        "cool": false
      }],
      "windows": [[369, 107, 496, 271], [574, 106, 702, 268], [734, 107, 869, 268], [899, 108, 1028, 271], [1107, 108, 1234, 271], [1267, 108, 1394, 271]],
      "mask": "data:image/png;base64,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AAABBAAAQAABAAAEEAAAAAEEAAAQQAAAAAEEAABAAAEAAAQQAAAAAQQAABBAAAAAAQQAAEAAAQAABBAAAAABBAAAEEAAAAAEEAAAQAABAAAEEAAAAAEEAAAQQAAAAAQQAABAAAEAAAQQAAAAAQQAABBAAAAABBAAAEAAAQAABBAAAAABBAAAEEAAAAAEEAAAQAABAAAEEAAAAAEEAAAQQAAAAAQQAABAAAEAAAQQAAAAAQQAABBAAAAABBAAAEAAAQAABBAAAAABBAAAEEAAAAAEEAAAQAABAAAQQAAAAAEEAAAQQAAAAAQQAABAAAEAABBAAAAAAQQAABBAAAAABBAAAEAAAQAAEEAAAAABBAAAEEAAAAAEEAAAQAABAAAQQAAAAAEEAAAQQAAAAAQQAABAAAEAABBAAAAAAQQAABBAAAAABBAAAEAAAQAAEEAAAAABBAAAQAABAAAEEAAAQAABAAAQQAAAAAEEAABAAAEAAAQQAABAAAEAABBAAAAAAQQAAEAAAQAABBAAAEAAAQAAEEAAAAABBAAAQAABAAAEEAAAQAABAAAQQAAAAAEEAABAAAEAAAQQAABAAAEAABBAAAAAAQQAAEAAAQAABBAAAAABBAAAEEAAAAABBAAAQAABAAAEEAAAAAEEAAAQQAAAAAEEAABAAAEAAAQQAAAAAQQAABBAAAAAAQQAAEAAAQAABBAAAAABBAAAEEAAAAABBAAAQAABAAAEEAAAAAEEAAAQQAAAAAEEAABAAAEAAAQQAAAAAQQAABBAAAAAAQQAAEAAAQAABBAAAAABBAAAEEAAAAAEEAAAQAABAAAEEAAAAAEEAAAQQAAAAAQQAABAAAEAAAQQAAAAAQQAABBAAAAABBAAAEAAAQAABBAAAAABBAAAEEAAAAAEEAAAQAABAAAEEAAAAAEEAAAQQAAAAAQQAABAAAEAAAQQAACADfx/4jn79psMYf8AAAAASUVORK5CYII=",
      "lum": [43, 49, 48, 45, 46, 48, 44, 49, 47, 46, 47, 47, 46, 47, 45, 47, 48, 48, 47, 48, 49, 50, 46, 47, 51, 48, 48, 47, 46, 50, 50, 44, 48, 76, 55, 54, 72, 59, 75, 82, 89, 77, 90, 77, 82, 87, 61, 90, 84, 67, 87, 83, 79, 95, 78, 86, 84, 80, 86, 72, 52, 40, 79, 49, 45, 107, 86, 47, 71, 75, 79, 97, 106, 99, 100, 99, 101, 119, 73, 109, 101, 73, 116, 108, 108, 111, 99, 104, 101, 102, 113, 104, 49, 82, 108, 46, 71, 47, 56, 46, 59, 59, 53, 110, 113, 98, 107, 77, 105, 120, 81, 116, 97, 76, 118, 95, 86, 62, 96, 112, 101, 106, 107, 93, 48, 67, 83, 48, 53, 62, 45, 45, 101, 76, 69, 83, 96, 95, 63, 66, 84, 114, 71, 94, 85, 65, 103, 85, 74, 53, 78, 98, 91, 89, 93, 87, 51, 62, 51, 45, 72, 76, 71, 48, 54, 78, 71, 78, 69, 95, 53, 70, 84, 85, 70, 92, 91, 67, 89, 80, 71, 73, 111, 89, 75, 78, 79, 77, 54, 64, 86, 69, 78, 101, 65, 55, 82, 77, 76, 121, 62, 63, 56, 128, 81, 80, 90, 79, 127, 65, 70, 56, 75, 42, 77, 85, 46, 117, 78, 62, 63, 56, 81, 79, 68, 78, 78, 65, 56, 97, 70, 78, 67, 105, 61, 99, 73, 125, 134, 101, 85, 98, 116, 77, 65, 84, 57, 71, 98, 73, 77, 69, 62, 90, 78, 66, 70, 79, 79, 63, 47, 82, 62, 62, 63, 66, 55, 100, 55, 91, 98, 70, 84, 96, 59, 55, 57, 77, 56, 51, 43, 56, 78, 71, 54, 93, 62, 48, 65, 80, 98, 63, 56, 81, 69, 48, 57, 98, 65, 75, 49, 75, 77, 70, 76, 80, 66, 122, 45, 75, 72, 52, 48, 83, 139, 78, 62, 69, 90, 45, 51, 70, 90, 66, 54, 59, 66, 48, 47, 112, 74, 54, 46, 66, 64, 59, 65, 61, 58, 65, 52, 62, 64, 63, 77, 65, 80, 70, 57, 64, 71, 39, 59, 75, 104, 115, 79, 70, 75, 92, 86, 71, 75, 73, 79, 73, 72, 75, 73, 68, 73, 73, 85, 80, 92, 117, 76, 61, 54, 57, 84, 81, 78, 63, 63, 74, 98, 110, 78, 73, 74, 85, 113, 83, 86, 81, 58, 65, 65, 76, 93, 66, 64, 56, 82, 81, 85, 116, 82, 72, 70, 76, 96, 109, 77, 64, 65, 72, 93, 103, 78, 73, 75, 86, 108, 82, 78, 66, 53, 65, 75, 73, 72, 72, 64, 57, 70, 82, 83, 108, 87, 79, 76, 76, 87, 99, 75, 67, 62, 70, 85, 91, 76, 70, 77, 89, 80, 81, 75, 83, 83, 74, 76, 79, 77, 74, 74, 85, 87, 74, 81, 78, 90, 76, 74, 73, 83, 91, 71, 60, 59, 66, 74, 80, 75, 72, 80, 90, 77, 67, 61, 71, 70, 71, 67, 67, 72, 68, 65, 66, 67, 60, 63, 82, 96, 81, 73, 69, 75, 79, 66, 59, 53, 59, 64, 64, 66, 68, 76, 85, 73, 73, 68, 71, 75, 67, 67, 68, 69, 71, 72, 76, 74, 70, 67, 75, 87, 75, 69, 63, 64, 66, 61, 55, 50, 53, 55, 56, 59, 61, 63, 65, 60, 62, 60, 63, 64, 61, 60, 63, 61, 61, 60, 63, 61, 63, 61, 64, 65, 61, 59, 57, 55, 55, 55, 51]
    },
    "7": {
      "lamps": [{
        "x": 171,
        "y": 271,
        "r": 72,
        "c": [254, 223, 157],
        "k": 0.86,
        "cool": false
      }, {
        "x": 1066,
        "y": 98,
        "r": 65,
        "c": [252, 246, 203],
        "k": 0.89,
        "cool": false
      }, {
        "x": 1500,
        "y": 378,
        "r": 60,
        "c": [252, 231, 158],
        "k": 1.0,
        "cool": false
      }, {
        "x": 252,
        "y": 265,
        "r": 56,
        "c": [251, 241, 192],
        "k": 0.78,
        "cool": false
      }],
      "sparks": [{
        "x": 1067,
        "y": 25,
        "s": 7,
        "c": [250, 245, 202],
        "cool": false
      }, {
        "x": 268,
        "y": 43,
        "s": 11,
        "c": [252, 246, 209],
        "cool": false
      }, {
        "x": 1197,
        "y": 20,
        "s": 7,
        "c": [253, 250, 217],
        "cool": false
      }, {
        "x": 601,
        "y": 51,
        "s": 7,
        "c": [252, 249, 212],
        "cool": false
      }, {
        "x": 532,
        "y": 24,
        "s": 9,
        "c": [251, 246, 211],
        "cool": false
      }, {
        "x": 402,
        "y": 20,
        "s": 7,
        "c": [253, 247, 216],
        "cool": false
      }, {
        "x": 494,
        "y": 219,
        "s": 18,
        "c": [251, 233, 188],
        "cool": false
      }, {
        "x": 1285,
        "y": 269,
        "s": 14,
        "c": [250, 224, 178],
        "cool": false
      }, {
        "x": 374,
        "y": 299,
        "s": 17,
        "c": [252, 231, 190],
        "cool": false
      }, {
        "x": 578,
        "y": 333,
        "s": 18,
        "c": [250, 230, 198],
        "cool": false
      }, {
        "x": 1002,
        "y": 52,
        "s": 7,
        "c": [253, 248, 211],
        "cool": false
      }, {
        "x": 510,
        "y": 265,
        "s": 18,
        "c": [250, 226, 187],
        "cool": false
      }, {
        "x": 543,
        "y": 332,
        "s": 18,
        "c": [245, 226, 195],
        "cool": false
      }, {
        "x": 415,
        "y": 266,
        "s": 17,
        "c": [250, 227, 191],
        "cool": false
      }, {
        "x": 478,
        "y": 333,
        "s": 18,
        "c": [246, 234, 208],
        "cool": false
      }, {
        "x": 649,
        "y": 25,
        "s": 7,
        "c": [253, 245, 210],
        "cool": false
      }, {
        "x": 903,
        "y": 15,
        "s": 7,
        "c": [253, 248, 213],
        "cool": false
      }, {
        "x": 1134,
        "y": 51,
        "s": 7,
        "c": [251, 246, 215],
        "cool": false
      }, {
        "x": 577,
        "y": 297,
        "s": 18,
        "c": [250, 231, 190],
        "cool": false
      }, {
        "x": 1334,
        "y": 44,
        "s": 7,
        "c": [253, 248, 220],
        "cool": false
      }, {
        "x": 492,
        "y": 38,
        "s": 7,
        "c": [253, 248, 216],
        "cool": false
      }, {
        "x": 726,
        "y": 41,
        "s": 7,
        "c": [253, 245, 211],
        "cool": false
      }, {
        "x": 1106,
        "y": 37,
        "s": 7,
        "c": [253, 248, 215],
        "cool": false
      }, {
        "x": 952,
        "y": 25,
        "s": 11,
        "c": [252, 246, 204],
        "cool": false
      }, {
        "x": 542,
        "y": 297,
        "s": 18,
        "c": [250, 233, 203],
        "cool": false
      }, {
        "x": 1109,
        "y": 268,
        "s": 18,
        "c": [247, 228, 194],
        "cool": false
      }],
      "windows": [[576, 106, 703, 339], [734, 105, 870, 339], [896, 514, 1068, 621], [899, 109, 1028, 338]],
      "mask": "data:image/png;base64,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",
      "lum": [39, 47, 70, 51, 54, 71, 67, 58, 79, 68, 60, 64, 76, 56, 69, 64, 55, 66, 55, 77, 64, 59, 68, 82, 58, 66, 69, 54, 46, 44, 42, 42, 41, 49, 76, 66, 91, 67, 51, 57, 57, 66, 85, 68, 83, 83, 54, 84, 79, 55, 82, 82, 74, 87, 65, 56, 56, 55, 58, 96, 71, 55, 47, 44, 40, 51, 84, 68, 98, 81, 57, 58, 58, 68, 95, 92, 101, 113, 71, 103, 98, 72, 109, 103, 94, 94, 66, 57, 57, 58, 74, 107, 72, 54, 47, 44, 41, 52, 91, 70, 60, 59, 55, 58, 63, 61, 55, 77, 102, 116, 76, 111, 95, 74, 113, 96, 84, 55, 59, 65, 62, 57, 59, 61, 59, 55, 46, 44, 41, 64, 104, 82, 78, 66, 55, 58, 90, 85, 60, 65, 84, 112, 72, 97, 88, 69, 103, 84, 66, 54, 63, 93, 69, 87, 56, 57, 58, 56, 49, 45, 44, 101, 119, 97, 106, 89, 61, 69, 78, 73, 80, 74, 102, 116, 74, 121, 110, 76, 118, 95, 73, 70, 78, 69, 69, 75, 52, 56, 57, 55, 49, 45, 53, 83, 76, 77, 66, 62, 65, 69, 82, 75, 83, 76, 90, 122, 78, 104, 98, 76, 98, 85, 91, 80, 92, 78, 78, 82, 49, 53, 54, 62, 45, 40, 47, 77, 81, 82, 87, 56, 101, 69, 99, 95, 94, 93, 64, 92, 83, 108, 112, 76, 80, 57, 79, 71, 79, 75, 103, 102, 67, 56, 110, 66, 59, 37, 43, 80, 114, 158, 106, 48, 74, 50, 68, 69, 67, 69, 48, 59, 61, 60, 61, 61, 61, 51, 67, 71, 69, 96, 121, 120, 88, 63, 72, 56, 50, 37, 54, 92, 93, 96, 98, 79, 75, 73, 108, 83, 71, 76, 78, 78, 72, 82, 76, 71, 70, 67, 69, 76, 82, 111, 85, 80, 71, 79, 115, 82, 54, 52, 52, 78, 100, 136, 110, 87, 79, 86, 127, 93, 87, 83, 61, 64, 81, 76, 86, 73, 69, 65, 76, 88, 92, 133, 90, 81, 78, 91, 136, 104, 75, 65, 66, 77, 105, 150, 111, 84, 77, 83, 110, 86, 84, 59, 58, 71, 83, 108, 114, 70, 81, 59, 52, 78, 89, 116, 87, 79, 77, 85, 118, 95, 72, 64, 64, 79, 99, 130, 98, 82, 76, 80, 92, 90, 89, 91, 80, 76, 84, 75, 82, 84, 77, 77, 88, 91, 92, 96, 88, 80, 79, 85, 108, 89, 75, 64, 66, 73, 85, 102, 87, 76, 75, 77, 81, 72, 75, 82, 91, 83, 82, 102, 94, 82, 76, 74, 77, 75, 70, 78, 80, 79, 79, 78, 89, 80, 70, 63, 63, 71, 80, 99, 83, 75, 78, 75, 75, 78, 82, 89, 91, 94, 92, 91, 93, 85, 90, 90, 87, 86, 80, 83, 79, 81, 80, 81, 90, 75, 70, 64, 61, 64, 71, 84, 74, 76, 73, 72, 74, 76, 84, 83, 86, 83, 79, 80, 85, 86, 84, 84, 85, 82, 74, 74, 73, 73, 77, 72, 81, 69, 63, 60, 57, 60, 64, 71, 68, 69, 70, 67, 70, 72, 73, 74, 72, 72, 69, 71, 73, 72, 74, 72, 78, 79, 72, 67, 65, 66, 69, 67, 71, 65, 61, 56, 57, 56, 57, 59, 65, 62, 62, 66, 71, 69, 74, 74, 69, 62, 66, 69, 68, 70, 66, 71, 74, 74, 71, 65, 64, 61, 63, 65, 58, 56, 56, 57]
    },
    "8": {
      "lamps": [{
        "x": 72,
        "y": 399,
        "r": 84,
        "c": [253, 233, 202],
        "k": 0.75,
        "cool": false
      }, {
        "x": 1534,
        "y": 414,
        "r": 84,
        "c": [252, 233, 205],
        "k": 0.81,
        "cool": false
      }, {
        "x": 430,
        "y": 339,
        "r": 69,
        "c": [252, 237, 213],
        "k": 0.85,
        "cool": false
      }, {
        "x": 996,
        "y": 184,
        "r": 71,
        "c": [252, 248, 209],
        "k": 0.74,
        "cool": false
      }, {
        "x": 333,
        "y": 159,
        "r": 71,
        "c": [253, 249, 209],
        "k": 0.69,
        "cool": false
      }, {
        "x": 104,
        "y": 351,
        "r": 64,
        "c": [252, 237, 223],
        "k": 0.89,
        "cool": false
      }, {
        "x": 1493,
        "y": 173,
        "r": 67,
        "c": [253, 247, 201],
        "k": 0.73,
        "cool": false
      }, {
        "x": 611,
        "y": 179,
        "r": 66,
        "c": [252, 249, 208],
        "k": 0.76,
        "cool": false
      }, {
        "x": 1076,
        "y": 347,
        "r": 66,
        "c": [250, 239, 220],
        "k": 0.75,
        "cool": false
      }, {
        "x": 1125,
        "y": 348,
        "r": 63,
        "c": [251, 237, 224],
        "k": 0.78,
        "cool": false
      }, {
        "x": 640,
        "y": 214,
        "r": 56,
        "c": [252, 240, 219],
        "k": 0.75,
        "cool": false
      }, {
        "x": 1444,
        "y": 212,
        "r": 55,
        "c": [252, 239, 217],
        "k": 0.77,
        "cool": false
      }, {
        "x": 1238,
        "y": 303,
        "r": 54,
        "c": [252, 241, 220],
        "k": 0.76,
        "cool": false
      }, {
        "x": 1238,
        "y": 243,
        "r": 55,
        "c": [253, 242, 223],
        "k": 0.71,
        "cool": false
      }, {
        "x": 198,
        "y": 526,
        "r": 56,
        "c": [252, 242, 135],
        "k": 0.61,
        "cool": false
      }, {
        "x": 1238,
        "y": 183,
        "r": 55,
        "c": [253, 242, 228],
        "k": 0.69,
        "cool": false
      }],
      "sparks": [{
        "x": 272,
        "y": 481,
        "s": 11,
        "c": [252, 247, 158],
        "cool": false
      }, {
        "x": 19,
        "y": 183,
        "s": 13,
        "c": [249, 241, 236],
        "cool": false
      }, {
        "x": 1537,
        "y": 464,
        "s": 18,
        "c": [250, 239, 214],
        "cool": false
      }, {
        "x": 1238,
        "y": 333,
        "s": 18,
        "c": [253, 239, 215],
        "cool": false
      }, {
        "x": 641,
        "y": 274,
        "s": 18,
        "c": [252, 238, 216],
        "cool": false
      }, {
        "x": 67,
        "y": 463,
        "s": 18,
        "c": [251, 230, 204],
        "cool": false
      }, {
        "x": 115,
        "y": 221,
        "s": 10,
        "c": [251, 240, 228],
        "cool": false
      }, {
        "x": 1238,
        "y": 213,
        "s": 18,
        "c": [253, 242, 225],
        "cool": false
      }, {
        "x": 1443,
        "y": 183,
        "s": 18,
        "c": [252, 242, 220],
        "cool": false
      }, {
        "x": 1542,
        "y": 179,
        "s": 9,
        "c": [249, 239, 219],
        "cool": false
      }, {
        "x": 640,
        "y": 363,
        "s": 17,
        "c": [253, 238, 213],
        "cool": false
      }],
      "windows": [[142, 105, 210, 360], [213, 116, 280, 362]],
      "mask": "data:image/png;base64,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AACbMgMCAADsxgwIAAAgQAAAAAECAAAgQAAAAAECAAAgQAAAAAECAAAIEAAAAAECAAAIEAAAAAECAAAIEAAAQIAAAAAIEAAAQIAAAAAIEAAAQIAAAAACBAAAQIAAAAACBAAAQIAAAAACBAAAECAAAAACBAAAECAAAAACBAAAECAAAIAAAQAAECAAAIAAAQAAECAAAIAAAQAAECAAAIAAAQAABAgAAIAAAQAABAgAAIAAAQAABAgAACBAAAAABAgAACBAAAAABAgAACBAAAAAAQIAACBAAAAAAQIAACBAAAAAAQIAAAgQAAAAAQIAAAgQAAAAAQIAAAgQAABAgAAAAAgQAABAgAAAAAgQAABAgAAAAAgQAABAgAAAAAIEAABAgAAAAAIEAABAgAAAAAIEAAAQIAAAAAIEAAAQIAAAAAIEAAAQIAAAgAABAAAQIAAAgAABAAAQIAAAgAABAAAECAAAgAABAAAECAAAgAABAAAECAAAIEAAAAAECAAAIEAAAAAECAAAIEAAAAAECAAAIEAAAAABAgAAIEAAAAABAgAAIEAAAAABAgAACBAAAAABAgAACBAAAAABAgAACBAAAECAAAAACBAAAECAAAAACBAAAECAAAAAAgQAAECAAAAAAgQAAECAAAAAAgQAABAgAAAAAgQAABAgAAAAAgQAABAgAACAAAEAABAgAACAAAEAABAgAACAAAEAABAgAACAAAEAAAQIAACAAAEAAAQIAACAAAEAAAQIAAAgQAAAAAQIAAAgQAAAAAQIAAAgQAAAAAECAAAgQAAAAAECAAAgQAAAAAECAAAIEAAAAAECAAAIEAAAAAECAAAIEAAAQIAAAAAIEAAAQIAAAAAIEAAAQIAAAAAIEAAAQIAAAAACBAAAQIAAAAACBAAAQIAAAAACBAAAECAAAAACBAAAECAAAAACBAAAECAAAIAAAQAAECAAAIAAAQAAECAAAIAAAQAABAgAAIAAAQAABAgAAIAAAQAABAgAACBAAAAABAgAACBAAAAABAgAACBAAAAABAgAACBAAAAAAQIAACBAAAAAAQIAACBAAAAAAQIAAAgQAAAAAQIAAAgQAAAAAQIAAAgQAABAgAAAAAgQAABAgAAAAAgQAABAgAAAAAIEAABAgAAAAAIEAABAgAAAAAIEAAAQIAAAAAIEAAAQIAAAAAIEAAAQIAAAgAABAAAQIAAAgAABAAAQIAAAgAABAAAQIAAAgAABAAAECAAAgAABAAAECAAAgAABAAAECAAAIEAAAAAECAAAIEAAAAAECAAAIEAAAAABAgAAIEAAAAABAgAAIEAAAAABAgAACBAAAAABAgAACBAAAAABAgAACBAAAECAAAAACBAAAECAAAAACBAAAECAAAAACBAAAECAAAAAAgQAAECAAAAAAgQAAECAAAAAAgQAABAgAAAAAgQAABAgAAAAAgQAABAgAACAAAEAABAgAACAAAEAABAgAACAAAEAAAQIAACAAAEAAAQIAACAAAEAAAQIAAAgQAAAAAQIAAAgQAAAAAQIAAAgQAAAAAQIAAAgQAAAAAECAAAgQAAAAAECAAAgQAAAAAECAAAIEAAAAAECAAAIEAAAgD/9CwOuO9w7yfgmAAAAAElFTkSuQmCC",
      "lum": [41, 30, 33, 33, 33, 34, 34, 34, 34, 34, 33, 33, 32, 59, 57, 74, 68, 55, 69, 75, 52, 66, 74, 56, 59, 77, 57, 62, 76, 31, 31, 41, 58, 57, 67, 74, 76, 81, 90, 82, 71, 68, 69, 76, 80, 159, 120, 166, 163, 121, 163, 166, 119, 164, 163, 119, 160, 161, 119, 171, 143, 108, 62, 58, 59, 75, 94, 62, 54, 88, 125, 101, 120, 114, 108, 105, 97, 166, 121, 143, 159, 108, 159, 147, 118, 163, 133, 127, 164, 117, 143, 153, 112, 159, 97, 65, 80, 93, 92, 72, 65, 79, 146, 120, 106, 99, 95, 108, 130, 73, 93, 87, 61, 83, 88, 132, 116, 78, 96, 86, 120, 107, 109, 111, 95, 130, 117, 83, 104, 146, 107, 88, 79, 86, 116, 101, 116, 113, 100, 106, 119, 78, 83, 80, 84, 93, 68, 121, 112, 87, 102, 91, 126, 107, 95, 99, 101, 124, 129, 106, 93, 103, 106, 110, 95, 96, 123, 100, 104, 98, 94, 95, 124, 78, 86, 79, 77, 99, 65, 119, 108, 99, 101, 92, 112, 107, 119, 126, 108, 122, 106, 98, 73, 70, 89, 96, 85, 91, 118, 94, 106, 93, 92, 104, 129, 116, 109, 116, 89, 126, 85, 131, 107, 116, 107, 111, 107, 112, 91, 91, 125, 85, 87, 78, 86, 134, 107, 109, 131, 117, 126, 98, 110, 121, 124, 130, 114, 132, 109, 93, 105, 104, 101, 118, 105, 121, 128, 119, 99, 133, 128, 126, 141, 131, 84, 74, 88, 156, 75, 94, 119, 156, 108, 93, 92, 115, 121, 97, 91, 123, 126, 126, 108, 118, 119, 111, 110, 121, 117, 123, 102, 106, 115, 116, 114, 113, 137, 94, 56, 90, 58, 61, 63, 75, 57, 57, 98, 96, 87, 95, 79, 86, 87, 102, 100, 82, 77, 81, 79, 90, 85, 114, 79, 90, 86, 90, 121, 103, 86, 58, 63, 80, 81, 132, 128, 88, 76, 87, 150, 102, 106, 125, 101, 104, 109, 138, 136, 107, 102, 100, 127, 103, 90, 152, 92, 78, 75, 87, 153, 111, 82, 65, 63, 72, 83, 120, 120, 80, 75, 87, 129, 91, 113, 71, 85, 77, 177, 162, 158, 174, 78, 87, 70, 113, 87, 133, 89, 74, 74, 84, 130, 98, 74, 63, 67, 76, 79, 109, 110, 81, 77, 86, 112, 100, 137, 103, 86, 88, 109, 140, 138, 106, 86, 84, 104, 137, 95, 113, 91, 80, 75, 80, 115, 96, 76, 67, 62, 72, 83, 97, 94, 74, 76, 84, 94, 82, 84, 87, 89, 92, 94, 109, 111, 96, 91, 90, 85, 81, 79, 94, 83, 75, 71, 78, 100, 87, 71, 62, 66, 69, 80, 91, 83, 74, 76, 80, 97, 83, 81, 79, 80, 85, 93, 118, 124, 97, 90, 84, 79, 77, 76, 92, 81, 74, 72, 76, 95, 85, 70, 66, 57, 62, 69, 74, 74, 74, 74, 75, 80, 73, 73, 73, 76, 82, 86, 100, 106, 85, 80, 78, 78, 79, 75, 80, 76, 71, 68, 70, 75, 70, 65, 58, 57, 61, 65, 65, 63, 64, 64, 67, 68, 69, 70, 71, 72, 73, 76, 83, 88, 77, 72, 70, 69, 68, 65, 69, 68, 66, 64, 62, 66, 61, 60, 55, 50, 52, 53, 55, 57, 59, 55, 58, 58, 58, 58, 59, 61, 61, 63, 67, 69, 66, 61, 61, 59, 61, 58, 56, 58, 58, 60, 57, 55, 53, 53, 49]
    },
    "9": {
      "lamps": [{
        "x": 835,
        "y": 504,
        "r": 84,
        "c": [252, 231, 163],
        "k": 0.81,
        "cool": false
      }, {
        "x": 576,
        "y": 121,
        "r": 72,
        "c": [253, 238, 170],
        "k": 0.86,
        "cool": false
      }, {
        "x": 372,
        "y": 120,
        "r": 71,
        "c": [253, 238, 171],
        "k": 0.86,
        "cool": false
      }, {
        "x": 915,
        "y": 121,
        "r": 70,
        "c": [253, 243, 179],
        "k": 0.85,
        "cool": false
      }, {
        "x": 1232,
        "y": 121,
        "r": 70,
        "c": [253, 242, 180],
        "k": 0.84,
        "cool": false
      }, {
        "x": 571,
        "y": 494,
        "r": 71,
        "c": [252, 230, 149],
        "k": 0.68,
        "cool": false
      }],
      "sparks": [{
        "x": 569,
        "y": 617,
        "s": 13,
        "c": [254, 234, 167],
        "cool": false
      }],
      "windows": [[425, 82, 534, 257], [624, 91, 692, 255], [729, 74, 870, 257], [960, 91, 1029, 257], [1069, 82, 1178, 257]],
      "mask": "data:image/png;base64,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AAAQQAAAAAQQAABAAAEAABBAAAAAAQQAABBAAAAABBAAAEAAAQAAEEAAAAABBAAAQAABAAAEEAAAQAABAAAQQAAAAAEEAABAAAEAAAQQAABAAAEAABBAAAAAAQQAAEAAAQAABBAAAEAAAQAAEEAAAAABBAAAQAABAAAEEAAAQAABAAAQQAAAAAEEAABAAAEAAAQQAABAAAEAABBAAAAAAQQAAEAAAQAABBAAAEAAAQAAEEAAAAABBAAAQAABAAAEEAAAAAEEAAAQQAAAAAEEAABAAAEAAAQQAAAAAQQAABBAAAAAAQQAAEAAAQAABBAAAAABBAAAEEAAAAABBAAAQAABAAAEEAAAAAEEAAAQQAAAAAEEAABAAAEAAAQQAAAAAQQAABBAAAAAAQQAAEAAAQAABBAAAAABBAAAEEAAAAAEEAAAQAABAAAEEAAAAAEEAAAQQAAAAAQQAABAAAEAAAQQAAAAAQQAABBAAAAABBAAAEAAAQAABBAAAAABBAAAEEAAAAAEEAAAQAABAAAEEAAAAAEEAAAQQAAAAAQQAABAAAEAAAQQAAAAAQQAABBAAAAABBAAAEAAAQAAEEAAAAABBAAAEEAAAAAEEAAAQAABAAAQQAAAAAEEAAAQQAAAAAQQAABAAAEAABBAAAAAAQQAABBAAAAABBAAAEAAAQAAEEAAAAABBAAAEEAAAAAEEAAAQAABAAAQQAAAAAEEAAAQQAAAAAQQAABAAAEAABBAAAAAAQQAABBAAAAABBAAAEAAAQAAEEAAAAABBAAAQAABAAAEEAAAQAABAAAQQAAAAAEEAABAAAEAAAQQAABAAAEAABBAAAAAAQQAAEAAAQAABBAAAEAAAQAAEEAAAAABBAAAQAABAAAEEAAAQAABAAAQQAAAAAEEAABAAAEAAAQQAABAAAEAABBAAAAAAQQAAEAAAQAABBAAAAABBAAAEEAAAAABBAAAIMX/A2tORpRBiiPyAAAAAElFTkSuQmCC",
      "lum": [48, 49, 45, 34, 35, 27, 32, 43, 32, 31, 33, 47, 33, 32, 31, 31, 32, 35, 45, 32, 31, 30, 31, 32, 43, 32, 27, 34, 35, 45, 49, 47, 49, 56, 54, 41, 46, 37, 44, 61, 51, 60, 52, 60, 53, 52, 50, 63, 63, 51, 61, 50, 44, 42, 56, 51, 61, 45, 37, 46, 41, 55, 55, 48, 50, 75, 60, 49, 47, 44, 68, 138, 93, 96, 94, 137, 92, 90, 83, 98, 100, 97, 137, 84, 81, 78, 92, 95, 138, 71, 45, 49, 49, 60, 75, 50, 63, 54, 58, 52, 48, 46, 51, 63, 89, 111, 101, 68, 95, 104, 96, 115, 113, 91, 72, 93, 96, 92, 102, 95, 66, 52, 46, 49, 54, 59, 54, 62, 50, 71, 60, 70, 56, 42, 40, 44, 75, 88, 88, 46, 79, 90, 86, 110, 99, 81, 47, 87, 82, 80, 93, 81, 44, 40, 43, 55, 68, 64, 73, 48, 64, 66, 49, 40, 49, 50, 49, 56, 63, 66, 63, 56, 61, 58, 56, 62, 61, 55, 55, 62, 54, 54, 58, 62, 53, 51, 47, 53, 44, 43, 56, 63, 59, 65, 60, 50, 44, 43, 49, 53, 46, 46, 49, 64, 38, 51, 51, 48, 50, 47, 55, 58, 38, 45, 45, 45, 57, 52, 39, 50, 48, 50, 50, 59, 82, 86, 74, 52, 43, 43, 54, 47, 55, 54, 57, 56, 50, 60, 64, 56, 58, 58, 52, 52, 44, 57, 59, 55, 53, 54, 43, 47, 51, 70, 73, 75, 86, 78, 62, 56, 46, 46, 43, 56, 58, 53, 57, 45, 56, 62, 50, 60, 41, 60, 60, 56, 45, 60, 60, 58, 57, 44, 46, 47, 55, 67, 83, 84, 63, 66, 59, 48, 42, 50, 45, 66, 69, 69, 75, 110, 54, 48, 62, 121, 127, 91, 147, 80, 52, 69, 70, 68, 63, 42, 46, 46, 49, 61, 67, 63, 60, 66, 54, 50, 41, 50, 43, 58, 63, 61, 77, 130, 58, 83, 86, 152, 156, 106, 108, 67, 49, 54, 65, 58, 61, 43, 45, 46, 49, 55, 66, 60, 50, 54, 49, 49, 40, 45, 41, 39, 40, 41, 45, 53, 49, 51, 51, 47, 49, 56, 60, 56, 64, 43, 41, 41, 41, 38, 48, 45, 49, 49, 53, 49, 44, 49, 46, 45, 40, 45, 47, 48, 50, 52, 54, 85, 50, 48, 37, 31, 31, 38, 49, 51, 71, 56, 53, 51, 48, 46, 49, 40, 45, 47, 50, 44, 44, 45, 44, 47, 51, 56, 64, 71, 76, 82, 87, 88, 59, 64, 59, 129, 127, 60, 65, 62, 88, 88, 84, 77, 71, 67, 61, 52, 48, 44, 46, 43, 40, 44, 53, 58, 62, 67, 74, 82, 87, 94, 101, 96, 74, 83, 89, 86, 87, 90, 84, 77, 96, 104, 95, 89, 84, 81, 77, 68, 60, 55, 47, 39, 45, 46, 51, 55, 60, 62, 68, 73, 77, 82, 83, 85, 85, 89, 92, 92, 93, 92, 91, 89, 88, 86, 82, 83, 78, 71, 66, 61, 57, 53, 48, 45, 40, 43, 45, 48, 50, 54, 58, 59, 61, 64, 67, 69, 72, 73, 73, 73, 73, 76, 73, 70, 68, 68, 68, 65, 59, 56, 54, 53, 52, 50, 45, 42, 38, 39, 41, 43, 45, 46, 46, 48, 47, 51, 50, 50, 51, 52, 51, 54, 52, 52, 52, 52, 52, 52, 51, 48, 48, 46, 47, 47, 46, 43, 39, 38]
    }
  };
  var W = 1600,
    H = 900;
  // очаги с живым огнём: центр пламя и масштаб (s) относительно камина в бюро
  var FIRES = {
    0: {
      x: 148,
      y: 322,
      s: 1
    },
    // бюро
    3: {
      x: 198,
      y: 480,
      s: 1
    },
    // резиденция
    4: {
      x: 212,
      y: 464,
      s: .9
    },
    // фабрика – печь
    6: {
      x: 110,
      y: 496,
      s: .7
    },
    // лавка Лиса – малый камин
    7: {
      x: 164,
      y: 424,
      s: 1
    } // почта
  };
  var INDOOR = new Set([0, 3, 4, 5, 6, 7, 8, 9]);
  var MOOD = [
  // цвет мягкого ореола вокруг рамки сцены
  'rgba(255,128,52,.42)',
  // бюро – камин
  'rgba(122,150,255,.34)',
  // площадь – синий вечер
  'rgba(130,214,255,.36)',
  // квартал снеговиков – лёд
  'rgba(255,184,96,.38)',
  // резиденция
  'rgba(255,140,74,.38)',
  // фабрика
  'rgba(255,208,102,.38)',
  // часовая башня
  'rgba(255,170,90,.38)',
  // лавка Лиса
  'rgba(255,200,120,.34)',
  // почта
  'rgba(255,150,170,.36)',
  // кондитерская
  'rgba(236,190,110,.34)' // архив
  ];

  /* ── спрайты свечения ─────────────────────────────────────────────────── */
  function glowSprite(rgb) {
    var size = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 128;
    var c = document.createElement('canvas');
    c.width = c.height = size;
    var g = c.getContext('2d'),
      h = size / 2;
    var gr = g.createRadialGradient(h, h, 0, h, h, h);
    var _rgb = _slicedToArray(rgb, 3),
      r = _rgb[0],
      gg = _rgb[1],
      b = _rgb[2];
    gr.addColorStop(0, "rgba(".concat(r, ",").concat(gg, ",").concat(b, ",1)"));
    gr.addColorStop(.18, "rgba(".concat(r, ",").concat(gg, ",").concat(b, ",.62)"));
    gr.addColorStop(.45, "rgba(".concat(r, ",").concat(gg, ",").concat(b, ",.2)"));
    gr.addColorStop(.75, "rgba(".concat(r, ",").concat(gg, ",").concat(b, ",.05)"));
    gr.addColorStop(1, "rgba(".concat(r, ",").concat(gg, ",").concat(b, ",0)"));
    g.fillStyle = gr;
    g.fillRect(0, 0, size, size);
    return c;
  }
  var SPR = {
    warm: glowSprite([255, 190, 104]),
    amber: glowSprite([255, 144, 58]),
    white: glowSprite([255, 242, 214]),
    gold: glowSprite([255, 218, 120]),
    ice: glowSprite([188, 224, 255]),
    moon: glowSprite([150, 186, 255]),
    rose: glowSprite([255, 168, 176])
  };
  function glow(a, spr, x, y, r, alpha) {
    var op = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : 'screen';
    var sy = arguments.length > 7 && arguments[7] !== undefined ? arguments[7] : 1;
    if (alpha <= .002) return;
    a.globalAlpha = Math.min(1, alpha);
    a.globalCompositeOperation = op;
    if (sy === 1) a.drawImage(spr, x - r, y - r, r * 2, r * 2);else a.drawImage(spr, x - r, y - r * sy, r * 2, r * 2 * sy);
  }
  function star(a, x, y, s, alpha) {
    var rgb = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : '255,246,224';
    // четырёхлучевой блик
    if (alpha <= .01) return;
    a.globalAlpha = Math.min(1, alpha);
    a.globalCompositeOperation = 'lighter';
    a.fillStyle = "rgb(".concat(rgb, ")");
    a.fillRect(x - s, y - .75, s * 2, 1.5);
    a.fillRect(x - .75, y - s, 1.5, s * 2);
    a.globalAlpha = Math.min(1, alpha * .8);
    a.fillRect(x - 1.5, y - 1.5, 3, 3);
  }
  /* живой, неритмичный «шум» 0..1 для мерцания */
  var fl = function fl(t, s) {
    var x = t * .001 + s * 13.7;
    return .5 + .5 * (Math.sin(x * 5.3) * .5 + Math.sin(x * 11.7 + 1.3) * .3 + Math.sin(x * 23.1 + 2.9) * .2);
  };
  var sstep = function sstep(a, b, x) {
    x = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return x * x * (3 - 2 * x);
  };
  var rnd = function rnd(seed) {
    return function () {
      return (seed = seed * 16807 % 2147483647) / 2147483647;
    };
  };

  /* ── состояние комнат ─────────────────────────────────────────────────── */
  var states = {};
  var masks = {};
  var layer, lctx;
  var curRoom = -1,
    roomT0 = 0;
  var on = true;
  try {
    on = localStorage.getItem('buro.fx') !== '0';
  } catch (e) {}
  function sync() {
    var root = document.documentElement;
    root.classList.toggle('fx-off', !on);
    var b = document.getElementById('fxBtn');
    if (b) b.setAttribute('aria-pressed', String(on));
  }
  function toggle(v) {
    on = typeof v === 'boolean' ? v : !on;
    try {
      localStorage.setItem('buro.fx', on ? '1' : '0');
    } catch (e) {}
    sync();
    return on;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sync);else sync();
  function prepare(room) {
    var d = D[room];
    if (!d) return null;
    var R = rnd(977 + room * 131);
    var S = {
      d: d,
      lamps: d.lamps.map(function (q, i) {
        return _objectSpread(_objectSpread({}, q), {}, {
          seed: R() * 100,
          i: i
        });
      }),
      sparks: d.sparks.map(function (q, i) {
        return _objectSpread(_objectSpread({}, q), {}, {
          seed: R() * 100,
          per: 2600 + R() * 5200,
          ph: R(),
          i: i
        });
      }),
      motes: [],
      flakes: [],
      stars: [],
      tsnow: []
    };
    if (INDOOR.has(room)) for (var i = 0; i < 46; i++) S.motes.push({
      x: R() * W,
      y: R() * H,
      vx: (R() - .5) * .012,
      vy: .004 + R() * .01,
      r: .7 + R() * 1.5,
      ph: R() * 6.28,
      sw: 8 + R() * 22,
      sp: .0004 + R() * .0007
    });
    var _iterator = _createForOfIteratorHelper(d.windows.entries()),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var _step$value = _slicedToArray(_step.value, 2),
          wi = _step$value[0],
          w = _step$value[1];
        var area = (w[2] - w[0]) * (w[3] - w[1]);
        var n = Math.max(6, Math.round(area / 2600)),
          ns = Math.max(3, Math.round(area / 6500));
        for (var _i2 = 0; _i2 < n; _i2++) S.flakes.push({
          w: w,
          x: R(),
          y: R(),
          v: .012 + R() * .02,
          r: .8 + R() * 1.3,
          ph: R() * 6.28,
          dr: (R() - .3) * .012
        });
        for (var _i3 = 0; _i3 < ns; _i3++) S.stars.push({
          x: w[0] + 8 + R() * (w[2] - w[0] - 16),
          y: w[1] + 8 + R() * (w[3] - w[1] - 16) * .8,
          per: 2200 + R() * 4000,
          ph: R(),
          s: 2 + R() * 3
        });
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    if (room === 2) for (var _i = 0; _i < 120; _i++) S.tsnow.push({
      x: R() * W,
      y: R() * H,
      v: .02 + R() * .035,
      r: 1.2 + R() * 2.2,
      ph: R() * 6.28,
      a: .35 + R() * .5,
      sw: 12 + R() * 26
    });
    if (d.mask && !masks[room]) {
      var im = new Image();
      im.src = d.mask;
      masks[room] = im;
    }
    return S;
  }
  var state = function state(room) {
    return states[room] || (states[room] = prepare(room));
  };
  function lumAt(S, x, y) {
    var gx = Math.max(0, Math.min(31, x / 50 | 0)),
      gy = Math.max(0, Math.min(17, y / 50 | 0));
    return S.d.lum[gy * 32 + gx] / 255;
  }
  function enterRoom(room, t) {
    curRoom = room;
    roomT0 = t;
    try {
      document.documentElement.style.setProperty('--fx-glow', MOOD[room] || MOOD[0]);
    } catch (e) {}
  }

  /* ── камин: огонь по центру F {x, y, s} ───────────────────────────────── */
  function fire(a, t, RM, k, F) {
    var s = F.s,
      X = F.x,
      Y = F.y,
      ss = Math.max(.75, s);
    var f1 = RM ? .7 : fl(t, 1),
      f2 = RM ? .7 : fl(t * 1.9, 2),
      slow = RM ? .7 : .5 + .5 * Math.sin(t / 2300);
    var flick = .72 + .28 * f1;
    // широкий тёплый свет на стенах и полу, слегка «дышит»
    glow(a, SPR.amber, X + 40 * s, Y + 70 * s, (330 + 22 * slow) * s, (.2 + .08 * f1) * k, 'screen', .72);
    glow(a, SPR.warm, X + 10 * s, Y + 10 * s, (150 + 14 * f1) * s, (.34 + .16 * f2) * k);
    // сам огонь
    glow(a, SPR.amber, X, Y - 6 * s, (78 + 10 * f2) * s, (.4 + .2 * f1) * k, 'screen');
    glow(a, SPR.white, X, Y - 10 * s, (30 + 5 * f2) * s, (.22 + .2 * f2) * k, 'lighter');
    // язычки: мягкие вытянутые пятна, лениво танцуют
    if (!RM) for (var i = 0; i < 4; i++) {
      var ph = t / (520 + i * 170) + i * 1.9;
      var _x = X + ((i - 1.5) * 15 + Math.sin(ph) * 7) * s,
        _y = Y - (10 + 12 * Math.abs(Math.sin(ph * .8))) * s;
      glow(a, SPR.gold, _x, _y, (26 + 6 * Math.sin(ph * 1.3 + i)) * s, (.18 + .1 * Math.sin(ph * 1.7)) * k, 'screen', 1.5);
    }
    // искры, поднимающиеся вверх
    if (!RM) for (var _i4 = 0; _i4 < 16; _i4++) {
      var life = 1700 + _i4 % 5 * 420;
      var p = (t / life + _i4 * .371) % 1;
      var _x2 = X + ((_i4 % 7 - 3) * 8 + Math.sin(p * 7 + _i4 * 1.7) * 11 * p) * s;
      var _y2 = Y + 14 * s - p * (84 + _i4 % 4 * 22) * s;
      var al = Math.pow(1 - p, 1.6) * Math.min(1, p * 9) * .95;
      a.globalAlpha = al * k;
      a.globalCompositeOperation = 'lighter';
      a.fillStyle = p < .35 ? '#ffe9a0' : p < .7 ? '#ffb257' : '#ff7a38';
      var sz = (1.1 + _i4 % 3 * .55 * (1 - p * .6)) * ss;
      a.fillRect(_x2 - sz / 2, _y2 - sz / 2, sz, sz);
      if (_i4 % 3 === 0) glow(a, SPR.amber, _x2, _y2, 9 * ss, al * .4 * k, 'screen');
    }
    return flick;
  }

  /* ── фон: свет за персонажами ─────────────────────────────────────────── */
  function legacy(a, room, t, RM) {
    // прежний камин: один круг света
    if (room) return;
    var r = RM ? 100 : 90 + 20 * Math.sin(t / 120),
      h = a.createRadialGradient(145, 330, 0, 145, 330, r);
    h.addColorStop(0, '#ffcf62aa');
    h.addColorStop(1, '#ffa12000');
    a.fillStyle = h;
    a.fillRect(145 - r, 330 - r, r * 2, r * 2);
  }
  function back(a, room, t, dt, RM) {
    if (!on) return legacy(a, room, t, RM);
    if (room !== curRoom) enterRoom(room, t);
    var S = state(room);
    if (!S) return;
    var k = RM ? 1 : Math.min(1, (t - roomT0) / 1500);
    var e = k * k * (3 - 2 * k);
    a.save();
    // лунные лучи из окон
    S.d.windows.forEach(function (w, i) {
      var x0 = w[0] + 8,
        x1 = w[2] - 8,
        y1 = w[3] - 4,
        len = 330 + i % 2 * 40;
      var breathe = RM ? .75 : .72 + .28 * Math.sin(t / 3600 + i * 1.7 + w[0] * .004);
      var slant = 46,
        spread = 30;
      var gr = a.createLinearGradient(0, y1, 0, y1 + len);
      gr.addColorStop(0, 'rgba(172,200,255,.55)');
      gr.addColorStop(.45, 'rgba(160,190,255,.16)');
      gr.addColorStop(1, 'rgba(150,180,255,0)');
      a.globalCompositeOperation = 'screen';
      a.globalAlpha = .17 * breathe * e;
      a.fillStyle = gr;
      a.beginPath();
      a.moveTo(x0, y1);
      a.lineTo(x1, y1);
      a.lineTo(x1 + slant + spread, y1 + len);
      a.lineTo(x0 + slant - spread, y1 + len);
      a.closePath();
      a.fill();
    });
    // за стеклом: снег, звёзды, мерцание ночи
    var m = masks[room];
    if (S.d.windows.length && m && m.complete && m.naturalWidth) {
      if (!layer) {
        layer = document.createElement('canvas');
        layer.width = 800;
        layer.height = 450;
        lctx = layer.getContext('2d');
      }
      var _l = lctx;
      _l.globalCompositeOperation = 'source-over';
      _l.globalAlpha = 1;
      _l.clearRect(0, 0, 800, 450);
      _l.fillStyle = "rgba(150,190,255,".concat(.1 + (RM ? .02 : .05 * (.5 + .5 * Math.sin(t / 2800))), ")");
      _l.fillRect(0, 0, 800, 450);
      var _iterator2 = _createForOfIteratorHelper(S.stars),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var _s = _step2.value;
          var p = RM ? .5 : Math.pow(Math.max(0, Math.sin(6.283 * (t / _s.per + _s.ph))), 8);
          if (p < .02) continue;
          _l.fillStyle = "rgba(255,255,255,".concat(.25 + .7 * p, ")");
          _l.fillRect(_s.x / 2 - _s.s * p * .5, _s.y / 2 - .5, _s.s * p, 1);
          _l.fillRect(_s.x / 2 - .5, _s.y / 2 - _s.s * p * .5, 1, _s.s * p);
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      var _iterator3 = _createForOfIteratorHelper(S.flakes),
        _step3;
      try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
          var f = _step3.value;
          var w = f.w,
            ww = w[2] - w[0],
            hh = w[3] - w[1];
          var yy = RM ? f.y : (f.y + t * f.v / hh * 1) % 1,
            xx = (f.x + (RM ? 0 : Math.sin(t / 1700 + f.ph) * 10 / ww + t * f.dr / ww) + 1) % 1;
          _l.fillStyle = "rgba(255,255,255,".concat(.55 + .3 * Math.sin(f.ph + t / 900), ")");
          _l.beginPath();
          _l.arc((w[0] + xx * ww) / 2, (w[1] + yy * hh) / 2, f.r, 0, 6.283);
          _l.fill();
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
      _l.globalCompositeOperation = 'destination-in';
      _l.drawImage(m, 0, 0);
      a.globalCompositeOperation = 'screen';
      a.globalAlpha = e;
      a.drawImage(layer, 0, 0, W, H);
    }
    // лампы и окна с огнями
    var _iterator4 = _createForOfIteratorHelper(S.lamps),
      _step4;
    try {
      for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
        var q = _step4.value;
        var _f = RM ? .7 : fl(t, q.seed);
        var cool = q.cool,
          spr = cool ? SPR.ice : q.c[2] > 190 ? SPR.white : SPR.warm;
        var amp = cool ? .06 : .16;
        var base = (.22 + .22 * q.k) * (1 - amp + amp * 2 * _f);
        glow(a, spr, q.x, q.y, q.r * (.96 + .06 * _f), base * e);
        glow(a, SPR.white, q.x, q.y, q.r * .34, .15 * (.7 + .6 * _f) * e, 'lighter');
      }
      // искорки: тёплые – ровное тихое мерцание, холодные – редкие блики
    } catch (err) {
      _iterator4.e(err);
    } finally {
      _iterator4.f();
    }
    var _iterator5 = _createForOfIteratorHelper(S.sparks),
      _step5;
    try {
      for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
        var _q = _step5.value;
        var ph = t / _q.per + _q.ph;
        if (_q.cool) {
          var _p = RM ? .35 : Math.pow(Math.max(0, Math.sin(6.283 * ph)), 10);
          if (_p > .03) {
            glow(a, SPR.ice, _q.x, _q.y, _q.s * 2.6, .32 * _p * e);
            star(a, _q.x, _q.y, _q.s * (.8 + 1.5 * _p), .85 * _p * e, '235,246,255');
          }
        } else {
          var _f2 = RM ? .7 : fl(t * .8, _q.seed);
          glow(a, SPR.warm, _q.x, _q.y, _q.s * 2.7, (.12 + .14 * _f2) * e);
          if (!RM) {
            var _p2 = Math.pow(Math.max(0, Math.sin(6.283 * ph)), 14);
            if (_p2 > .03) star(a, _q.x, _q.y, _q.s * (.7 + 1.3 * _p2), .75 * _p2 * e, '255,238,190');
          }
        }
      }
    } catch (err) {
      _iterator5.e(err);
    } finally {
      _iterator5.f();
    }
    var F = FIRES[room];
    if (F) fire(a, t, RM, e, F);
    a.restore();
    a.globalAlpha = 1;
    a.globalCompositeOperation = 'source-over';
  }

  /* ── передний план ────────────────────────────────────────────────────── */
  function front(a, room, t, dt, RM) {
    if (!on) return;
    var S = state(room);
    if (!S) return;
    var k = RM ? 1 : Math.min(1, (t - roomT0) / 1500),
      e = k * k * (3 - 2 * k);
    a.save();
    // тёплый отсвет на героях: мягкий свет у очага и крупных ламп
    a.globalCompositeOperation = 'soft-light';
    var F = FIRES[room];
    if (F) {
      var f = RM ? .7 : fl(t, 1);
      var cx = F.x + 20 * F.s,
        cy = F.y + 40 * F.s,
        R = 430 * F.s;
      var gr = a.createRadialGradient(cx, cy, 10 * F.s, cx, cy, R);
      gr.addColorStop(0, 'rgba(255,150,64,1)');
      gr.addColorStop(1, 'rgba(255,130,50,0)');
      a.globalAlpha = (.3 + .12 * f) * e;
      a.fillStyle = gr;
      a.fillRect(cx - R, cy - R, R * 2, R * 2);
    } else {
      var n = 0;
      var _iterator6 = _createForOfIteratorHelper(S.lamps),
        _step6;
      try {
        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
          var q = _step6.value;
          if (n++ > 7 || q.cool || q.r < 52) continue;
          var _f3 = RM ? .7 : fl(t, q.seed);
          var _R = q.r * 2.4,
            _gr = a.createRadialGradient(q.x, q.y, 6, q.x, q.y, _R);
          _gr.addColorStop(0, 'rgba(255,196,110,1)');
          _gr.addColorStop(1, 'rgba(255,180,90,0)');
          a.globalAlpha = (.16 + .08 * _f3) * e;
          a.fillStyle = _gr;
          a.fillRect(q.x - _R, q.y - _R, _R * 2, _R * 2);
        }
      } catch (err) {
        _iterator6.e(err);
      } finally {
        _iterator6.f();
      }
    }
    a.globalCompositeOperation = 'source-over';
    // пылинки в тёплом воздухе – видны там, где светло
    if (S.motes.length) {
      var _iterator7 = _createForOfIteratorHelper(S.motes),
        _step7;
      try {
        for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
          var m = _step7.value;
          var _x3 = void 0,
            _y3 = void 0;
          if (RM) {
            _x3 = m.x;
            _y3 = m.y;
          } else {
            _x3 = ((m.x + t * m.vx + Math.sin(t * m.sp + m.ph) * m.sw) % W + W) % W;
            _y3 = ((m.y - t * m.vy) % H + H) % H;
          }
          var vis = sstep(.28, .8, lumAt(S, _x3, _y3));
          var tw = RM ? .8 : .55 + .45 * Math.sin(t / 900 + m.ph * 3);
          var al = (.08 + .5 * vis) * tw * e;
          if (al < .03) continue;
          a.globalAlpha = al;
          a.fillStyle = '#ffeccb';
          a.beginPath();
          a.arc(_x3, _y3, m.r, 0, 6.283);
          a.fill();
          if (m.r > 1.7) glow(a, SPR.white, _x3, _y3, m.r * 5, al * .3, 'screen');
        }
      } catch (err) {
        _iterator7.e(err);
      } finally {
        _iterator7.f();
      }
      a.globalCompositeOperation = 'source-over';
    }
    // квартал снеговиков – лёгкий снегопад
    if (S.tsnow.length) {
      a.fillStyle = '#fff';
      var _iterator8 = _createForOfIteratorHelper(S.tsnow),
        _step8;
      try {
        for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
          var _s2 = _step8.value;
          var _y4 = RM ? _s2.y : (_s2.y + t * _s2.v) % H,
            _x4 = RM ? _s2.x : ((_s2.x + Math.sin(t / 1400 + _s2.ph) * _s2.sw) % W + W) % W;
          a.globalAlpha = _s2.a * .8 * e;
          a.beginPath();
          a.arc(_x4, _y4, _s2.r, 0, 6.283);
          a.fill();
        }
      } catch (err) {
        _iterator8.e(err);
      } finally {
        _iterator8.f();
      }
    }
    // дыхание виньетки: по краям чуть темнее, к центру светлее
    var br = RM ? 0 : Math.sin(t / 3400);
    a.save();
    a.translate(W / 2, H * .48);
    a.scale(W / H, 1);
    var vg = a.createRadialGradient(0, 0, 330, 0, 0, 640);
    vg.addColorStop(0, 'rgba(6,4,16,0)');
    vg.addColorStop(1, INDOOR.has(room) ? 'rgba(6,4,16,1)' : 'rgba(4,8,26,1)');
    a.globalAlpha = (.17 + .035 * br) * e;
    a.fillStyle = vg;
    a.fillRect(-W, -H, W * 2, H * 2);
    a.restore();
    a.restore();
    a.globalAlpha = 1;
    a.globalCompositeOperation = 'source-over';
  }

  /* ── предметы: тёплое «дыхание» подсказки ─────────────────────────────── */
  function glint(a, x, y, size, t, RM) {
    if (!on) return;
    var p = RM ? .5 : .5 + .5 * Math.sin(t / 820 + x * .013);
    a.save();
    glow(a, SPR.gold, x, y, size * (.95 + .12 * p), .16 + .13 * p, 'screen');
    a.restore();
    a.globalAlpha = 1;
    a.globalCompositeOperation = 'source-over';
  }
  function twinkle(a, x, y, size, t, RM) {
    if (RM || !on) return;
    var cyc = 3600,
      p = (t + (x * 37 + y * 17) % cyc) % cyc / cyc;
    if (p > .22) return;
    var q = Math.sin(p / .22 * Math.PI),
      ang = (x * 7 + y * 3) % 6.283;
    a.save();
    star(a, x + Math.cos(ang) * size * .28, y - Math.abs(Math.sin(ang)) * size * .26, 5 + 7 * q, .9 * q);
    a.restore();
    a.globalAlpha = 1;
    a.globalCompositeOperation = 'source-over';
  }
  /* мягкое дыхание героев (масштаб от ступней) */
  var breath = function breath(t, seed, RM) {
    return RM || !on ? 0 : Math.sin(t / 950 + seed) * .008;
  };
  return {
    back: back,
    front: front,
    glint: glint,
    twinkle: twinkle,
    breath: breath,
    toggle: toggle,
    get on() {
      return on;
    }
  };
}();

/* Толковое бюро · Дело № 31/12 - движок. Редакция 11.
   ART и DATA подставляет сборка. */
'use strict';
var ctx = c.getContext('2d');
var BASE_W = 1600,
  BASE_H = 900;
var labelPx = 32;
function sceneRect() {
  var r = c.getBoundingClientRect(),
    border = c.clientLeft || 0;
  var width = Math.min(r.width - 2 * border, (r.height - 2 * border) * BASE_W / BASE_H);
  var height = width * BASE_H / BASE_W;
  return {
    width: width,
    height: height,
    left: r.left + (r.width - width) / 2,
    top: r.top + (r.height - height) / 2
  };
}
function fitCanvas() {
  var width = sceneRect().width;
  if (!(width > 0)) return;
  var dpr = Math.min(globalThis.devicePixelRatio || 1, 2);
  var w = Math.round(c.getBoundingClientRect().width * dpr),
    h = Math.round(w * BASE_H / BASE_W);
  if (c.width !== w || c.height !== h) {
    c.width = w;
    c.height = h;
  }
  ctx.setTransform(w / BASE_W, 0, 0, h / BASE_H, 0, 0);
  var big = document.body.classList.contains('big') ? 1.25 : 1;
  labelPx = Math.max(14, Math.min(24, width / 48)) * big * BASE_W / width;
}
(_globalThis$addEventL = globalThis.addEventListener) === null || _globalThis$addEventL === void 0 || _globalThis$addEventL.call(globalThis, 'resize', fitCanvas);
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(fitCanvas).observe(c);
var names = DATA.rooms;
var art = ART.map(function (src) {
  var a = new Image();
  a.src = src;
  return a;
});
var npcImages = Object.fromEntries(Object.entries(DATA.npcSprites || {}).map(function (_ref) {
  var _ref2 = _slicedToArray(_ref, 2),
    key = _ref2[0],
    src = _ref2[1];
  var img = new Image();
  img.src = src;
  return [key, img];
}));
var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── звук: 37 эффектов + 10 амбиентов (WebAudio, без ассетов) ──
   Музыка и эффекты регулируются независимо.
   Первый жест пользователя разблокирует AudioContext. */
var SFX_NAMES = ['door', 'doorHeavy', 'stamp', 'sealStamp', 'fastStamp', 'pageTurn', 'folder', 'closeBook', 'record', 'clue', 'right', 'wrong', 'unlock', 'coin', 'spring', 'wings', 'coo', 'phone', 'sleigh', 'warmChime', 'winSmall', 'winBig', 'toll', 'choir', 'bell', 'glock', 'accept', 'failReturn', 'crush', 'conveyor', 'gost', 'shopBell', 'hello', 'toast', 'sweep', 'press', 'warnSoft', 'warnHard'];
var SFX_AMBIENT = ['bureau', 'square', 'snowmen', 'residence', 'factory', 'tower', 'fox', 'post', 'candy', 'archive'];
var AMBIENT_BY_ROOM = {
  0: 'bureau',
  1: 'square',
  2: 'snowmen',
  3: 'residence',
  4: 'factory',
  5: 'tower',
  6: 'fox',
  7: 'post',
  8: 'candy',
  9: 'archive'
};
// Характерный звук при первом входе в локацию.
var ROOM_FX = {
  1: 'bell',
  2: 'sleigh',
  3: 'warmChime',
  4: 'conveyor',
  5: 'toll',
  6: 'phone',
  7: 'wings',
  8: 'shopBell'
};
// Зимний вальс. Бас, две ноты сопровождения и мелодия по восьмым.
var score = [[48, 55, 64, 76, 0, 0, 74, 72, 0], [43, 55, 59, 71, 0, 67, 0, 0, 0], [45, 52, 60, 69, 0, 72, 0, 76, 0], [41, 53, 57, 74, 0, 0, 72, 69, 0], [48, 55, 64, 67, 0, 0, 0, 64, 67], [50, 57, 62, 69, 0, 65, 0, 0, 0], [43, 50, 59, 67, 0, 71, 0, 74, 0], [48, 55, 64, 72, 0, 0, 0, 0, 0], [45, 52, 60, 0, 0, 64, 69, 72, 0], [40, 52, 59, 71, 0, 0, 67, 64, 0], [41, 53, 60, 69, 0, 72, 0, 0, 0], [48, 55, 64, 67, 0, 0, 0, 0, 0], [50, 57, 65, 65, 0, 69, 72, 74, 0], [43, 55, 59, 71, 0, 69, 0, 67, 0], [48, 55, 64, 64, 0, 0, 62, 60, 0], [43, 55, 62, 0, 0, 0, 0, 0, 0]];
// Первый такт, темп, транспозиция и громкость.
var arrangements = {
  bureau: [0, 76, 0, .86],
  square: [4, 84, 2, .94],
  snowmen: [10, 72, 5, .79],
  residence: [2, 77, -2, .87],
  factory: [6, 91, 0, .81],
  tower: [8, 65, -3, .78],
  fox: [9, 79, -2, .82],
  post: [12, 83, 2, .85],
  candy: [0, 86, 3, .82],
  archive: [8, 62, -5, .59]
};
var pianoNotes = new Map();
function feltNote(ctx, note) {
  if (pianoNotes.has(note)) return pianoNotes.get(note);
  var rate = 24000,
    length = note < 55 ? 3.6 : 2.8;
  var buffer = ctx.createBuffer(1, Math.round(length * rate), rate);
  var data = buffer.getChannelData(0);
  var w = 2 * Math.PI * 440 * Math.pow(2, (note - 69) / 12) / rate;
  for (var _i5 = 0, _arr = [[1, .53, 5], [1.0016, .13, 6], [2.0008, .22, 9], [3.003, .09, 15], [4.007, .045, 26], [6.02, .017, 52]]; _i5 < _arr.length; _i5++) {
    var _arr$_i = _slicedToArray(_arr[_i5], 3),
      ratio = _arr$_i[0],
      amp = _arr$_i[1],
      decay = _arr$_i[2];
    var step = 2 * Math.cos(w * ratio),
      loss = Math.exp(-decay / data.length);
    var prev = 0,
      v = Math.sin(w * ratio),
      level = amp;
    for (var i = 0; i < data.length; i++) {
      data[i] += v * level;
      var next = step * v - prev;
      prev = v;
      v = next;
      level *= loss;
    }
  }
  for (var _i6 = 0; _i6 < data.length; _i6++) data[_i6] *= Math.min(1, _i6 / 240, (data.length - _i6) / 1800);
  pianoNotes.set(note, buffer);
  return buffer;
}
// Тихие атмосферные подложки локаций; эффекты и подложки идут через общую кнопку «Звук».
var AMBIENT_BEDS = {
  bureau: {
    drone: [[82.4, 'sine', .003]],
    noise: ['lowpass', 620, .005, .08]
  },
  square: {
    noise: ['lowpass', 510, .023, .071]
  },
  snowmen: {
    noise: ['lowpass', 750, .016, .11]
  },
  residence: {
    noise: ['lowpass', 480, .013, .10]
  },
  factory: {
    drone: [[49, 'sine', .005]],
    noise: ['bandpass', 420, .019, .12]
  },
  tower: {
    noise: ['lowpass', 390, .012, .06]
  },
  fox: {
    noise: ['highpass', 2500, .004, .14]
  },
  post: {
    drone: [[60, 'sine', .009]],
    noise: ['bandpass', 900, .009, .21]
  },
  candy: {
    drone: [[196, 'sine', .003]],
    noise: ['highpass', 2600, .004, .09]
  },
  archive: {
    noise: ['lowpass', 320, .004, .07]
  }
};
var SFX_KEY = 'buro.sound';
var SFX = null,
  sfxOn = true,
  sfxMoodKind = null,
  sfxTimer = 0;
try {
  var v = localStorage.getItem(SFX_KEY);
  if (v !== null) sfxOn = v !== '0';
} catch (_unused) {}
var musicOn = true,
  musicTimer,
  effectsBus,
  musicBus,
  ambBus = null,
  MUSIC_FADE = .7;
var conveyorTimer = 0,
  conveyorStep = 0,
  fireTimer = 0,
  foxTimer = 0;
try {
  musicOn = localStorage.getItem('buro.music') !== '0';
} catch (_unused2) {}
function sfxCtx() {
  return SFX;
}
function sfxTone(freq, dur) {
  var opts = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  var a = sfxCtx();
  if (!a) return;
  var t = a.currentTime + (opts.delay || 0);
  var osc = a.createOscillator(),
    gain = a.createGain();
  osc.type = opts.type || 'sine';
  osc.frequency.setValueAtTime(freq, t);
  if (opts.to) osc.frequency.exponentialRampToValueAtTime(opts.to, t + dur);
  gain.gain.setValueAtTime(.0001, t);
  gain.gain.exponentialRampToValueAtTime(Math.max(.0002, opts.gain || .07), t + Math.min(.02, dur / 4));
  gain.gain.exponentialRampToValueAtTime(.0001, t + dur);
  osc.connect(gain);
  gain.connect(opts.bus || effectsBus);
  osc.start(t);
  osc.stop(t + dur + .02);
}
function sfxNoise(dur) {
  var opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var a = sfxCtx();
  if (!a) return;
  var t = a.currentTime + (opts.delay || 0),
    n = Math.max(1, Math.floor(a.sampleRate * dur));
  var buf = a.createBuffer(1, n, a.sampleRate),
    d = buf.getChannelData(0);
  for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  var src = a.createBufferSource(),
    filter = a.createBiquadFilter(),
    gain = a.createGain();
  src.buffer = buf;
  filter.type = opts.filter || 'bandpass';
  filter.frequency.value = opts.freq || 1200;
  gain.gain.setValueAtTime(Math.max(.0002, opts.gain || .05), t);
  gain.gain.exponentialRampToValueAtTime(.0001, t + dur);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(opts.bus || effectsBus);
  src.start(t);
}
function sfxBell(f) {
  var delay = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
  var gain = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : .07;
  sfxTone(f, .82, {
    delay: delay,
    gain: gain * .8
  });
  sfxTone(f * 2.71, .32, {
    delay: delay,
    gain: gain * .23
  });
  sfxTone(f * 4.08, .14, {
    delay: delay,
    gain: gain * .09
  });
}
function sfxFirst(locationId, name) {
  if (!name) return;
  try {
    var _s3, _s3$sfxSeen;
    (_s3$sfxSeen = (_s3 = s).sfxSeen) !== null && _s3$sfxSeen !== void 0 ? _s3$sfxSeen : _s3.sfxSeen = {};
    if (s.sfxSeen[locationId]) return;
    s.sfxSeen[locationId] = 1;
  } catch (_unused3) {}
  if (!sfxOn || !SFX) return;
  var story = s;
  setTimeout(function () {
    if (story === s && room === locationId && !document.hidden) sfxPlay(name);
  }, 510);
}
// Шумы трения и короткие резонансы. По одному буферу на материал.
var soundCache = new Map();
function materialSound(name) {
  var volume = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
  var delay = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
  var ctx = sfxCtx();
  if (!ctx || !sfxOn) return;
  var buffer = soundCache.get(name);
  if (!buffer) {
    var layer = function layer(start, dur, signal) {
      var offset = Math.round(start * rate);
      for (var i = 0; i < dur * rate && offset + i < out.length; i++) out[offset + i] += signal(i / rate);
    };
    var strike = function strike(at, hz, dur, level) {
      layer(at, dur, function (t) {
        return level * Math.min(1, t / .0015) * Math.exp(-6 * t / dur) * Math.sin(2 * Math.PI * hz * t);
      });
    };
    var rub = function rub(at, dur, hz, level) {
      var attack = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : .12;
      var grain = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : 0;
      var low = 0,
        high = 0,
        flutter = 0;
      var k = 1 - Math.exp(-6.28 * hz / rate);
      layer(at, dur, function (t) {
        var u = t / dur;
        if (Math.random() < 160 / rate) flutter = Math.random();
        low += k * (Math.random() * 2 - 1 - low);
        high += k * .24 * (low - high);
        var env = u < attack ? u / attack : (1 - u) / (1 - attack);
        return level * (low - high) * env * (1 - grain * flutter);
      });
    };
    var knock = function knock(at, hz, level) {
      rub(at, .048, 2200, level, .04);
      strike(at, hz, .165, level * .56);
      strike(at, hz * 1.73, .082, level * .33);
    };
    var latch = function latch(at) {
      rub(at, .035, 5300, .12);
      strike(at, 2130, .085, .028);
      strike(at + .032, 1220, .074, .033);
      rub(at + .032, .042, 2100, .15);
    };
    var rate = ctx.sampleRate;
    var length = {
      door: .59,
      metal: .35,
      paper: .38,
      folder: .5,
      book: .32,
      pencil: .43,
      stamp: .26,
      click: .09,
      snow: .27,
      wood: .2,
      stone: .21,
      wing: .53,
      pigeon: 1.75,
      phone: 1.05
    }[name];
    buffer = ctx.createBuffer(1, Math.ceil(rate * length), rate);
    var out = buffer.getChannelData(0);
    switch (name) {
      case 'door':
        latch(0);
        rub(.064, .245, 670, .13, .48, .7);
        for (var i = 0; i < 10; i++) strike(.09 + i * .016, 410 - i * 13, .047, .013);
        knock(.315, 129, .21);
        strike(.316, 78, .265, .065);
        latch(.371);
        break;
      case 'metal':
        latch(0);
        knock(.12, 395, .09);
        latch(.18);
        break;
      case 'paper':
      case 'folder':
        rub(0, .185, 5600, .081, .68, .65);
        rub(.083, .23, 1750, .17, .41, .55);
        rub(.19, .125, 6100, .061, .3, .7);
        rub(.26, .085, 850, .18);
        if (name === 'folder') knock(.302, 167, .105);
        break;
      case 'book':
        rub(0, .13, 1600, .15, .6);
        knock(.105, 121, .215);
        rub(.13, .125, 470, .18);
        break;
      case 'pencil':
        [0, .077, .131, .24, .31].forEach(function (t, i) {
          return rub(t, [.066, .04, .088, .052, .081][i], 4100, .085, .38, .65);
        });
        break;
      case 'stamp':
        knock(0, 198, .24);
        rub(.01, .072, 920, .22);
        knock(.087, 410, .056);
        break;
      case 'click':
        rub(0, .022, 3200, .082);
        strike(.001, 720, .046, .029);
        rub(.028, .029, 1450, .07);
        break;
      case 'snow':
        rub(0, .205, 650, .21, .27, .58);
        rub(.04, .211, 4000, .076, .32, .89);
        break;
      case 'wood':
        knock(0, 148, .072);
        rub(.068, .082, 880, .088);
        break;
      case 'stone':
        knock(0, 260, .081);
        rub(.058, .062, 2500, .044);
        strike(.062, 460, .11, .017);
        break;
      case 'pigeon':
        {
          var syllable = function syllable(at, dur, base, rise, fall, amp, flutter) {
            layer(at, dur, function (t) {
              var u = t / dur;
              var pulse = 2 * Math.PI * (flutter * t + 1.7 * t * t);
              var hz = base + rise * (1 - Math.exp(-u * 8)) - fall * u * u + 8 * Math.sin(pulse) + 3 * Math.sin(32 * t);
              phase += 2 * Math.PI * hz / rate;
              breath = .84 * breath + .16 * (Math.random() * 2 - 1);
              var envelope = Math.pow(Math.min(1, u * 7, (1 - u) * 4), 1.3);
              var throat = .68 + .26 * Math.sin(pulse) + .09 * Math.sin(2 * pulse);
              var voice = Math.sin(phase) + .26 * Math.sin(2 * phase + .3) + .08 * Math.sin(3 * phase);
              return amp * envelope * (throat * voice + .34 * breath);
            });
          };
          // Слитное воркование с горловой пульсацией, выдохом и затухающим ответом.
          var phase = 0,
            breath = 0;
          syllable(0, .13, 250, 37, 10, .031, 22);
          syllable(.104, .52, 285, 43, 74, .066, 28);
          syllable(.61, .155, 254, 12, 35, .026, 25);
          syllable(.889, .102, 244, 39, 12, .025, 21);
          syllable(.977, .51, 284, 30, 70, .052, 26);
          syllable(1.475, .193, 238, 15, 26, .021, 19);
          break;
        }
      case 'wing':
        [0, .147, .316].forEach(function (t) {
          rub(t, .136, 510, .21, .38);
          rub(t + .015, .092, 2600, .07, .4, .65);
        });
        break;
      case 'phone':
        for (var _i7 = 0; _i7 < 9; _i7++) {
          var t = _i7 * .074,
            f = _i7 % 2 ? 1210 : 995;
          strike(t, f, .34, .044);
          strike(t, f * 2.41, .19, .018);
          rub(t, .015, 3200, .05);
        }
        break;
    }
    soundCache.set(name, buffer);
  }
  var source = ctx.createBufferSource(),
    gain = ctx.createGain();
  source.buffer = buffer;
  source.playbackRate.value = .96 + Math.random() * .08;
  gain.gain.value = volume;
  source.connect(gain);
  gain.connect(effectsBus);
  source.start(ctx.currentTime + delay);
}
var stride = 0;
function footsteps(distance) {
  if (!distance || !sfxOn || !SFX) return;
  stride += distance;
  if (stride < 10) return;
  stride %= 10;
  var surface = room === 1 ? 'snow' : [2, 4, 5].includes(room) ? 'stone' : 'wood';
  materialSound(surface, .56 + Math.random() * .18);
}
function sfxPlay(name) {
  if (!sfxOn) return;
  switch (name) {
    case 'door':
      materialSound('door');
      break;
    case 'doorHeavy':
      materialSound('door', .86);
      materialSound('book', .7, .21);
      break;
    case 'stamp':
      materialSound('stamp');
      break;
    case 'sealStamp':
      materialSound('paper', .45);
      materialSound('stamp', .94, .22);
      break;
    case 'fastStamp':
      materialSound('stamp', .64);
      materialSound('stamp', .6, .145);
      break;
    case 'pageTurn':
      materialSound('paper');
      break;
    case 'folder':
      materialSound('folder');
      break;
    case 'closeBook':
      materialSound('book');
      break;
    case 'record':
      materialSound('pencil');
      break;
    case 'clue':
      sfxBell(783.99, 0, .06);
      sfxBell(1046.5, .07, .045);
      break;
    case 'right':
      [523.25, 659.25, 783.99].forEach(function (f, i) {
        return sfxBell(f, i * .08, .065);
      });
      break;
    case 'wrong':
      sfxTone(294, .2, {
        gain: .033
      });
      sfxTone(196, .27, {
        delay: .105,
        gain: .039
      });
      break;
    case 'unlock':
      materialSound('metal');
      break;
    case 'coin':
      sfxTone(1568, .09, {
        gain: .045,
        type: 'sine'
      });
      sfxTone(2093, .09, {
        delay: .07,
        gain: .04,
        type: 'sine'
      });
      break;
    case 'spring':
      materialSound('click', .65);
      sfxTone(495, .095, {
        to: 570,
        gain: .026
      });
      sfxTone(745, .16, {
        delay: .08,
        to: 715,
        gain: .023
      });
      break;
    case 'wings':
      materialSound('wing');
      break;
    case 'coo':
      materialSound('pigeon');
      break;
    case 'phone':
      materialSound('phone');
      break;
    case 'sleigh':
      [0, .052, .21, .294, .46].forEach(function (d, i) {
        return sfxBell([1610, 2170, 1430, 2070, 1650][i], d, .018);
      });
      break;
    case 'warmChime':
      [659.25, 880].forEach(function (f, i) {
        return sfxBell(f, i * .1, .04);
      });
      break;
    case 'winSmall':
      [523.25, 659.25, 783.99].forEach(function (f, i) {
        return sfxBell(f, i * .1, .06);
      });
      break;
    case 'winBig':
      [523.25, 587.33, 659.25, 783.99, 1046.5].forEach(function (f, i) {
        return sfxBell(f, i * .18, .07);
      });
      break;
    case 'toll':
      [147, 294, 352, 601, 827].forEach(function (f, i) {
        return sfxTone(f, 2.9 - i * .39, {
          gain: .061 / (1 + i * .55)
        });
      });
      break;
    case 'choir':
      [261.6, 329.6, 392, 523.25].forEach(function (f, i) {
        return sfxTone(f, 1.1, {
          delay: i * .08,
          gain: .035,
          type: 'sine'
        });
      });
      break;
    case 'bell':
      sfxBell(523.25, 0, .036);
      sfxBell(392, .32, .038);
      break;
    case 'glock':
      [1046.5, 1174.7, 1318.5, 1568].forEach(function (f, i) {
        return sfxBell(f, i * .08, .045);
      });
      break;
    case 'accept':
      materialSound('click', .75);
      break;
    case 'failReturn':
      [440, 392, 330, 262].forEach(function (f, i) {
        return sfxTone(f, .22, {
          delay: i * .13,
          gain: .06,
          type: 'triangle'
        });
      });
      break;
    case 'crush':
      materialSound('folder');
      materialSound('stamp', .75, .14);
      break;
    case 'conveyor':
      sfxTone(70, .5, {
        to: 96,
        gain: .022,
        type: 'triangle'
      });
      sfxNoise(.45, {
        freq: 420,
        gain: .016,
        filter: 'bandpass'
      });
      sfxNoise(.04, {
        freq: 1800,
        gain: .016,
        filter: 'bandpass',
        delay: .18
      });
      sfxNoise(.04, {
        freq: 1800,
        gain: .016,
        filter: 'bandpass',
        delay: .36
      });
      sfxTone(150, .07, {
        gain: .012,
        type: 'triangle',
        delay: .36
      });
      break;
    case 'gost':
      sfxTone(392, .7, {
        to: 300,
        gain: .04,
        type: 'sine'
      });
      sfxTone(587.33, .6, {
        to: 440,
        gain: .03,
        delay: .12,
        type: 'sine'
      });
      break;
    case 'shopBell':
      sfxBell(1318.5, 0, .05);
      sfxBell(1760, .09, .035);
      break;
    case 'hello':
      materialSound('click', .46);
      break;
    case 'toast':
      sfxBell(987.77, 0, .022);
      break;
    case 'sweep':
      sfxNoise(.4, {
        freq: 800,
        gain: .035,
        filter: 'bandpass'
      });
      break;
    case 'press':
      materialSound('click');
      break;
    case 'warnSoft':
      sfxTone(392, .14, {
        gain: .045,
        type: 'triangle'
      });
      sfxTone(392, .14, {
        delay: .19,
        gain: .04,
        type: 'triangle'
      });
      break;
    case 'warnHard':
      sfxTone(196, .32, {
        gain: .045
      });
      sfxTone(147, .38, {
        delay: .14,
        gain: .04
      });
      break;
    case 'ambient':
      sfxMoodTick(arguments[1]);
      break;
  }
}
function sfxMoodTick(kind) {
  if (!sfxOn || !SFX || d.open || !bkEl().hidden || document.hidden) return;
  if (kind === 'tower') {
    for (var i = 0; i < 3; i++) materialSound('click', .52, i);
  }
  if (kind === 'bureau' && Math.random() < .25) materialSound('pencil', .65);
  if (kind === 'post' && Math.random() < .08) materialSound('pigeon', 1.2);
  if (kind === 'fox' && Math.random() < .20) materialSound('paper', 1.25);
  if (kind === 'archive' && Math.random() < .25) materialSound('paper', 1.25);
  if (kind === 'candy' && Math.random() < .20) sfxBell(1046.5, 0, .022);
}
function stopMusic() {
  var fade = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
  if (musicTimer) clearInterval(musicTimer);
  musicTimer = 0;
  if (musicBus) {
    var bus = musicBus,
      t = SFX.currentTime;
    musicBus = null;
    bus.gain.setTargetAtTime(0, t, fade ? fade / 3 : .015);
    setTimeout(function () {
      return bus.disconnect();
    }, fade ? Math.ceil(fade * 1000) + 120 : 120);
  }
}
// Метроном лисы: ровный тихий щелчок с лёгким акцентом.
function metronomeTick() {
  if (!sfxOn || sfxMoodKind !== 'fox') return;
  sfxNoise(.025, {
    freq: 2600,
    gain: .022,
    filter: 'bandpass'
  });
  sfxTone(880, .03, {
    gain: .014,
    type: 'sine'
  });
}
// Треск камина: короткие неправильные щелчки на фоне мягкого гула.
function fireTick() {
  if (!sfxOn || sfxMoodKind !== 'residence') return;
  var n = 1 + Math.floor(Math.random() * 3);
  for (var i = 0; i < n; i++) sfxNoise(.02 + Math.random() * .035, {
    freq: 1200 + Math.random() * 2200,
    gain: .026 + Math.random() * .042,
    filter: 'bandpass',
    delay: Math.random() * .45
  });
}
// Ритм конвейера: ровные щелчки катков и редкий тяжёлый лязг.
function conveyorTick() {
  if (!sfxOn || sfxMoodKind !== 'factory') return;
  conveyorStep = (conveyorStep + 1) % 8;
  sfxNoise(.035, {
    freq: 1800,
    gain: .025,
    filter: 'bandpass'
  });
  if (conveyorStep % 2 === 0) sfxTone(150, .07, {
    gain: .022,
    type: 'triangle'
  });
  if (conveyorStep === 0) {
    sfxNoise(.09, {
      freq: 850,
      gain: .046,
      filter: 'bandpass'
    });
    sfxTone(220, .12, {
      gain: .03,
      type: 'triangle'
    });
  }
}
function stopAmbience() {
  var fade = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : .7;
  if (!ambBus) return;
  var bus = ambBus,
    nodes = ambBus._nodes || [],
    t = SFX ? SFX.currentTime : 0;
  ambBus = null;
  if (SFX) bus.gain.setTargetAtTime(0, t, fade / 3);
  setTimeout(function () {
    var _iterator9 = _createForOfIteratorHelper(nodes),
      _step9;
    try {
      for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
        var n = _step9.value;
        try {
          n.stop();
        } catch (_unused5) {}
      }
    } catch (err) {
      _iterator9.e(err);
    } finally {
      _iterator9.f();
    }
    try {
      bus.disconnect();
    } catch (_unused4) {}
  }, Math.ceil(fade * 1000) + 160);
}
function startAmbience(kind) {
  if (!kind || !sfxOn || !SFX_AMBIENT.includes(kind)) return;
  var spec = AMBIENT_BEDS[kind],
    ctx = sfxCtx();
  if (!spec || !ctx || ambBus) return;
  var bus = ctx.createGain(),
    nodes = [],
    t = ctx.currentTime;
  bus.gain.value = .0001;
  bus.gain.setTargetAtTime(1, t, .25);
  bus.connect(effectsBus);
  var _iterator0 = _createForOfIteratorHelper(spec.drone || []),
    _step0;
  try {
    for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
      var _step0$value = _slicedToArray(_step0.value, 3),
        _freq = _step0$value[0],
        type = _step0$value[1],
        _gain = _step0$value[2];
      var osc = ctx.createOscillator(),
        g = ctx.createGain();
      osc.type = type;
      osc.frequency.value = _freq;
      g.gain.value = _gain;
      osc.connect(g);
      g.connect(bus);
      osc.start(t);
      nodes.push(osc);
    }
  } catch (err) {
    _iterator0.e(err);
  } finally {
    _iterator0.f();
  }
  var _spec$noise = _slicedToArray(spec.noise, 4),
    filterType = _spec$noise[0],
    freq = _spec$noise[1],
    baseGain = _spec$noise[2],
    lfoRate = _spec$noise[3];
  // Верхние частоты сильнее ослаблены при генерации сглаженного шума.
  var gain = baseGain * (filterType === 'highpass' ? 5 : filterType === 'bandpass' ? 3 : 2.4);
  var len = Math.floor(ctx.sampleRate * 4),
    buf = ctx.createBuffer(1, len, ctx.sampleRate);
  var data = buf.getChannelData(0);
  var last = 0;
  for (var i = 0; i < len; i++) {
    last = (last + .02 * (Math.random() * 2 - 1)) / 1.02;
    data[i] = last * 3.5;
  }
  var src = ctx.createBufferSource(),
    filter = ctx.createBiquadFilter(),
    ng = ctx.createGain();
  src.buffer = buf;
  src.loop = true;
  filter.type = filterType;
  filter.frequency.value = freq;
  filter.Q.value = .7;
  ng.gain.value = gain;
  var lfo = ctx.createOscillator(),
    lg = ctx.createGain();
  lfo.frequency.value = lfoRate;
  lg.gain.value = gain * .55;
  lfo.connect(lg);
  lg.connect(ng.gain);
  lfo.start(t);
  src.connect(filter);
  filter.connect(ng);
  ng.connect(bus);
  src.start(t);
  nodes.push(src, lfo);
  bus._nodes = nodes;
  ambBus = bus;
}
function setSfxMood(kind) {
  if (kind === sfxMoodKind) return;
  sfxMoodKind = kind;
  if (musicOn && (musicBus === null || musicBus === void 0 ? void 0 : musicBus.roomName) !== kind) {
    stopMusic(MUSIC_FADE);
    startMusic(MUSIC_FADE);
  }
  clearInterval(sfxTimer);
  sfxTimer = 0;
  clearInterval(conveyorTimer);
  conveyorTimer = 0;
  clearInterval(fireTimer);
  fireTimer = 0;
  clearInterval(foxTimer);
  foxTimer = 0;
  stopAmbience(MUSIC_FADE);
  if (kind && sfxOn && SFX_AMBIENT.includes(kind)) {
    startAmbience(kind);
    sfxTimer = setInterval(function () {
      return sfxMoodTick(sfxMoodKind);
    }, 3000);
    if (kind === 'factory') conveyorTimer = setInterval(conveyorTick, 360);
    if (kind === 'residence') fireTimer = setInterval(fireTick, 700);
    if (kind === 'fox') foxTimer = setInterval(metronomeTick, 1000);
  }
}
function sfxToggle() {
  sfxOn = !sfxOn;
  try {
    localStorage.setItem(SFX_KEY, sfxOn ? '1' : '0');
  } catch (_unused6) {}
  if (effectsBus) effectsBus.gain.setTargetAtTime(Number(sfxOn), SFX.currentTime, .01);
  document.getElementById('sfxBtn').setAttribute('aria-pressed', String(sfxOn));
  var room = sfxMoodKind;
  sfxMoodKind = null;
  setSfxMood(room);
  if (sfxOn) sfxBell(783.99, 0, .045);
  return sfxOn;
}
function startMusic() {
  var fade = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
  if (!musicOn || musicBus) return;
  var ctx = sfxCtx();
  if (!ctx) return;
  var _ref3 = arrangements[sfxMoodKind] || arrangements.bureau,
    _ref4 = _slicedToArray(_ref3, 4),
    first = _ref4[0],
    bpm = _ref4[1],
    shift = _ref4[2],
    volume = _ref4[3];
  var bus = musicBus = ctx.createGain();
  bus.roomName = sfxMoodKind;
  bus.gain.value = .0001;
  bus.gain.setTargetAtTime(volume * .68, ctx.currentTime, Math.max(.12, fade / 3));
  bus.connect(ctx.destination);
  var beat = 60 / bpm;
  var bar = first,
    time = ctx.currentTime + .07;
  function play(note, offset, level) {
    if (!note) return;
    var src = ctx.createBufferSource(),
      gain = ctx.createGain();
    src.buffer = feltNote(ctx, note + shift);
    gain.gain.value = level;
    src.connect(gain);
    gain.connect(bus);
    src.start(time + offset * beat);
  }
  function schedule() {
    if (bus !== musicBus || time > ctx.currentTime + .35) return;
    time = Math.max(time, ctx.currentTime + .025);
    var _score$bar = _toArray(score[bar]),
      bass = _score$bar[0],
      low = _score$bar[1],
      high = _score$bar[2],
      melody = _arrayLikeToArray(_score$bar).slice(3);
    play(bass, 0, .034);
    if (bar !== 15) {
      play(low, 1.01, .017);
      play(high, bar % 2 ? 1.06 : 2.02, .015);
    }
    melody.forEach(function (note, i) {
      return play(note, i * .5 + (i % 2 ? .025 : 0), i === 0 ? .043 : .035);
    });
    time += 3 * beat;
    bar = (bar + 1) % score.length;
  }
  schedule();
  musicTimer = setInterval(schedule, 150);
}
function musicToggle() {
  musicOn = !musicOn;
  try {
    localStorage.setItem('buro.music', musicOn ? '1' : '0');
  } catch (_unused7) {}
  document.getElementById('musicBtn').setAttribute('aria-pressed', String(musicOn));
  if (musicOn) startMusic(MUSIC_FADE);else stopMusic(MUSIC_FADE);
}
function sfxInit() {
  document.getElementById('musicBtn').setAttribute('aria-pressed', String(musicOn));
  document.getElementById('sfxBtn').setAttribute('aria-pressed', String(sfxOn));
  function unlock(event) {
    if (bootScreen.open || window.YandexBridge.isPaused() || !event.isTrusted || navigator.userActivation && !navigator.userActivation.isActive) return;
    var first = !SFX;
    if (first) {
      var C = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!C) return;
      try {
        SFX = new C();
        effectsBus = SFX.createGain();
        effectsBus.gain.value = Number(sfxOn);
        effectsBus.connect(SFX.destination);
      } catch (_unused8) {
        SFX = null;
        return;
      }
    }
    if (SFX.state === 'suspended' || SFX.state === 'interrupted') SFX.resume().catch(function () {});
    if (first) {
      startMusic();
      startAmbience(sfxMoodKind);
    }
  }
  for (var _i8 = 0, _arr2 = ['click', 'keydown']; _i8 < _arr2.length; _i8++) {
    var type = _arr2[_i8];
    document.addEventListener(type, unlock, true);
  }
}
var s = {
  at: 0,
  seen: [0],
  notes: {},
  mode: 0
};
var KEY = 'buro.story.3';
try {
  s = Object.assign(s, JSON.parse(localStorage.getItem(KEY) || 'null') || {});
} catch (e) {}
function save() {
  try {
    var _window$YandexCloud;
    localStorage.setItem(KEY, JSON.stringify(s));
    (_window$YandexCloud = window.YandexCloud) === null || _window$YandexCloud === void 0 || _window$YandexCloud.changed();
  } catch (e) {}
  try {
    syncSceneActions();
    renderBag();
  } catch (e) {}
}

/* ── условия ───────────────────────────────────────────── */
function ok(req) {
  if (!req) return true;
  return req.split(' ').every(function (w) {
    return w.split('|').some(function (j) {
      return j[0] === '!' ? !s[j.slice(1)] : !!s[j];
    });
  });
}
function gate(i) {
  if (i === 0) return true;
  if (!s.letter) return false;
  if (i === 9 && !s.permit) return false;
  if (i === 5 && !s.invite && !s.invite2) return false;
  return true;
}
var TASKS = [['end', 'Дело закрыто · протокол в блокноте'], ['early', 'Ответ получен · откройте блокнот'], ['!letter', 'Подойдите к начальнику за столом'], ['!idea !post', 'Выслушайте версии Кубика в бюро'], ['!parcel !post', 'Попросите у начальника коробку и сладости'], ['!post', 'Сверьте квитанцию на почте'], ['!bird', 'Расспросите голубя на почте'], ['!permit', 'Доложите начальнику о квитанции'], ['!hand', 'Сверьте подпись в архиве Толкового бюро'], ['!invite !invite2 !meet', 'Загляните в кондитерскую и заговорите с путешественником'], ['!invite !invite2 !sweet', 'Угостите путешественника конфетой в кондитерской'], ['!invite !invite2 !order', 'Изучите книгу заказов в кондитерской'], ['!invite !invite2 snowgirl', 'Заберите ответ у кондитера'], ['!invite !invite2 old', 'Заберите ответ у Старого года на площади'], ['!invite !invite2', 'Расспросите Старого года на площади или покажите подпись Снегурочке в резиденции'], ['!talk', 'Поговорите с гостем в часовой башне'], ['!refusal', 'Запросите отказы на фабрике'], ['!proof !card !order !deal', 'Изучите книгу заказов в кондитерской, конверт в резиденции или запись Лиса'], ['!proof', 'Сопоставьте записи в блокноте'], ['!report', 'Заполните протокол в блокноте'], ['!truth', 'Спросите гостя, чего он ждал']];
var clues = [['У кого сейчас письмо?', 'В бюро.'], ['Кто всегда рядом и уже строит версии?', 'В бюро.'], ['Во что можно положить подарок?', 'В бюро.'], ['Где могли записать имя отправителя?', 'На почте.'], ['Кто доставил письмо?', 'На почте.'], ['Кто может дать доступ к старым документам?', 'В бюро.'], ['С чем можно сравнить почерк отправителя?', 'В архиве.'], ['Кто из приезжих мог заметить объявление?', 'В кондитерской.'], ['Чем можно поделиться с новым знакомым?', 'В кондитерской.'], ['Где записывают пожелания покупателей?', 'В кондитерской.'], ['У кого гость мог оставить ответ?', 'В кондитерской.'], ['Кто обещал передать просьбу о встрече?', 'На площади.'], ['Кто может узнать почерк и устроить встречу?', 'На площади или в резиденции.'], ['Кто лучше всех знает причину отказа?', 'В часовой башне.'], ['Где решают, кому положен подарок?', 'На фабрике.'], ['Где ещё мог остаться номер заявки?', 'В кондитерской, резиденции или лавке Лиса.'], ['Какой номер повторяется в записях?', 'В блокноте.'], ['Где детектив фиксирует свои выводы?', 'В блокноте.'], ['Что осталось непонятным после сверки?', 'В часовой башне.'], ['Кто установит звезду в полночь?', 'В часовой башне.']];
function headerTask() {
  if (!s.mode || s.end || s.early) return task();
  return s.mode === 1 ? 'Рекомендация Кубика · ' + task() : 'Свободное расследование';
}
var unlocked = new Set();
try {
  var _iterator1 = _createForOfIteratorHelper(JSON.parse(localStorage.getItem('buro.endings') || '[]')),
    _step1;
  try {
    var _loop = function _loop() {
      var id = _step1.value;
      if (DATA.ends.some(function (e) {
        return e.key === id;
      })) unlocked.add(id);
    };
    for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
      _loop();
    }
  } catch (err) {
    _iterator1.e(err);
  } finally {
    _iterator1.f();
  }
} catch (_unused9) {}
function rememberEnding() {
  if (!s.end) return;
  unlocked.add(s.end);
  try {
    var _window$YandexCloud2;
    localStorage.setItem('buro.endings', JSON.stringify(_toConsumableArray(unlocked)));
    (_window$YandexCloud2 = window.YandexCloud) === null || _window$YandexCloud2 === void 0 || _window$YandexCloud2.changed();
  } catch (_unused0) {}
}
rememberEnding();
function progressText() {
  return 'Открыто концовок: ' + unlocked.size + ' из ' + DATA.ends.length + " \xB7 \u041F\u043E\u0434\u0441\u043A\u0430\u0437\u043E\u043A \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u043E:\xA0" + (s.hints || 0);
}
function task() {
  if (!s.mode) return 'Выберите режим';
  var _iterator10 = _createForOfIteratorHelper(TASKS),
    _step10;
  try {
    for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
      var _step10$value = _slicedToArray(_step10.value, 2),
        req = _step10$value[0],
        text = _step10$value[1];
      if (req === 'end' && s.end) return text;
      if (req === 'early' && s.early) return text;
      if (req[0] === '!' && ok(req)) return text;
    }
  } catch (err) {
    _iterator10.e(err);
  } finally {
    _iterator10.f();
  }
  return 'Выберите решение в башне или поищите другие возможности в городе';
}

/* ── окна ──────────────────────────────────────────────── */
function el(tag, text, cls) {
  var n = document.createElement(tag);
  if (text != null) n.textContent = text;
  if (cls) n.className = cls;
  return n;
}
function show(title, msg) {
  var options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
  var seal = arguments.length > 3 ? arguments[3] : undefined;
  var taskText = arguments.length > 4 ? arguments[4] : undefined;
  var who = arguments.length > 5 ? arguments[5] : undefined;
  var nodes = typeof msg === 'string' ? String(msg).split('\n\n').map(function (t) {
    return el('p', t);
  }) : msg;
  render(title, nodes, options, seal, taskText, who);
}
var portraitBounds = new Map();
function fitDialoguePortrait(img, src) {
  var w = img.naturalWidth,
    h = img.naturalHeight;
  var canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  var ctx = canvas.getContext('2d');
  var bounds = portraitBounds.get(src);
  if (!bounds) {
    ctx.drawImage(img, 0, 0);
    var data = ctx.getImageData(0, 0, w, h).data;
    var _bg = _toConsumableArray(data.slice(0, 3));
    var _left = w,
      _right = -1,
      _top = h,
      _bottom = -1;
    // Ignore the parchment and small WebP colour variations around the ink.
    for (var _y5 = 0, i = 0; _y5 < h; _y5++) for (var _x5 = 0; _x5 < w; _x5++, i += 4) {
      if (data[i + 3] < 32 || Math.max(Math.abs(data[i] - _bg[0]), Math.abs(data[i + 1] - _bg[1]), Math.abs(data[i + 2] - _bg[2])) < 56) continue;
      _left = Math.min(_left, _x5);
      _right = Math.max(_right, _x5);
      _top = Math.min(_top, _y5);
      _bottom = Math.max(_bottom, _y5);
    }
    if (_right < _left) return;
    bounds = {
      left: _left,
      right: _right,
      top: _top,
      bottom: _bottom,
      bg: _bg
    };
    portraitBounds.set(src, bounds);
  }
  var _bounds = bounds,
    left = _bounds.left,
    right = _bounds.right,
    top = _bounds.top,
    bottom = _bounds.bottom,
    bg = _bounds.bg;
  var side = Math.ceil(Math.max(right - left + 1, bottom - top + 1) / .93);
  canvas.width = canvas.height = side;
  ctx.fillStyle = 'rgb(' + bg.join(',') + ')';
  ctx.fillRect(0, 0, side, side);
  ctx.drawImage(img, Math.round((side - left - right - 1) / 2), Math.round((side - top - bottom - 1) / 2));
  canvas.setAttribute('aria-hidden', 'true');
  img.replaceWith(canvas);
}
function portraitFor(who, text) {
  var key = (DATA.whoPortrait || {})[who];
  if (!key) return null;
  var slug = key;
  var bundle = DATA.emotions && DATA.emotions[slug];
  if (slug === 'p02_cube') {
    if (bundle && bundle['e02_joy']) return bundle['e02_joy'];
    return DATA.portraits ? DATA.portraits[key] : null;
  }
  if (bundle) {
    // Учитываем только слова говорящего. Вопрос сам по себе не означает удивления.
    var t = String(text || '').toLowerCase();
    var emotion = 'e01_neutral';
    if (/(?:^|[^а-яё])(?:простите|неловк|стыд|извин|вот ведь что я натворил|виноват)/.test(t)) emotion = 'e06_awkward';else if (/(?:^|[^а-яё])(?:ура(?![а-яё])|рад(?:а|ы)?(?![а-яё])|счастлив|здорово|прекрасно|люблю|спасибо|славно|удачно зашли|позову весь хор)/.test(t)) emotion = 'e02_joy';else if (/(?:^|[^а-яё])(?:груст|жаль|одинок|скучаю|потерял(?:а)?(?![а-яё])|про меня забыл|праздникам подарков не положено)/.test(t)) emotion = 'e07_sad';else if (/(?:^|[^а-яё])(?:нельзя|не соглас|неправильно|недовол|не скажу|сам решил отказаться)/.test(t)) emotion = 'e05_displeasure';else if (/(?:^|[^а-яё])(?:неужели|как так|ого(?![а-яё])|а я-то)|[!?]{2,}/.test(t)) emotion = 'e03_surprise';else if (bundle.e08_sly && /предложил ему|условия сделки/.test(t)) emotion = 'e08_sly';else if (bundle.e08_pedantic && /росчерк|в графе/.test(t)) emotion = 'e08_pedantic';else if (bundle.e08_taste && /конфеты с меня/.test(t)) emotion = 'e08_taste';else if (/(?:^|[^а-яё])(?:думаю|думаете|пожалуй|сверить|проверить|выходит|если|почему|попробуем|отказали только одному)/.test(t)) emotion = 'e04_think';else if (t.includes('!')) emotion = 'e03_surprise';
    if (bundle[emotion]) return bundle[emotion];
  }
  return DATA.portraits ? DATA.portraits[key] : null;
}
var lastTap,
  guardUntil = 0;
document.addEventListener('click', function (e) {
  if (!e.detail) return;
  if (d.open && d.contains(e.target) && performance.now() < guardUntil) {
    e.preventDefault();
    e.stopImmediatePropagation();
    return;
  }
  lastTap = {
    x: e.clientX,
    y: e.clientY,
    time: performance.now()
  };
}, true);
var notebookObserver;
function render(title, nodes) {
  var options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
  var seal = arguments.length > 3 ? arguments[3] : undefined;
  var taskText = arguments.length > 4 ? arguments[4] : undefined;
  var who = arguments.length > 5 ? arguments[5] : undefined;
  notebookObserver === null || notebookObserver === void 0 || notebookObserver.disconnect();
  notebookObserver = null;
  held = {};
  path = [];
  after = null;
  c.classList.remove('walking');
  d.onkeydown = null;
  d.replaceChildren();
  var close = el('button', '×', 'dlg-close');
  close.type = 'button';
  close.setAttribute('aria-label', 'Закрыть');
  close.onclick = function () {
    sfxPlay(d.classList.contains('notebook') ? 'closeBook' : 'press');
    d.close();
  };
  var panel = el('div', null, 'dlg-panel');
  var content = el('div', null, 'dlg-content');
  panel.append(close);
  d.setAttribute('aria-label', title);
  if (seal) panel.append(el('div', seal, 'note'));
  var src = portraitFor(title === 'Кубик из коробки' ? 'Кубик' : who || title, nodes.filter(function (n) {
    var _n$classList;
    return !((_n$classList = n.classList) !== null && _n$classList !== void 0 && _n$classList.contains('note'));
  }).map(function (n) {
    return n.textContent || '';
  }).join(' '));
  var talk = src && !title.startsWith('Ответ ');
  if (title === 'Блокнот · 31/12') sfxPlay('folder');else if (/^Карта ·/.test(title)) sfxPlay('pageTurn');
  d.className = talk ? 'talk' : /^Карта ·/.test(title) ? 'places' : 'paper';
  var mapPhoto = title.startsWith('Карта ·');
  if (talk || mapPhoto) {
    d.classList.add('illustrated');
    var frame = el('div', null, 'dlg-portrait');
    var img = document.createElement('img');
    img.alt = '';
    frame.append(img);
    if (talk) img.onload = function () {
      return fitDialoguePortrait(img, src);
    };
    img.src = mapPhoto ? ART[1] : src;
    panel.append(frame);
  }
  panel.append(el('h3', title, 'dlg-title'));
  d.append(panel);
  panel.append(content);
  var _iterator11 = _createForOfIteratorHelper(nodes),
    _step11;
  try {
    for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
      var n = _step11.value;
      content.append(n);
    }
  } catch (err) {
    _iterator11.e(err);
  } finally {
    _iterator11.f();
  }
  if (recentNote) {
    var notice = el('p', '✓ Записано в блокнот: ' + recentNote, 'note-receipt');
    notice.setAttribute('role', 'status');
    content.append(notice);
    recentNote = '';
  }
  if (taskText) {
    var t = el('div', null, 'dlg-task');
    t.append(el('span', s.mode === 1 ? 'Рекомендация Кубика' : 'Задача', 'dlg-task-label'));
    t.append(el('span', taskText, 'dlg-task-text'));
    panel.append(t);
  }
  var box = el('div', null, 'btns');
  var branch = options.some(function (o) {
    return o[3] === 'branch';
  });
  if (branch) box.classList.add('branch-actions');
  if (options.length >= 3) box.classList.add('many');
  var _iterator12 = _createForOfIteratorHelper(options),
    _step12;
  try {
    var _loop2 = function _loop2() {
      var o = _step12.value;
      var b = el('button', o[0]);
      if (o[2]) b.classList.add('primary');
      if (o[3] === 'commit' || o[3] === 'branch') b.classList.add(o[3]);
      if (o[3] === 'restart') {
        box.classList.add('notebook-actions');
        b.classList.add('restart');
      }
      b.type = 'button';
      b.disabled = !o[1];
      b.onclick = function () {
        sfxPlay(o[3] === "commit" ? "warnHard" : "accept");
        d.close();
        o[1]();
      };
      box.append(b);
    };
    for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
      _loop2();
    }
  } catch (err) {
    _iterator12.e(err);
  } finally {
    _iterator12.f();
  }
  if (options.length) panel.append(box);
  if (!d.open) {
    window.buroDialog(d);
    d.showModal();
  }
  guardUntil = performance.now() + (branch ? 500 : 320);
  d.scrollTop = 0;
  if (lastTap && performance.now() - lastTap.time < 450) {
    var yes = box.querySelector('.commit');
    if (yes) {
      var r = yes.getBoundingClientRect();
      if (lastTap.y > r.top - 80 && lastTap.y < r.bottom + 80) {
        box.classList.add('safe-choice');
        box.append(yes);
        var top = yes.getBoundingClientRect().top;
        if (top < lastTap.y + 80 && yes.getBoundingClientRect().bottom > lastTap.y - 80) yes.style.marginTop = Math.ceil(2 * (lastTap.y + 84 - top)) + 'px';
      }
    }
  }
  d.focus({
    preventScroll: true
  });
}
function toast(text) {
  sfxPlay("toast");
  var t = el('div', text, 'toast');
  t.setAttribute('role', 'status');
  t.setAttribute('aria-live', 'polite');
  document.body.append(t);
  setTimeout(function () {
    return t.classList.add('go');
  }, 30);
  setTimeout(function () {
    t.classList.add('out');
    setTimeout(function () {
      return t.remove();
    }, 300);
  }, 1500);
}
var recentNote = '';
function record(title, text) {
  s.notes[title] = text;
  sfxPlay("record");
  recentNote = title.replace(/^\[\d+\]\s*/, '');
  save();
}
function note(t, m) {
  s.notes[t] = m;
  save();
  show(t, m);
}

/* ── сцены ─────────────────────────────────────────────── */
function ready(sc) {
  return room === sc.room && !s[sc.id] && ok(sc.req);
}
function branchChoice(kind, run) {
  if (kind === 'post') {
    show('Как поступить на почте?', 'Можно сверить квитанцию и продолжить расследование или пока отложить сверку. После сверки отправить посылку по этому делу уже не получится.', [['Вернуться на почту', function () {}], ['Сверить квитанцию', run, false, 'branch']]);
  } else if (kind === 'early') {
    show('Отправить подарок сейчас?', 'Отправка коробки завершит дело. Если хотите продолжить расследование, оставьте коробку у себя.', [['Оставить коробку у себя', function () {}], ['Отправить и завершить дело', run, false, 'branch']]);
  } else if (kind === 'invite') {
    var here = room === 8;
    show('Когда забрать ответ?', s.meet ? 'После получения ответа поговорить с Путешественником в кондитерской уже не получится.' : 'После получения ответа одна из встреч в кондитерской станет недоступна.', [[here ? 'Остаться в кондитерской' : 'Зайти в кондитерскую', function () {
      if (!here) enter(8);
    }], ['Забрать ответ сейчас', run, false, 'branch']]);
  } else if (kind === 'out') {
    show('Распаковать Кубика?', 'Кубик может подсказывать и из коробки. Если выпустить его сейчас, обратно он уже не полезет.', [['Оставить в коробке', function () {}], ['Распаковать Кубика', run, false, 'branch']]);
  }
}
var interviews = {
  bird: [['Кто передал вам конверт?', 'Помню как сейчас. У меня оба крыла в штемпельной краске.'], ['А кто ждал его за дверью?', 'Старый год. За дверью я ничего не штампую, зато из окошка всё видно.']],
  meet: [['Что вы там рисуете?', 'А вы бы что нарисовали, если бы вам пообещали подарок?'], ['Вы давно здесь стоите?', 'А сколько раз нужно прочитать объявление, чтобы ему поверить?']],
  fox: [['Кто кому позвонил первым?', 'Входящий звонок. Даже за разговор платить не пришлось.'], ['Дадите взглянуть на журнал?', 'За просмотр денег не беру. За копию – совсем другое дело.']],
  truth: [['Почему вы всё-таки подали заявку?', 'А вы бы прошли мимо, если бы вам впервые пообещали подарок?'], ['Чего вы ждали у витрины?', 'Что меня окликнут. Скажут: «Вот вы где. А мы вас ищем».']]
};
var explanations = {
  permit: 'Дежурство длится год. В полночь дежурный ставит звезду, и начинается январь.',
  refusal: 'Заявитель – тот, кто попросил подарок и заполнил бланк.',
  card: 'Поручиться – значит поставить свою подпись и подтвердить, что человеку положен подарок.'
};
function act(sc, force, exchange) {
  if (!ready(sc) && !force) return inspect();
  if (!force) {
    if (sc.id === 'post') return branchChoice('post', function () {
      return act(sc, true);
    });
    if (sc.id === 'early') return branchChoice('early', function () {
      return act(sc, true);
    });
    if ((sc.id === 'invite' || sc.id === 'invite2') && !s.sweet) return branchChoice('invite', function () {
      return act(sc, true);
    });
    if (sc.id === 'out') return branchChoice('out', function () {
      return act(sc, true);
    });
  }
  if (['post', 'hand', 'refusal', 'talk'].includes(sc.id) && !puzzles.completed(sc.id)) return puzzles.open(sc.id, function () {
    return act(sc, true, exchange);
  });
  if (room === 9 && !exchange) sfxPlay('pageTurn');
  if (interviews[sc.id] && !exchange) {
    return show(sc.who, 'Что спросить?', interviews[sc.id].map(function (pair) {
      return [pair[0], function () {
        return act(sc, false, pair);
      }];
    }));
  }
  s[sc.id] = true;
  var line = sc.line,
    extra = sc.extra;
  if (sc.id === 'parcel' && s.sweet) line = 'Одну карамель вы уже подарили? Тогда берите коробку из моих запасов.';
  if (sc.id === 'caseBag' && s.talk) extra = 'Можно оставить коробку у вас? Боюсь, от меня он её не примет.';
  if (sc.id === 'old' && s.invite2) {
    line = 'Так он сам вас пригласил? Ну и славно. Я обещал ему никому не говорить, где он живёт.';
    extra = '';
  }
  if (sc.id === 'snowgirl' && s.invite) {
    line = s.talk ? 'Путешественник оставил для вас рисунок у Кондитера.' : 'Кондитер просил передать, что у него для вас есть рисунок.';
    extra = '';
  }
  if (sc.id === 'refusal') {
    if (s.talk) {
      extra += ' ' + felixConfirmation;
      s.felixConfirmed = true;
    } else extra = 'Вот ваша выписка без имени. Чтобы сверить данные с квитанцией, мне нужно разрешение заявителя.';
    extra += ' К выписке я приложил копию оборота отказа. Там виден штамп фабрики.';
  }
  if (sc.id === 'fox' && s.plan) line = 'Да, календари снеговикам продал я. ' + line;
  if (sc.id === 'support' && s.party) line += ' Сейчас позову весь хор!';
  if (sc.id === 'deal' && s.party) extra = 'Вот запись: «Заявка № 314. Покупатель отказался от заказа». Спасибо за приглашение!';
  if (sc.id === 'talk') {
    if (s.meet) line = 'Мы с вами уже виделись у витрины. ' + line;
    extra += '\n\nИ ещё… Заявка № 314 моя. Можете посмотреть документы на фабрике. Я разрешаю. Мне никто не угрожал.';
    if (s.plan) extra += ' Со снеговиками я даже не знаком.';
  }
  if (sc.id === 'truth') {
    if (DATA.openings[s.source]) line = DATA.openings[s.source] + '\n\n' + line;
    if (s.sweet) extra += ' А потом вы угостили меня карамелью. Я чуть не передумал.';
  }
  if (sc.id === 'party') {
    if (s.deal) line += ' Лису я тоже отнёс приглашение.';
    if (s.support) line += ' Слышите? Хор снеговиков уже распевается.';
  }
  var gloss = explanations[sc.id] ? 'Кубик: «' + explanations[sc.id] + '»' : '';
  var question = exchange ? 'Детектив: «' + exchange[0] + '»' : '';
  if (exchange) line = exchange[1] + '\n\n' + line;
  if (sc.id === 'box' && s.sweet || sc.id === 'sweet' && s.box && !s.out) extra += '\n\nИз коробки доносится шёпот Кубика: «Я придумал продолжение его песенки! Когда будете вручать коробку, спойте первую строчку. Это мой сигнал».';
  if (sc.id === 'gift' && !s.caseBag) line = 'Конфеты я уже выбрал, чек спрятал. А вот коробка нужна особенная. У Старого года, помнится, была такая.';
  if (sc.id === 'gift' && s.caseBag) line = 'Конфеты я выбрал, чек спрятал. Давайте вашу коробку. Вот так, и бантик сверху!';
  var assembled = sc.id === 'caseBag' && s.gift || sc.id === 'gift' && s.caseBag;
  if (assembled) extra += sc.id === 'caseBag' ? ' Конфеты уже у вас? Тогда складываем их сюда, перевязываем лентой… Готово! Подарок собран!' : 'Сладкий подарок собран!';
  record('[' + sc.n + '] ' + (sc.id === 'gift' && !s.caseBag ? 'Выбрать конфеты' : sc.title), [question, line, extra, gloss].filter(Boolean).join('\n'));
  if (sc.id === 'deal') record('Обещание Лису', s.party ? 'Лис приглашён на площадь.' : 'Пригласить Лиса, если устроим общий праздник.');
  if (sc.id === 'invite2' || sc.id === 'invite') enter(room, undefined, true);
  taskEl.textContent = headerTask();
  var options = [];
  if (sc.id === 'refusal' && !s.box && !s.out) options.push(['Заказ «Упаковать упаковщика»', function () {
    return show('Кубик', 'Подождите. А почему вы оба на меня смотрите?', [['Спросить Кубика', function () {
      return act(DATA.scenes.find(function (it) {
        return it.id === 'box';
      }));
    }], ['Не упаковывать Кубика', function () {}]]);
  }]);
  if (sc.id === 'letter') options.push(['Версии Кубика', function () {
    return act(DATA.scenes.find(function (x) {
      return x.id === 'idea';
    }));
  }]);
  if (sc.id === 'truth') options.unshift(['Предложить решение', finalMenu]);
  if (sc.id === 'early') {
    line = 'Голубь принёс квитанцию Хронометра и ответную открытку Нового года. Вот что он написал.\n\n«' + line + '»';
    options = [['Прочитать протокол', function () {
      return finish(10);
    }]];
  } else {
    if (extra) line += '\n\n' + extra;
    options.push([sc.room === 1 && sc.who === 'Старый год' ? 'Понятно' : 'Вернуться в комнату', function () {}]);
  }
  var nodes = String(line).split('\n\n').map(function (t) {
    return el('p', t);
  });
  if (question) nodes.unshift(el('p', question, 'note'));
  if (gloss) nodes.push(el('p', gloss, 'note'));
  var speaker = sc.id === 'invite' ? 'Старый год' : sc.who;
  if (dialogueDone(speaker)) nodes.push(dialogueNote(speaker));
  render(sc.who, nodes, options, null, null, sc.who);
}

/* ── сверка и протокол ─────────────────────────────────── */
function compare() {
  if (!ok('talk refusal')) return book();
  var found = ['card', 'order', 'deal'].filter(function (k) {
    return s[k];
  });
  if (!found.length) return book();
  if (found.length === 1) return applyCompare(found[0]);
  show('Какая ещё запись относится к заявке № 314?', 'Номер 314 встречается в нескольких документах. С какой записи начнём?', found.map(function (k) {
    return [DATA.sourceNames[k], function () {
      return applyCompare(k);
    }];
  }));
}
function applyCompare(k) {
  if (s.proof) return showProtocol();
  s.source = k;
  s.proof = true;
  var t = 'В отказах фабрики и в документе «' + DATA.sourceNames[k] + '» один и тот же номер заявки – 314. На копии оборота отказа виден штамп: «Праздник может быть поводом, но не получателем».';
  record('Вывод по делу 314', t);
  show('Что общего в записях?', t, [['Заполнить протокол', protocolDraft], ['Карта', mapView]]);
}
function caseQuestions() {
  var source = s.source || 'card';
  var facts = {
    card: ['Почему Дед Мороз не успел поручиться за заявителя?', ['Он принял конверт за поздравление.', 'Письмо пришло после закрытия списка.', 'На конверте не было номера заявки.'], 0],
    order: ['Что предложил покупателю кондитер?', ['Получить бесплатный набор.', 'Купить конфеты со скидкой.', 'Подать заявку заново.'], 1],
    deal: ['Почему Новый год не купил подарок у Лиса?', ['Лис не успевал собрать заказ.', 'Цена оказалась слишком высокой.', 'Он заранее знал бы, что внутри.'], 2]
  };
  return [['Кто принял решение отказаться от дежурства?', ['Старый год решил за него.', 'Новый год решил сам.', 'Начальник бюро отменил встречу.'], 1, 'Новый год признался, что сам написал письмо. Голубь видел, как он лично сдал конверт.'], ['Почему Новому году отказали в подарке?', ['По правилам праздник не мог получить подарок.', 'На фабрике закончились наборы.', 'Заявку подали слишком поздно.'], 0, 'На копии оборота отказа виден штамп «Праздник может быть поводом, но не получателем».'], [s.source ? facts[source][0] : 'Что удалось узнать из улик?', facts[source][1], facts[source][2], 'По заявке № 314 выяснилось, что ' + DATA.row3[source] + '.']];
}
function protocolDraft(index) {
  var _s$draft;
  if (!s.proof) return book();
  if (index == null && !s.answers && !((_s$draft = s.draft) !== null && _s$draft !== void 0 && _s$draft.length)) {
    return show('Финал расследования', 'Вы раскрыли дело и готовы составить протокол?\n\nВпереди три вопроса по делу и окончательное решение в башне. До выбора решения вы сможете вернуться к расследованию и исправить ответы.', [['Продолжить расследование', function () {}], ['Составить протокол', function () {
      return protocolDraft(0);
    }, 1]]);
  }
  if (!s.draft) s.draft = _toConsumableArray(s.answers || []);
  var questions = caseQuestions();
  var i = typeof index === 'number' ? index : questions.findIndex(function (q, j) {
    return s.draft[j] == null;
  });
  if (i < 0 || i === 3) return reviewProtocol();
  var _questions$i = _slicedToArray(questions[i], 2),
    question = _questions$i[0],
    choices = _questions$i[1];
  var options = choices.map(function (text, j) {
    return [text, function () {
      s.draft[i] = j;
      save();
      protocolDraft(i + 1);
    }, s.draft[i] === j];
  });
  if (i) options.push(['Назад', function () {
    return protocolDraft(i - 1);
  }]);
  options.push(['Свериться с блокнотом', book]);
  show('Протокол · ' + (i + 1) + ' из 4', question, options);
}
function protocolRows() {
  var checked = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
  var answers = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : s.answers;
  var rows = caseQuestions().map(function (_ref5, i) {
    var _ref6 = _slicedToArray(_ref5, 4),
      question = _ref6[0],
      choices = _ref6[1],
      key = _ref6[2],
      clue = _ref6[3];
    var answer = answers === null || answers === void 0 ? void 0 : answers[i];
    var text = choices[answer] || 'Нет ответа';
    var verdict = checked && answer != null ? answer === key : null;
    if (verdict !== null) {
      text = (verdict ? 'Верно.' : 'Ошибка.') + '\nВаш ответ: ' + text + '\nРазбор: ' + clue + (verdict ? '' : '\nПравильный ответ: ' + choices[key]);
    }
    return [String(i + 1), question, text, verdict];
  });
  rows.push(['4', 'Что вы предлагаете сделать?', s.end ? s.end === 10 ? 'Отправить подарок сразу.' : endingByKey(s.end).button : 'Выберите решение после разговора с Новым годом.']);
  return rows;
}
function protocolVerdict() {
  var questions = caseQuestions();
  if (!s.proof || !s.source || !s.hand || !s.bird || questions.some(function (q, i) {
    var _s$answers;
    return ((_s$answers = s.answers) === null || _s$answers === void 0 ? void 0 : _s$answers[i]) == null;
  })) return 'Недостаточно доказательств';
  var score = questions.filter(function (q, i) {
    return s.answers[i] === q[2];
  }).length;
  return (score === 3 ? 'Дело закрыто.' : score === 2 ? 'Одна ошибка. Она отмечена в протоколе.' : 'Проверьте выводы по уликам в блокноте.') + ' Верных ответов: ' + score + ' из 3.';
}
function reviewProtocol() {
  show('Проверьте свои ответы', protocolRows(false, s.draft).slice(0, 3).map(function (r) {
    return r[0] + '. ' + r[1] + ' ' + r[2];
  }).join('\n\n') + '\n\nБюро проверит три ответа в конце игры. Решение можно выбрать в башне.', [['Передать в бюро', function () {
    s.answers = s.draft;
    delete s.draft;
    s.report = true;
    record('Протокол', protocolRows().slice(0, 3).map(function (r) {
      return r[0] + '. ' + r[1] + ' ' + r[2];
    }).join('\n'));
    showProtocol();
  }, 1], ['Исправить ответы', function () {
    return protocolDraft(0);
  }], ['Блокнот', book]]);
}
function showProtocol() {
  if (!s.proof) return book();
  if (!s.report || !s.answers) return protocolDraft();
  var next = s.truth ? '' : '\n\nОсталось узнать, чего хотел сам Новый год. Вернитесь в башню и поговорите с ним.';
  show('Протокол · Толковое бюро', protocolRows().map(function (r) {
    return r[0] + '. ' + r[1] + ' ' + r[2];
  }).join('\n\n') + next, [[s.truth ? 'Предложить решение' : 'Перейти в башню', function () {
    enter(5);
    if (s.truth) finalMenu();
  }], ['Исправить ответы', function () {
    return protocolDraft(0);
  }], ['Карта', mapView]]);
}

/* ── финалы ────────────────────────────────────────────── */
function endingByKey(k) {
  return DATA.ends.find(function (e) {
    return e.key === k;
  });
}
function finish(k) {
  sfxPlay(k === 10 ? "failReturn" : "winBig");
  if (s.end) return protocolScreen();
  var e = endingByKey(k);
  if (!e) return;
  if (k === 10) {
    if (!s.early) return;
  } else if (room !== 5 || !s.truth || !ok(e.req)) return;
  s.end = k;
  rememberEnding();
  save();
  protocolScreen();
}
function protocolScreen() {
  taskEl.textContent = headerTask();
  bookEnding();
}
var decisionGroups = [['Помочь лично', [1, 3, 7, 9]], ['Договориться об условиях', [2, 4, 8]], ['Уважить отказ', [5, 6]]];
function finalMenu() {
  if (!s.early && !s.answers) return protocolDraft();
  var list = DATA.ends.filter(function (e) {
    return e.key === 10 ? s.early : room === 5 && s.truth && ok(e.req);
  });
  if (!list.length) return show('Пока нет решения', 'Для дежурства нужно распоряжение начальника. Для подарка – коробка Старого года и конфеты кондитера. Для изменения правил – старая книга и протокол снеговиков.', [['Карта', mapView]]);
  var options = [];
  var _iterator13 = _createForOfIteratorHelper(decisionGroups),
    _step13;
  try {
    var _loop3 = function _loop3() {
      var _step13$value = _slicedToArray(_step13.value, 2),
        title = _step13$value[0],
        keys = _step13$value[1];
      var choices = list.filter(function (e) {
        return keys.includes(e.key);
      });
      if (!choices.length) return 1; // continue
      function openGroup() {
        show(title, 'Выберите действие. Перед окончательным решением вы сможете вернуться назад.', [].concat(_toConsumableArray(choices.map(function (e) {
          return [e.button, function () {
            return confirmEnding(e, openGroup);
          }];
        })), [['Все варианты решения', finalMenu]]));
      }
      options.push([title, openGroup]);
    };
    for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
      if (_loop3()) continue;
    }
  } catch (err) {
    _iterator13.e(err);
  } finally {
    _iterator13.f();
  }
  var early = list.find(function (e) {
    return e.key === 10;
  });
  if (early) options.push([early.button, function () {
    return confirmEnding(early, finalMenu);
  }]);
  options.push(['Проверить свои ответы', showProtocol], ['Вернуться в город', mapView]);
  show('Ваше решение по делу', 'До подтверждения можно вернуться в город за уликами. Бюро проверит первые три ответа отдельно.', options);
}
var CONSEQ = {
  1: 'Вручить Новому году коробку и оставить решение за ним?',
  2: 'Предложить Феликсу внести праздники в список получателей?',
  3: 'Позвать Нового года на праздник вместе со всеми?',
  4: 'Предложить Новому году дежурство по инструкции? Он сам установит звезду, без речей и чудес.',
  5: 'Оставить дежурство без замены? Тогда некому будет установить звезду.',
  6: 'Стать заместителем Нового года? Вы установите звезду и будете дежурить целый год.',
  7: 'Спросить, почему он до сих пор хранит фантик?',
  8: 'Принять условия Лиса? Договор будет действовать сто лет.',
  10: 'Закрыть дело на основании ответного письма?',
  9: '«Кубик, готов?» Из коробки доносится шёпот: «Готов! Помните его песенку про карамель? Начинайте, я подхвачу». Вручить подарок?'
};
function confirmEnding(e, back) {
  show('Ваше решение', CONSEQ[e.key] + '\n\nПосле подтверждения прохождение закончится.', [['Вернуться к решениям', back, 1], ['Подтвердить', function () {
    return finish(e.key);
  }, false, 'commit']]);
}

/* ── блокнот и версии ───────────────────────────────── */
function entryList() {
  // Сохраняем порядок добавления и исходные ключи старых сохранений.
  return Object.keys(s.notes).map(function (k) {
    return {
      k: k,
      t: k.replace(/^\[\d+\]\s*/, '').replace(/^Кубик подсказал \(\d+\):/, 'Кубик подсказал:')
    };
  });
}
function protoList(rows) {
  var box = el('div', null, 'proto');
  var _iterator14 = _createForOfIteratorHelper(rows),
    _step14;
  try {
    for (_iterator14.s(); !(_step14 = _iterator14.n()).done;) {
      var _step14$value = _slicedToArray(_step14.value, 4),
        n = _step14$value[0],
        q = _step14$value[1],
        a = _step14$value[2],
        verdict = _step14$value[3];
      var row = el('div', null, 'proto-row' + (verdict === true ? ' right' : verdict === false ? ' wrong' : a === 'Нет ответа' ? ' empty' : ''));
      row.append(el('b', n, 'proto-n'));
      var t = el('div', null, 'proto-t');
      t.append(el('span', q, 'proto-q'));
      t.append(el('span', a, 'proto-a'));
      row.append(t);
      box.append(row);
    }
  } catch (err) {
    _iterator14.e(err);
  } finally {
    _iterator14.f();
  }
  return box;
}
function notebookPages(spread, position) {
  d.classList.add('notebook');
  var cols = _toConsumableArray(spread.children);
  var tabs = el('div', null, 'nb-tabs');
  d.querySelector('.dlg-title').after(tabs);
  function select(index) {
    spread.dataset.side = index;
    _toConsumableArray(tabs.children).forEach(function (b, i) {
      return b.setAttribute('aria-pressed', String(i === index));
    });
  }
  ['Записи', 'Протокол'].forEach(function (name, i) {
    var b = el('button', name);
    b.onclick = function () {
      select(i);
      sfxPlay('pageTurn');
    };
    tabs.append(b);
  });
  select(0);
  var observer = new ResizeObserver(function (entries) {
    var _iterator15 = _createForOfIteratorHelper(entries),
      _step15;
    try {
      for (_iterator15.s(); !(_step15 = _iterator15.n()).done;) {
        var target = _step15.value.target;
        target.reflow();
      }
    } catch (err) {
      _iterator15.e(err);
    } finally {
      _iterator15.f();
    }
  });
  cols.forEach(function (col, side) {
    var title = col.firstElementChild;
    var rows = _toConsumableArray(col.children).slice(1).flatMap(function (node) {
      return node.matches('.ev') ? _toConsumableArray(node.querySelectorAll('button')) : node.matches('.proto') ? _toConsumableArray(node.children) : [node];
    });
    var body = el('div', null, 'nb-sheet');
    var controls = el('div', null, 'nb-controls');
    var back = el('button', '←'),
      next = el('button', '→'),
      count = el('span');
    back.setAttribute('aria-label', 'Предыдущая страница');
    next.setAttribute('aria-label', 'Следующая страница');
    count.setAttribute('aria-live', 'polite');
    controls.append(back, count, next);
    col.replaceChildren(title, body, controls);
    var pages = [],
      current = 0;
    function display(index) {
      var animate = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
      if (!pages[index]) return;
      var direction = index > current ? 1 : -1;
      current = index;
      position[side] = pages[index][0];
      _callSpread(body.replaceChildren, body, _toConsumableArray(pages[index].map(function (i) {
        return rows[i];
      })));
      body.scrollTop = 0;
      back.disabled = !index;
      next.disabled = index === pages.length - 1;
      count.textContent = index + 1 + ' из ' + pages.length;
      controls.style.visibility = pages.length > 1 ? 'visible' : 'hidden';
      if (animate) {
        var _body$animate;
        sfxPlay('pageTurn');
        if (!RM) (_body$animate = body.animate) === null || _body$animate === void 0 || _body$animate.call(body, [{
          opacity: .55,
          transform: 'translateX(' + direction * 9 + 'px)'
        }, {
          opacity: 1,
          transform: 'none'
        }], {
          duration: 155,
          easing: 'ease-out'
        });
      }
    }
    body.reflow = function () {
      if (!body.clientHeight || !body.isConnected) return;
      var anchor = position[side] || 0;
      var focused = body.contains(document.activeElement) ? document.activeElement : null;
      body.replaceChildren.apply(body, _toConsumableArray(rows));
      var heights = rows.map(function (row) {
        return row.getBoundingClientRect().height;
      });
      var limit = body.clientHeight;
      pages = [[]];
      var used = 0;
      heights.forEach(function (h, i) {
        var need = h + (rows[i].matches('h4') ? 4 + (heights[i + 1] || 0) : 0);
        if (used && used + need > limit) {
          pages.push([]);
          used = 0;
        }
        pages.at(-1).push(i);
        used += h + 4;
      });
      display(Math.max(0, pages.findIndex(function (page) {
        return page.includes(anchor);
      })));
      if (focused !== null && focused !== void 0 && focused.isConnected) focused.focus({
        preventScroll: true
      });
    };
    back.onclick = function () {
      return display(current - 1, true);
    };
    next.onclick = function () {
      return display(current + 1, true);
    };
    var origin;
    body.addEventListener('touchstart', function (e) {
      origin = e.touches.length === 1 ? e.touches[0] : null;
    }, {
      passive: true
    });
    body.addEventListener('touchend', function (e) {
      if (!origin) return;
      var dx = e.changedTouches[0].clientX - origin.clientX;
      var dy = e.changedTouches[0].clientY - origin.clientY;
      origin = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (e.cancelable) e.preventDefault();
        display(current + (dx < 0 ? 1 : -1), true);
      }
    }, {
      passive: false
    });
    observer.observe(body);
    body.reflow();
  });
  notebookObserver = observer;
}
function book() {
  var position = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [0, 0];
  if (!s.mode) return mode();
  if (s.end) return protocolScreen();
  if (s.early) return finish(10);
  var left = el('section', null, 'col');
  left.append(el('h4', 'Дело № 31/12 · записи', 'col-title'));
  left.append(el('p', progressText(), 'note'));
  var ents = entryList();
  if (!ents.length) left.append(el('p', 'Записей пока нет. Начните с осмотра комнаты.', 'muted'));else {
    var list = el('ul', null, 'ev');
    var _iterator16 = _createForOfIteratorHelper(ents),
      _step16;
    try {
      var _loop4 = function _loop4() {
        var e = _step16.value;
        var li = el('li');
        var b = el('button', e.t, 'ev-item');
        b.type = 'button';
        b.onclick = function () {
          d.close();
          show(e.t, s.notes[e.k], [['Назад', function () {
            return book(position);
          }]]);
        };
        li.append(b);
        list.append(li);
      };
      for (_iterator16.s(); !(_step16 = _iterator16.n()).done;) {
        _loop4();
      }
    } catch (err) {
      _iterator16.e(err);
    } finally {
      _iterator16.f();
    }
    left.append(list);
  }
  var alternatives = DATA.scenes.filter(function (sc) {
    return ['caseBag', 'order', 'invite2', 'snowgirl', 'out', 'minutes', 'support'].includes(sc.id) && !s[sc.id] && ok(sc.req) && gate(sc.room) && (s.mode === 1 || s.seen.includes(sc.room));
  });
  if (alternatives.length) {
    left.append(el('h4', 'Другие способы', 'col-title'));
    var _list = el('ul', null, 'ev');
    var _iterator17 = _createForOfIteratorHelper(alternatives),
      _step17;
    try {
      var _loop5 = function _loop5() {
        var sc = _step17.value;
        var li = el('li');
        var b = el('button', names[sc.room] + ' · ' + sc.title, 'ev-item');
        b.type = 'button';
        b.onclick = function () {
          d.close();
          if (room !== sc.room) enter(sc.room);
          if (sc.room !== 2 && ready(sc)) act(sc);
        };
        li.append(b);
        _list.append(li);
      };
      for (_iterator17.s(); !(_step17 = _iterator17.n()).done;) {
        _loop5();
      }
    } catch (err) {
      _iterator17.e(err);
    } finally {
      _iterator17.f();
    }
    left.append(_list);
  }
  var right = el('section', null, 'col');
  right.append(el('h4', 'Протокол', 'col-title'));
  right.append(protoList(s.proof ? protocolRows(false, s.answers || s.draft) : [['1', 'Кто принял решение отказаться от дежурства?', 'Нет ответа'], ['2', 'Что стало причиной отказа от дежурства?', 'Нет ответа'], ['3', caseQuestions()[2][0], 'Нет ответа'], ['4', 'Что вы предлагаете сделать?', 'Решение пока не принято']]));
  if (s.proof) right.append(el('p', 'Источник сверки: «' + DATA.sourceNames[s.source] + '».', 'note'));
  var spread = el('div', null, 'spread');
  spread.append(left, right);
  var a = [];
  if (!s.proof && ok('talk refusal') && !s.card && !s.order && !s.deal) right.append(el('p', 'Для сверки нужна ещё одна запись с номером 314. Проверьте книгу заказов, почту Деда Мороза или записи Лиса.', 'note'));
  if (!s.proof && ok('talk refusal') && ['card', 'order', 'deal'].some(function (k) {
    return s[k];
  })) a.push(['Сопоставить № 314', compare, 1]);
  if (s.proof && !s.report) a.push(['Заполнить протокол', protocolDraft, 1]);else if (s.proof && s.report) a.push(['Протокол целиком', showProtocol]);
  if (s.post) a.push(['Записать версии', debate]);
  a.unshift(['Новая игра', mode, false, 'restart']);
  render('Блокнот · 31/12', [spread], a);
  notebookPages(spread, position);
  d.addEventListener('close', function () {
    var _document$querySelect;
    if (!d.open && bkEl().hidden) (_document$querySelect = document.querySelector('[data-ico="book"]')) === null || _document$querySelect === void 0 || _document$querySelect.focus({
      preventScroll: true
    });
  }, {
    once: true
  });
}
var versionTitles = ['Кому выгоден вечный декабрь?', 'Почему мог появиться отказ?', 'Какой исход вы готовы поддержать?', 'Что пока не сходится?'];
// Сохраняем порядок записей из прежних прохождений.
if (Object.keys(s.notes).some(function (k) {
  return /^Совещание [1-4]$/.test(k);
})) {
  s.notes = Object.fromEntries(Object.entries(s.notes).map(function (_ref7) {
    var _ref8 = _slicedToArray(_ref7, 2),
      k = _ref8[0],
      v = _ref8[1];
    return [/^Совещание [1-4]$/.test(k) ? versionTitles[Number(k.slice(-1)) - 1] : k, v];
  }));
}
function debate() {
  var i = s.truth ? 2 : s.talk ? 1 : 0;
  var q = versionTitles[i];
  var variants = [['Снеговикам', 'Лису', 'Другой мотив'], ['Ошибка в правилах', 'Чужое давление', 'Личная обида'], _toConsumableArray(decisionGroups.map(function (_ref9) {
    var _ref0 = _slicedToArray(_ref9, 1),
      title = _ref0[0];
    return title;
  }))][i];
  var saveOpinion = function saveOpinion(n, question, answer) {
    record(versionTitles[n - 1], question + ' – ' + answer);
    show('Кубик', n === 4 ? 'Записал. Посмотрим, какая улика поможет нам это понять.' : 'Так и запишу. А что пока не сходится?', n === 4 ? [['Блокнот', book]] : [['Записать сомнения', doubts], ['Блокнот', book]]);
  };
  function doubts() {
    var question = 'Что в этой истории вы пока не можете объяснить?';
    var answers = ['Почему он сам отправил письмо', 'Кто мог его заменить', s.card ? 'Почему Дед Мороз пропустил конверт' : 'Почему он отказался от дежурства'];
    show('Записать сомнения', question, answers.map(function (t) {
      return [t, function () {
        return saveOpinion(4, question, t);
      }];
    }));
  }
  show('Записать версии', q + '\n\nВыберите версию, и Кубик запишет её в блокнот. Позже выбор можно изменить.', [].concat(_toConsumableArray(variants.map(function (t) {
    return [t, function () {
      return saveOpinion(i + 1, q, t);
    }];
  })), [['Записать сомнения', doubts]]));
}

/* ── осмотр и карта ────────────────────────────────────── */
function takeDrawing() {
  s.drawing = true;
  var line = s.talk ? 'Новый год сам нарисовал башню и попросил передать вам рисунок.' : 'Вот рисунок, о котором говорила Снегурочка. Видите, как точно здесь нарисованы часы на башне?';
  record(s.talk ? 'Рисунок путешественника' : 'Рисунок башни', line);
  syncSceneActions();
  if (dialogueDone('Кондитер')) return idleDialogue('Кондитер', line);
  show('Кондитер', line, [['Вернуться в комнату', function () {}]]);
}
var courierLines = ['Детектив, вы не видели мой квадратный рюкзак?', 'Я требую самокат!', 'У голубя есть крылья. А у меня что?', 'Мне обещали карьерный рост. Пока растёт только количество посылок.', 'Доставка за пятнадцать минут? Вы видели этот снег?', 'А у вас в Бюро вакансий нет?', 'Если я доставлю письмо самому себе, мне заплатят?', 'Кто опять заказал снег в Квартал снеговиков?', 'Я вообще-то до шести работаю.', 'Нет, я не опоздал. Это часы спешат.'];
function dialogueDone(who) {
  switch (who) {
    case 'Начальник':
      return s.letter && (s.parcel || s.post) && s.permit && s.warrant;
    case 'Старый год':
      return s.caseBag && s.old && (s.invite || s.invite2);
    case 'Архивариус':
      return s.hand && s.history;
    case 'Голубь':
      return s.bird;
    case 'Курьер':
      return true;
    case 'Дед Мороз':
      return s.card;
    case 'Снегурочка':
      return s.snowgirl;
    case 'Кондитер':
      return s.order && s.gift && (s.invite2 || s.drawing);
    case 'Путешественник':
      return s.sweet;
    case 'Феликс':
      return s.refusal && s.felixConfirmed;
    case 'Геннадий Петрович':
      return s.support;
    case 'Секретарь снеговиков':
      return s.minutes;
    case 'Лис':
      return s.deal;
    case 'Новый год':
      return s.truth;
    default:
      return false;
  }
}
function dialogueNote(who) {
  return el('p', dialogueDone(who) ? 'Разговор по делу завершён.' : 'Пока нет новых вопросов.', 'note');
}
function idleDialogue(who, line) {
  var actions = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
  show(who, [el('p', line), dialogueNote(who)], [].concat(_toConsumableArray(actions), [['Понятно', function () {}]]));
}
function talkOldYear() {
  var actions = DATA.scenes.filter(function (sc) {
    return ready(sc) && (sc.who === 'Старый год' || sc.id === 'invite');
  });
  if (actions.length === 1) return act(actions[0]);
  if (actions.length) return show('Старый год', 'Чем могу помочь?', actions.map(function (sc) {
    return [sc.title, function () {
      return act(sc);
    }];
  }));
  var line = s.old ? 'Спасибо за помощь с чемоданом, детектив.' : !s.bird ? 'Спросите почтового голубя, кто принёс письмо.' : 'Сначала сверьте подпись в архиве. Потом поговорим о встрече.';
  idleDialogue('Старый год', line);
}
function randomDialogue(name, lines, bonus) {
  var bag = _toConsumableArray(lines);
  return function () {
    var line;
    if (bag.length) {
      var _bag$splice = bag.splice(Math.floor(Math.random() * bag.length), 1);
      var _bag$splice2 = _slicedToArray(_bag$splice, 1);
      line = _bag$splice2[0];
    } else {
      bag.push.apply(bag, _toConsumableArray(lines));
      line = bonus;
    }
    idleDialogue(name, line);
  };
}
var talkCourier = randomDialogue('Курьер', courierLines, 'Детектив, если вы меня допрашиваете, то я хочу адвоката. И самокат.');
var frostJoke = randomDialogue('Дед Мороз', ['Бороду в шарф заправлять или поверх? Триста лет каждую зиму решаю.', 'В этом году трое детей попросили у меня пятёрку по математике. Сижу, решаю.', 'Кто-то попросил на Новый год тишины. Я ему барабан уже упаковал.', 'Олени нашли шагомер. Теперь до каждой крыши идём пешком.', 'А вы в детстве стихи у ёлки читали? Я могу поднять архив.', 'Вчера примерил красную шапку без опушки. Собственные олени не узнали.', 'На телефоне поставил разблокировку по лицу. Теперь после каждой метели приходится расчёсываться.', 'Один мальчик каждый год просит братика. В этом году написал: «Хватит».', 'Снегурочка велела мне больше двигаться. Спрятала пульт.', 'Самый тяжёлый подарок в мешке? Набор юного геолога. С образцами.'], 'Детектив, это уже одиннадцатый вопрос. Теперь моя очередь. Стишок знаете?');
function talkNewYear() {
  var scene = DATA.scenes.find(function (sc) {
    return sc.who === 'Новый год' && ready(sc);
  });
  if (scene) return act(scene);
  if (s.truth) return idleDialogue('Новый год', 'Теперь решение за вами, детектив.', [['Предложить решение', finalMenu]]);
  idleDialogue('Новый год', s.refusal ? 'Вы уже составили протокол? Я подожду здесь.' : 'Загляните на фабрику. Я разрешаю проверить мою заявку.');
}
function inspectClock() {
  var options = [];
  if (s.truth) options.push(['Предложить решение', finalMenu]);
  options.push(['Закрыть', function () {}]);
  show('Хронометр', 'С каждой минутой цифры на январской странице становятся бледнее.', options);
}
function onClock(a, b) {
  var dx = Math.abs(a - 80);
  return Math.hypot(dx, b - 27) <= 17.5 || Math.hypot(dx - 22, b - 28) <= 4.5 || Math.hypot(dx - 24, b - 35) <= 5.5 || Math.hypot(dx - 21, b - 40) <= 9.5 || dx <= 1.5 && b >= 44 && b <= 55 || dx <= 11.5 && b >= 52 && b <= 57 || Math.hypot(dx, b - 55.5) <= 5;
}
function talkSnowman(who) {
  var scene = DATA.scenes.find(function (sc) {
    return sc.who === who && ready(sc);
  });
  if ((scene === null || scene === void 0 ? void 0 : scene.id) === 'support') return show(who, 'Летом нашему хору негде репетировать.', [[scene.title, function () {
    return act(scene);
  }], ['Вернуться', function () {}]]);
  if (scene) return act(scene);
  var line = who === 'Секретарь снеговиков' ? s.minutes ? 'Копия протокола уже у вас.' : !s.plan ? 'Сначала поговорите с Геннадием Петровичем.' : 'Принесите квитанцию с почты.' : s.support ? 'Хор уже репетирует!' : 'Протокол собрания хранится у секретаря.';
  idleDialogue(who, line);
}
function inspectSnowItem(it) {
  var text = {
    plan: 'На листовке нарисован ледяной колпак. Расспросите Геннадия Петровича.',
    minutes: 'Здесь проходило собрание. Копию протокола можно попросить у секретаря.',
    support: 'На бирке написано «Морозильный зал». Спросите Геннадия Петровича о репетициях хора.'
  };
  show(it.name, text[it.flag], [['Закрыть', function () {}]]);
}
function talkSnowgirl() {
  var scene = DATA.scenes.find(function (sc) {
    return sc.id === 'snowgirl';
  });
  if (ready(scene)) return act(scene);
  var line = s.snowgirl ? 'Я уже рассказала вам всё, что знаю о подписи.' : !s.bird ? 'Спросите у почтового голубя, кто принёс письмо.' : 'Принесите образец подписи из архива. Я взгляну.';
  idleDialogue('Снегурочка', line);
}
function talkFrost() {
  var card = DATA.scenes.find(function (sc) {
    return sc.id === 'card';
  });
  if (!s.mode || s.end || s.early) return inspectSpot();
  if (card && ready(card)) return act(card);
  frostJoke();
}
function talkFox() {
  var scene = DATA.scenes.find(function (sc) {
    return sc.who === 'Лис' && ready(sc);
  });
  if ((scene === null || scene === void 0 ? void 0 : scene.id) === 'deal') return show('Лис', 'Что скажете насчёт приглашения?', [[scene.title, function () {
    return act(scene);
  }], ['Пока не обещать', function () {}]]);
  if (scene) return act(scene);
  idleDialogue('Лис', s.terms ? 'Приятно было иметь с вами дело, детектив.' : s.deal ? 'Договор на зелёном кресле. Мелкий шрифт особенно рекомендую.' : 'Сначала загляните на почту, детектив.');
}
var felixConfirmation = 'Теперь у нас есть разрешение. Сверяю с квитанцией… Имя совпадает! Заявку № 314 подал Новый год. Вот корешок от 17 декабря с рисунком коробки и отметкой «Выдано временному жителю».';
function talkFelix() {
  if (s.refusal && s.talk && !s.felixConfirmed) {
    s.felixConfirmed = true;
    record('Феликс подтвердил имя заявителя', felixConfirmation);
    return idleDialogue('Феликс', felixConfirmation);
  }
  var scene = DATA.scenes.find(function (sc) {
    return sc.id === 'refusal';
  });
  if (ready(scene)) return act(scene);
  idleDialogue('Феликс', s.refusal ? 'Выписка из папки уже у вас, детектив.' : 'Принесите квитанцию с почты. Посмотрю, какие отказы уже были в журнале ко дню отправки письма.');
}
function inspectFactory(it) {
  if (it.flag === 'refusal') return show(it.name, s.post ? 'Попросите Феликса проверить журнал отказов.' : 'Феликсу нужна квитанция с датой отправки письма.', [['Закрыть', function () {}]]);
  var box = DATA.scenes.find(function (sc) {
    return sc.id === 'box';
  });
  var choices = ready(box) ? [[box.title, function () {
    return act(box);
  }]] : [];
  show('Упаковочный автомат', 'Коробка как раз по размеру Кубика.', [].concat(choices, [['Закрыть', function () {}]]));
}
function talkCandy(who) {
  var actions = DATA.scenes.filter(function (sc) {
    return sc.who === who && ready(sc);
  }).map(function (sc) {
    return [sc.title, function () {
      return act(sc);
    }];
  });
  if (who === 'Кондитер' && s.invite && s.snowgirl && !s.drawing) actions.push(['Забрать рисунок', takeDrawing]);
  var idle = who === 'Кондитер' ? 'Если понадоблюсь, я за прилавком.' : 'Спасибо за конфету, детектив.';
  if (!actions.length) return idleDialogue(who, idle);
  show(who, 'Слушаю вас, детектив.', [].concat(_toConsumableArray(actions), [['Закрыть', function () {}]]));
}
function candyPropRatio(flag) {
  return flag === 'gift' || flag === 'invite2' ? 1 : flag === 'sweet' ? .75 : .42;
}
function knowsApplicationNumber() {
  return s.card || s.order || s.deal || s.talk || s.refusal || s.proof;
}
function inspectCandy(it) {
  var text = {
    order: knowsApplicationNumber() ? 'Книга раскрыта на странице декабрьских заказов. Попросите Кондитера найти заявку № 314.' : 'В книге записаны декабрьские заказы. О них можно расспросить Кондитера.',
    meet: 'У витрины стоит Путешественник. Спросите, что он рисует.',
    sweet: s.meet ? 'Может, угостить Путешественника конфетой?' : 'Кому бы предложить карамель?',
    invite2: s.invite || s.invite2 ? 'На рисунке видна часовая башня. Узнайте у Кондитера, кому оставили рисунок.' : 'Карандашный набросок. В углу листа остались следы ластика.',
    gift: s.truth ? 'Попросите Кондитера выбрать конфеты для подарка.' : 'На прилавке лежат конфеты в разноцветных фантиках.'
  };
  show(it.name, text[it.flag], [['Закрыть', function () {}]]);
}
function talkPigeon() {
  sfxPlay('coo');
  var bird = DATA.scenes.find(function (sc) {
    return sc.id === 'bird';
  });
  if (ready(bird)) return act(bird);
  idleDialogue('Голубь', s.bird ? 'Я уже всё рассказал, детектив. Меня у окошка ждут.' : 'Сначала сверьте квитанцию с журналом на столе.');
}
var npcMasks = new Map();
function onNpc(o, a, b) {
  var im = npcImages[o.sprite];
  if (!(im !== null && im !== void 0 && im.naturalWidth)) return false;
  var mask = npcMasks.get(im);
  if (!mask) {
    var canvas = document.createElement('canvas');
    canvas.width = im.naturalWidth;
    canvas.height = 308;
    var _ctx = canvas.getContext('2d');
    _ctx.drawImage(im, 0, 0);
    mask = _ctx.getImageData(0, 0, canvas.width, 308).data;
    npcMasks.set(im, mask);
  }
  // Учитываем отражение спрайта и дыхание последнего кадра.
  var br = o.breath || 0;
  var col = Math.floor(im.naturalWidth / 2 + (o.mirrored ? o.a - a : a - o.a) * 20 / (1 - br * .5));
  var row = Math.floor(308 + (b - o.feet) * 20 / (1 + br));
  return col >= 0 && col < im.naturalWidth && row >= 0 && row < 308 && mask[4 * (row * im.naturalWidth + col) + 3] > 32;
}
function talkArchivist() {
  var scenes = DATA.scenes.filter(function (sc) {
    return sc.who === 'Архивариус' && ready(sc);
  });
  if (scenes.length === 1) return act(scenes[0]);
  if (scenes.length) return show('Архивариус', 'Что вам показать?', scenes.map(function (sc) {
    return [sc.title, function () {
      return act(sc);
    }];
  }));
  idleDialogue('Архивариус', s.history ? 'Если понадобится старая книга, я оставил её на столе.' : 'Образец подписи у вас. Если найдёте новые документы, приносите.');
}
function talkChief() {
  var scenes = DATA.scenes.filter(function (sc) {
    return sc.who === 'Начальник' && ready(sc);
  });
  if (scenes.length === 1) return act(scenes[0]);
  if (scenes.length) return show('Начальник', 'С чего начнём?', scenes.map(function (sc) {
    return [sc.title, function () {
      return act(sc);
    }];
  }));
  idleDialogue('Начальник', dialogueDone('Начальник') ? 'Все документы у вас, детектив.' : s.idea ? 'Жду вашего доклада, детектив.' : 'Давайте послушаем, что скажет Кубик.');
}
function inspectSpot() {
  inspect(true);
}
function inspect() {
  var direct = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
  if (!s.mode) return mode();
  if (s.end) return protocolScreen();
  if (s.early) return finish(10);
  var a = DATA.scenes.filter(function (sc) {
    return sc.id !== 'early' && !(room === 5 && sc.who === 'Новый год') && !(room === 6 && sc.who === 'Лис') && sc.id !== 'bird' && sc.id !== 'refusal' && room !== 2 && room !== 3 && room !== 8 && ready(sc);
  }).map(function (sc) {
    return [sc.title, function () {
      return act(sc);
    }];
  });
  if (room === 5 && s.truth) a.unshift(['Предложить решение', finalMenu]);
  if (room === 0 && s.permit) a.push(['В архив', function () {
    return enter(9);
  }]);
  if (room === 1 && (s.invite || s.invite2)) a.push(['В башню', function () {
    return enter(5);
  }]);
  if (s.post) a.push(['Записать версии', debate]);
  if (room === 0 && s.letter) a.push(['Перечитать письмо', function () {
    return show('Письмо', DATA.scenes[0].line);
  }]);
  if (direct === true && a.length === 1 && DATA.scenes.some(ready)) return a[0][1]();
  var mood = [s.letter ? 'На столе остался прямоугольник без пыли. Здесь лежал конверт.' : 'Начальник держит конверт за самый уголок.', s.caseBag ? 'На площади тихо поскрипывает снег под ногами.' : 'Старый год то и дело пересчитывает чемоданы.', 'На колонне висит план снеговиков. Рядом со сценой стоят Геннадий Петрович и секретарь.', 'Из мешка с поздравлениями торчит уголок делового бланка.', 'На красной кнопке записка «Особенно детективам».', 'С каждой минутой цифры на январской странице становятся бледнее.', s.deal ? 'Договор лежит на зелёном кресле.' : 'Чтобы поговорить с Лисом, нажмите на него.', s.post ? 'Голубь вытирает штамп. На крыле осталось синее пятно.' : 'Над лотком висит табличка «Адрес указывать необязательно».', s.invite || s.invite2 ? 'Осмотрите прилавок и поговорите с Кондитером.' : 'У витрины стоит Путешественник, справа от ковра – Кондитер. Нажмите на персонажа, чтобы поговорить.', 'Архивариус подложил под журнал чистый лист. Даже пыль здесь собирают по алфавиту.'][room];
  var choices = function choices() {
    return show(names[room], mood, a.length ? a : [['Карта', mapView]]);
  };
  if (s.mode === 2 && a.length) return show(names[room], mood, [['Что здесь можно сделать?', choices], ['Вернуться', function () {}]]);
  choices();
}
function mapView() {
  if (!s.mode) return mode();
  show('Карта · ' + names[room], s.mode === 1 ? 'Выберите доступную локацию.' : 'Открыты посещённые места.', names.flatMap(function (n, i) {
    if (s.mode !== 1 && !s.seen.includes(i)) return [];
    if (gate(i)) return [[n, function () {
      return enter(i);
    }]];
    return [[n + ' · ' + (!s.letter ? 'нужно письмо' : i === 9 ? 'нужен допуск' : 'нужно приглашение'), null]];
  }));
}
function sfxBoot() {
  sfxInit();
}
sfxBoot();
function mode() {
  if (!s.mode || s.end) return modePick();
  var resume = function resume() {
    bkHide();
    enter(s.at || 0);
  };
  show('Толковое бюро · Новое расследование', 'Текущее дело сохранено.\n\nЕсли начать заново, это сохранение исчезнет.', [['Продолжить текущее', resume, 1], ['Начать заново', modePick, false, 'commit']]);
}
function modePick() {
  var grid = el('div', null, 'mode-columns');
  var intro = el('p');
  var column;
  var _iterator18 = _createForOfIteratorHelper(DATA.book.modes),
    _step18;
  try {
    for (_iterator18.s(); !(_step18 = _iterator18.n()).done;) {
      var _step18$value = _slicedToArray(_step18.value, 2),
        tag = _step18$value[0],
        text = _step18$value[1];
      if (tag === 'ps') intro.textContent = text;
      if (tag === 'strong') {
        column = el('section');
        column.append(el('h3', text, 'bk-h'));
        grid.append(column);
      }
      if (tag === 'p') column.append(el('p', text));
    }
  } catch (err) {
    _iterator18.e(err);
  } finally {
    _iterator18.f();
  }
  _toConsumableArray(grid.children).forEach(function (section, i) {
    var bar = el('div', null, 'btns');
    var pick = el('button', 'Выбрать');
    pick.type = 'button';
    pick.setAttribute('aria-label', 'Выбрать режим «' + section.firstChild.textContent + '»');
    pick.onclick = function () {
      sfxPlay('accept');
      d.close();
      chooseDifficulty(i + 1);
    };
    bar.append(pick);
    section.append(bar);
  });
  show('Выберите режим', [intro, grid]);
}
function chooseDifficulty(m) {
  puzzles.selectLevel(null, function (level) {
    return start(m, level);
  }, modePick);
}
function start(m) {
  var difficulty = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
  bkHide();
  s = {
    mode: m,
    difficulty: difficulty,
    seen: [],
    notes: {},
    at: 0
  };
  save();
  enter(0);
  var controls = el('div', null, 'start-controls');
  var _iterator19 = _createForOfIteratorHelper(DATA.book.controls),
    _step19;
  try {
    var _loop6 = function _loop6() {
      var _step19$value = _toArray(_step19.value),
        title = _step19$value[0],
        text = _step19$value[1],
        keys = _arrayLikeToArray(_step19$value).slice(2);
      var item = el('section'),
        head = el('div');
      head.append(el('strong', title));
      keys.forEach(function (key) {
        return head.append(el('kbd', key));
      });
      item.append(head, el('p', text));
      controls.append(item);
    };
    for (_iterator19.s(); !(_step19 = _iterator19.n()).done;) {
      _loop6();
    }
  } catch (err) {
    _iterator19.e(err);
  } finally {
    _iterator19.f();
  }
  show('Управление', [controls], [['Понятно', function () {
    return help(true);
  }, true]]);
}
function toggleHint() {
  sfxPlay("press");
  hint = !hint;
  try {
    localStorage.setItem('buro.lens', hint ? '1' : '0');
  } catch (_unused1) {}
  var b = document.getElementById('lensBtn');
  if (b) b.setAttribute('aria-pressed', hint ? 'true' : 'false');
}
function bigText() {
  sfxPlay("press");
  document.body.classList.toggle('big');
  var on = document.body.classList.contains('big');
  var b = document.getElementById('bigBtn');
  if (b) b.setAttribute('aria-pressed', on ? 'true' : 'false');
  try {
    localStorage.setItem('buro.big', on ? '1' : '0');
  } catch (e) {}
  fitCanvas();
  toast(on ? 'Крупный текст включён' : 'Обычный текст');
}
function help() {
  var intro = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
  sfxPlay("spring");
  if (s.end) return protocolScreen();
  if (s.early) return finish(10);
  var nodes = [],
    options = [];
  if (intro === true) {
    nodes.push(el('p', 'Здравствуйте, детектив! Голубь принёс заказное письмо. Если понадобится помощь, нажмите «Кубик».'));
  } else {
    var answer = task();
    var pair = clues[TASKS.findIndex(function (row) {
      return row[1] === answer;
    }) - 2] || clues.at(-1);
    var level = s.hintFor === answer ? Math.min(3, s.hintLevel + 1) : 1;
    var line = [].concat(_toConsumableArray(pair), [answer])[level - 1];
    if (s.hintFor !== answer || s.hintLevel !== level) {
      s.hintFor = answer;
      s.hintLevel = level;
      s.hints = (s.hints || 0) + 1;
      s.notes['Кубик подсказал (' + s.hints + '): ' + line] = line;
      save();
    }
    nodes.push(el('p', line, 'cube-step'));
    if (level < 3) options.push([level === 1 ? 'Где искать?' : 'Что сделать?', function () {
      return help();
    }]);
  }
  var guide = el('div', null, 'cube-guide');
  guide.append(el('strong', 'Управление'), el('p', 'Нажмите на пол, чтобы идти, на героя, чтобы поговорить, или на предмет, чтобы его осмотреть.'), el('p', '«Лупа» покажет подписи. Записи ищите в блокноте, а находки – в рюкзаке внизу.'), el('p', 'Стрелки или WASD – идти. E – действие рядом. B – блокнот. M – карта.'));
  if (intro !== true) nodes.push(guide);
  options.unshift(['Сменить сложность', function () {
    return puzzles.settings(displayHelp);
  }]);
  options.push(['Понятно', function () {}, true]);
  function displayHelp() {
    show(boxed() ? 'Кубик из коробки' : 'Кубик', nodes, options);
    d.classList.add('cube-help');
  }
  displayHelp();
}

/* ── рюкзак ────────────────────────────────────────────── */
var UI_ICONS = {
  inspect: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/><path d="M8 10.5h5M10.5 8v5"/>',
  book: '<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M3 7h4M3 12h4M3 17h4M11 8h5M11 12h5M11 16h3"/>',
  map: '<path d="M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3z"/><path d="M5 11q4 7 9 1" stroke-dasharray="1 3"/><path d="M16 9l3 3m0-3-3 3"/>',
  lens: '<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>',
  cube: '<path d="M3 6l8-3 10 3v12l-8 3-10-3zM3 6l10 3 8-3M13 9v12M6 11v.5M10 12v.5M6 14q2 3 4 1M17 12v2"/>',
  full: '<path d="M4 9V4h5M20 15v5h-5M4 15v5h5M20 9V4h-5"/>'
};
function iconUi(kind) {
  return '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" ' + 'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (UI_ICONS[kind] || UI_ICONS.cube) + '</svg>';
}
function decorateIcons() {
  var _iterator20 = _createForOfIteratorHelper(document.querySelectorAll('[data-ico]')),
    _step20;
  try {
    for (_iterator20.s(); !(_step20 = _iterator20.n()).done;) {
      var b = _step20.value;
      var _k = b.getAttribute('data-ico');
      b.insertAdjacentHTML('afterbegin', iconUi(_k));
    }
  } catch (err) {
    _iterator20.e(err);
  } finally {
    _iterator20.f();
  }
}
// Миниатюры на сетке 24×24. Один рисунок для сцены и рюкзака.
var props = new Map();
var propSizes = {
  parcel: 54,
  gift: 52,
  box: 62,
  history: 48,
  refusal: 46,
  sweet: 34,
  fox: 36
};
function prop(id) {
  if (props.has(id)) return props.get(id);
  var tile = document.createElement('canvas');
  tile.width = tile.height = 24;
  var p = tile.getContext('2d');
  var ink = '#402037';
  function rect(x, y, w, h, color) {
    p.fillStyle = color;
    p.fillRect(x, y, w, h);
  }
  var edge = '#301629',
    pen = '#90604c',
    teal = '#285255';
  // Координаты деталей на листе следуют наклону его верхнего края.
  function sheet(left, top, w, h, tilt, base) {
    function mark(x, y, width, height, color) {
      for (var i = x; i < x + width; i++) rect(left + i, top + y + tilt * Math.floor(i / 6), 1, height, color);
    }
    mark(0, 0, w, h, edge);
    mark(1, 1, w - 2, h - 2, '#a16a50');
    mark(1, 1, w - 2, h - 3, base);
    mark(1, 1, w - 2, 1, '#f3d6a3');
    return mark;
  }
  if (id === 'findings') {
    sheet(3, 2, 17, 21, 0, '#84313a');
    sheet(5, 4, 13, 17, 0, '#fff3cb');
    rect(8, 1, 7, 5, edge);
    rect(9, 2, 5, 3, '#eeae47');
    rect(10, 2, 3, 1, '#ffe9a1');
    for (var _i9 = 0, _arr3 = [8, 12, 16]; _i9 < _arr3.length; _i9++) {
      var _y6 = _arr3[_i9];
      rect(7, _y6, 2, 2, teal);
      rect(10, _y6, 6, 1, pen);
    }
    rect(13, 13, 10, 8, edge);
    rect(14, 12, 8, 10, edge);
    rect(14, 14, 8, 6, '#226552');
    rect(15, 13, 6, 8, '#226552');
    for (var _i0 = 0, _arr4 = [[15, 16], [16, 17], [17, 18], [18, 17], [19, 16], [20, 15]]; _i0 < _arr4.length; _i0++) {
      var _arr4$_i = _slicedToArray(_arr4[_i0], 2),
        _x6 = _arr4$_i[0],
        _y7 = _arr4$_i[1];
      rect(_x6, _y7, 1, 2, '#fff9db');
    }
  } else if (id === 'letter') {
    // Сложенная бумага с сургучом. Ступенчатый наклон по плоскости стола.
    var _edge = '#2c1426';
    for (var _x7 = 0; _x7 < 22; _x7++) {
      var _y8 = 7 - Math.floor(_x7 / 6),
        _d = Math.min(_x7, 21 - _x7);
      rect(_x7 + 1, _y8, 1, 14, _edge);
      if (!_d) continue;
      rect(_x7 + 1, _y8 + 1, 1, 12, '#94604b');
      rect(_x7 + 1, _y8 + 1, 1, 10, '#d5a879');
      var fold = 2 + Math.floor(_d * .6);
      rect(_x7 + 1, _y8 + fold, 1, 2, '#ad7557');
      rect(_x7 + 1, _y8 + 1, 1, fold, '#e8c692');
      rect(_x7 + 1, _y8 + 1, 1, 1, '#f6dbab');
      rect(_x7 + 1, _y8 + 11 - Math.floor(_d * .5), 1, 1, '#b78160');
      rect(_x7 + 1, _y8 + 11, 1, 1, '#e3b784');
    }
    rect(10, 12, 5, 3, _edge);
    rect(11, 11, 3, 5, _edge);
    rect(11, 12, 3, 3, '#821e31');
    rect(11, 12, 2, 2, '#b72f3b');
    rect(11, 12, 1, 1, '#e66d50');
  } else if (id === 'caseBag') {
    rect(3, 3, 18, 9, ink);
    rect(4, 4, 16, 7, '#ecc781');
    rect(5, 5, 14, 5, '#916044');
    rect(1, 9, 22, 6, ink);
    rect(2, 10, 20, 4, '#ecbd67');
    rect(3, 11, 18, 2, '#643e32');
    rect(2, 13, 20, 9, ink);
    rect(3, 14, 18, 7, teal);
    rect(3, 14, 18, 1, '#77b6a0');
    rect(3, 20, 18, 1, '#193937');
    rect(6, 15, 12, 5, '#f5d996');
    rect(8, 17, 8, 1, pen);
  } else if (id === 'parcel') {
    // Крафтовая коробка, бордовая лента и две петли банта.
    var _edge2 = '#301529',
      shade = '#79243a',
      silk = '#ae3541';
    rect(3, 8, 18, 14, _edge2);
    rect(4, 9, 16, 12, '#915239');
    rect(4, 12, 12, 8, '#bd8050');
    rect(5, 13, 1, 6, '#d39760');
    rect(2, 7, 20, 6, _edge2);
    rect(3, 8, 18, 4, '#af6944');
    rect(3, 8, 13, 3, '#dfac70');
    rect(4, 8, 12, 1, '#f2c68b');
    rect(9, 8, 4, 13, shade);
    rect(10, 8, 2, 12, silk);
    rect(10, 9, 1, 2, '#e47356');
    rect(9, 12, 4, 1, '#54182c');
    for (var _i1 = 0, _arr5 = [5, 12]; _i1 < _arr5.length; _i1++) {
      var _x8 = _arr5[_i1];
      rect(_x8, 4, 7, 4, _edge2);
      rect(_x8 + 1, 3, 5, 6, _edge2);
      rect(_x8 + 1, 4, 5, 4, silk);
      rect(_x8 + 2, 5, 3, 2, shade);
      rect(_x8 + 2, 4, 3, 1, '#df6855');
    }
    rect(10, 5, 4, 4, _edge2);
    rect(11, 6, 2, 2, silk);
    rect(11, 6, 1, 1, '#f18a62');
  } else if (['permit', 'proof', 'report', 'warrant'].includes(id)) {
    if (id === 'permit') {
      var m = sheet(1, 7, 22, 13, -1, '#dbc193');
      m(1, 2, 20, 2, teal);
      m(3, 5, 5, 5, '#51716a');
      m(4, 6, 3, 3, '#b5b68c');
      m(10, 5, 9, 1, pen);
      m(10, 7, 6, 1, pen);
      m(16, 8, 3, 2, '#953447');
    } else if (id === 'proof') {
      var back = sheet(1, 5, 13, 17, -1, '#ca9566');
      for (var _y9 = 4; _y9 < 14; _y9 += 3) back(2, _y9, 8, 1, pen);
      var _m = sheet(9, 2, 14, 18, 1, '#e5bf89');
      _m(2, 3, 10, 2, teal);
      _m(6, 6, 1, 8, '#b7845e');
      for (var _y0 = 7; _y0 < 14; _y0 += 3) {
        _m(2, _y0, 3, 1, pen);
        _m(8, _y0, 4, 1, pen);
      }
    } else if (id === 'report') {
      sheet(3, 2, 17, 21, -1, '#714436');
      var _m2 = sheet(4, 3, 15, 18, -1, '#e3c18e');
      _m2(4, 0, 7, 3, edge);
      _m2(5, 0, 5, 2, '#b58550');
      _m2(6, 0, 3, 1, '#edc584');
      for (var _y1 = 5; _y1 <= 11; _y1 += 3) {
        _m2(2, _y1, 2, 2, teal);
        _m2(5, _y1, 8, 1, pen);
      }
      _m2(8, 14, 4, 1, '#864335');
    } else {
      var _m3 = sheet(4, 2, 16, 19, 1, '#e3ba83');
      _m3(2, 3, 12, 2, '#893046');
      _m3(3, 7, 10, 1, pen);
      _m3(3, 9, 8, 1, pen);
      _m3(3, 12, 5, 1, pen);
      _m3(10, 15, 2, 6, '#752038');
      _m3(13, 15, 2, 5, '#90273b');
      _m3(9, 13, 7, 4, edge);
      _m3(10, 12, 5, 6, edge);
      _m3(10, 13, 5, 4, '#8f2237');
      _m3(11, 13, 3, 3, '#b63a42');
      _m3(11, 13, 2, 1, '#eb7859');
    }
  } else if (['support', 'sweet', 'gift', 'box'].includes(id)) {
    // Маленькие силуэты с общей палитрой теней и бликов.
    var colors = {
      k: edge,
      b: '#774332',
      c: '#b47544',
      g: '#dda654',
      h: '#f2cf89',
      t: teal,
      u: '#548582',
      r: '#86253b',
      s: '#bb4550',
      p: '#ebc799',
      v: '#503149'
    };
    var rows = {
      support: ['...kkkkk..............', '..kghhhgk.............', '.khgcbcgck............', 'kgckkkkcgkkkkkkkkkkkk.', 'khbk..kbghhhhhhhhhhhgk', 'kgckkkkcggggggggggggck', '.kggccggcbbbbbbbbbbbkk', '..kccccckkkkkkcgkkcgk.', '...kkkkk.....kbbkkcck.', '..............kk.kbbk.', '..................kk..'],
      sweet: ['.................kk..', '.............kkkkssk.', '.kk.......kkkrrksrrk.', '.kskk..kkksgggrkggk..', 'kgrrkkksssgphggrrsk..', '.kggkrssgghhhgrkkgk..', '..krkrrgghhggsk..kk..', '.ksgkkrrggsrkk.......', '.krrk.kkrrkk.........', 'kggk....kk...........', '.kk..................'],
      gift: ['.....kkk...kkk.....', '....kshsk.kgggk....', '....krkrkkgkckk....', '..kkkrrrgghggkkkk..', '.khpkksrrgkksskgkk.', '.kppskkkggksrrkgck.', 'kkrrrktuggtkkkkcckk', 'kuuuuuuggguuuuuuttk', 'kttttttgcgttttttvvk', 'kkkkkkkkkkkkkkkkkkk', '.kuttttgggtttttvvk.', '.kututtghgttuttvvk.', '.kuttttgcgtttttvvk.', '.ktttttgcgtttttvvk.', '.kvvvvvcccvvvvvvvk.', '..kkkkkkkkkkkkkkk..'],
      box: ['....kkkk..kkkk....', '...khgggkkggghk...', '...kgkkghhgkkgk...', '....kccghhgcck....', 'kkkkkkkkkkkkkkkkkk', 'kssssssghgssssrrrk', 'ksrrrrrghgrrrrvvvk', 'kkkkkkkkkkkkkkkkkk', '.ksrrrrghgrrrrvvk.', '.ksrrrrghgrrrrvvk.', '.ksrrrrghgrrrrvvk.', '.ksrrrrghgrrrrvvk.', '.ksrrrrghgrrrrvvk.', '.krrrrrgcgrrrrvvk.', '.kvvvvvcccvvvvvvk.', '.kkkkkkkkkkkkkkkk.']
    }[id];
    var left = Math.floor((24 - _callSpread(Math.max, Math, _toConsumableArray(rows.map(function (row) {
      return row.length;
    })))) / 2);
    rows.forEach(function (row, y) {
      return _toConsumableArray(row).forEach(function (ch, x) {
        if (ch !== '.') rect(left + x, Math.floor((24 - rows.length) / 2) + y, 1, 1, colors[ch]);
      });
    });
  } else if (id === 'history') {
    sheet(3, 5, 18, 18, -1, '#bc8659');
    var _m4 = sheet(3, 3, 18, 17, -1, teal);
    _m4(1, 1, 3, 14, '#71373a');
    _m4(4, 1, 1, 14, '#c88c50');
    for (var _i10 = 0, _arr6 = [3, 11]; _i10 < _arr6.length; _i10++) {
      var _y10 = _arr6[_i10];
      _m4(1, _y10, 3, 1, '#d6a35e');
    }
    _m4(7, 4, 8, 7, '#b6824c');
    _m4(8, 5, 6, 5, '#423040');
    _m4(10, 6, 2, 3, '#deb271');
    _m4(9, 7, 4, 1, '#deb271');
    _m4(12, 16, 2, 4, '#982b3a');
  } else if (id === 'refusal') {
    sheet(2, 6, 20, 15, -1, '#873e36');
    sheet(4, 4, 15, 15, -1, '#e6bd88');
    var _m5 = sheet(2, 9, 20, 13, -1, '#a5493c');
    _m5(1, 1, 18, 1, '#cd7451');
    _m5(3, 3, 9, 5, '#e3bd8a');
    _m5(4, 5, 6, 1, pen);
    _m5(14, 1, 2, 10, '#722a36');
    _m5(14, 5, 2, 2, '#e2af68');
  } else if (['card', 'invite', 'fox', 'hand'].includes(id)) {
    var _m6 = sheet(1, 7, 22, 14, -1, '#e7c38f');
    if (id === 'card') {
      _m6(2, 2, 18, 9, '#4a6476');
      _m6(2, 9, 18, 2, '#ebd9b1');
      for (var j = 0; j < 4; j++) _m6(9 - j, 3 + j * 2, 1 + 2 * j, 2, teal);
      _m6(9, 2, 1, 2, '#ffd38a');
      _m6(15, 3, 3, 3, '#bd4542');
      _m6(4, 5, 1, 1, '#ffdfa3');
    } else if (id === 'invite') {
      for (var _x9 = 2; _x9 < 20; _x9++) _m6(_x9, 2 + Math.floor(Math.min(_x9 - 2, 19 - _x9) / 2), 1, 1, pen);
      _m6(9, 6, 5, 4, teal);
      _m6(10, 5, 3, 6, teal);
      _m6(11, 7, 1, 2, '#e9b867');
    } else if (id === 'fox') {
      _m6(1, 1, 20, 11, '#542c38');
      _m6(2, 2, 18, 1, '#ba8046');
      for (var _j = 0; _j < 4; _j++) _m6(3 + _j, 5 + _j, 7 - 2 * _j, 1, '#db8447');
      _m6(3, 4, 2, 1, '#e09053');
      _m6(8, 4, 2, 1, '#e09053');
      _m6(6, 9, 1, 1, '#ffe2b7');
      _m6(12, 5, 7, 1, '#efc283');
      _m6(12, 8, 5, 1, '#bc8053');
    } else {
      for (var _x0 = 3; _x0 < 15; _x0++) _m6(_x0, 7 + Math.round(2 * Math.sin(_x0 * 1.5)), 1, 2, teal);
      _m6(4, 10, 10, 1, pen);
      _m6(15, 5, 5, 5, '#943247');
      _m6(16, 6, 3, 3, '#c35349');
    }
  } else {
    var lines = function lines(y, n) {
      for (var i = 0; i < n; i++) _m7(3, y + 3 * i, i === n - 1 ? 6 : 9, 1, pen);
    };
    if (id === 'minutes') sheet(3, 4, 16, 19, -1, '#ae754c');
    var _m7 = sheet(5, 3, 15, 19, id === 'deal' ? -1 : 1, '#e5c18d');
    var wine = '#913143',
      light = '#f5dba6';
    switch (id) {
      case 'post':
        _m7(2, 2, 5, 5, wine);
        _m7(3, 3, 3, 3, '#c36950');
        _m7(8, 4, 5, 1, teal);
        lines(9, 2);
        for (var _x1 = 2; _x1 < 13; _x1 += 2) _m7(_x1, 15, 1, 1, pen);
        break;
      case 'order':
        _m7(2, 3, 11, 2, teal);
        _m7(9, 5, 1, 10, pen);
        for (var _y11 = 7; _y11 < 16; _y11 += 3) _m7(2, _y11, 11, 1, '#ad7955');
        break;
      case 'invite2':
        _m7(2, 2, 11, 13, '#91a4a1');
        _m7(5, 8, 6, 7, light);
        for (var _j2 = 0; _j2 < 4; _j2++) _m7(7 - _j2, 4 + _j2, 2 + 2 * _j2, 1, wine);
        _m7(7, 9, 2, 2, teal);
        _m7(7, 13, 2, 2, pen);
        _m7(3, 4, 1, 1, light);
        break;
      case 'meet':
        _m7(2, 2, 11, 2, wine);
        _m7(3, 7, 9, 5, teal);
        _m7(5, 5, 5, 9, teal);
        _m7(4, 7, 7, 5, light);
        _m7(6, 6, 3, 7, light);
        _m7(7, 7, 1, 3, ink);
        _m7(7, 9, 3, 1, ink);
        break;
      case 'plan':
        _m7(2, 2, 11, 13, teal);
        _m7(4, 9, 7, 5, light);
        _m7(5, 5, 5, 4, light);
        _m7(4, 8, 8, 2, wine);
        _m7(6, 6, 1, 1, ink);
        _m7(8, 6, 1, 1, ink);
        _m7(7, 11, 1, 2, pen);
        break;
      case 'minutes':
        _m7(2, 3, 10, 2, wine);
        lines(7, 3);
        _m7(5, 0, 4, 2, '#877161');
        _m7(5, 1, 1, 4, '#877161');
        break;
      case 'deal':
        lines(3, 3);
        _m7(3, 13, 4, 1, teal);
        _m7(6, 12, 1, 3, teal);
        _m7(9, 12, 4, 4, wine);
        _m7(10, 13, 2, 2, '#d57950');
        break;
      case 'terms':
        lines(5, 3);
        _m7(10, 13, 2, 6, wine);
        for (var _i11 = 0, _arr7 = [0, 14]; _i11 < _arr7.length; _i11++) {
          var _y12 = _arr7[_i11];
          _m7(-2, _y12, 19, 4, edge);
          _m7(-1, _y12 + 1, 17, 2, '#bd8656');
          _m7(0, _y12 + 1, 15, 1, light);
        }
        _m7(9, 13, 5, 4, wine);
        _m7(10, 14, 2, 1, '#dc714f');
        break;
    }
  }
  props.set(id, tile);
  return tile;
}
var lastBag = null;
function unusedItem(flag) {
  switch (flag) {
    case 'parcel':
      return !!s.post;
    case 'invite':
      return !!s.invite2;
    case 'meet':
    case 'sweet':
      return !!(s.invite || s.invite2);
    case 'box':
      return !!s.out;
    default:
      return false;
  }
}
// В рюкзаке только вещи, которые ещё пригодятся. Флаги улик остаются для блокнота и финалов.
function inBag(flag) {
  if (!s[flag]) return false;
  switch (flag) {
    case 'sweet': // Фантик остался у Путешественника.
    case 'meet': // Встреча записана в блокнот.
    case 'support':
      return false;
    // Зал предоставлен хору.
    case 'parcel':
      return !s.early;
    case 'box':
      return !s.out && s.end !== 9;
    case 'letter':
      return !s.hand;
    case 'post':
      return !(s.permit && s.bird && s.refusal && s.fox && s.card && s.minutes);
    case 'permit':
      return !s.hand || !s.history;
    case 'hand':
      return !s.old || !s.snowgirl;
    case 'invite':
    case 'invite2':
      return !s.talk;
    case 'fox':
      return !s.deal;
    case 'card':
      return !s.proof || !s.party;
    case 'deal':
      return !s.proof || !s.terms;
    case 'order':
    case 'refusal':
      return !s.proof;
    case 'proof':
      return !s.report;
    case 'report':
      return !s.truth;
    case 'gift':
      return s.end !== 1;
    case 'history':
    case 'minutes':
      return s.end !== 2;
    case 'warrant':
      return s.end !== 4 && s.end !== 6;
    case 'terms':
      return s.end !== 8;
    default:
      return true;
  }
}
function itemProgress(state) {
  // Count each acquired item once, including used items and gift components.
  var flags = DATA.items.map(function (it) {
    return it.flag;
  }).filter(function (flag) {
    return flag !== 'meet' && flag !== 'proof';
  });
  flags.push('caseBag');
  var count = flags.filter(function (flag) {
    if (flag === 'sweet') return state.mode || state.sweet;
    if (flag === 'invite2') return state.invite2 || state.drawing;
    return state[flag];
  }).length;
  return {
    count: count,
    total: flags.length
  };
}
function renderBag() {
  var bar = document.getElementById('bag');
  if (!bar) return;
  var items = DATA.items.filter(function (it) {
    return inBag(it.flag);
  }).map(function (it) {
    if (it.flag === 'parcel' && s.post) return _objectSpread(_objectSpread({}, it), {}, {
      name: 'Коробка начальника · отправка по делу недоступна',
      desc: 'Коробка конфет осталась у вас. После сверки квитанции волшебная почта больше не принимает посылки по этому делу.'
    });
    if (it.flag === 'gift' && !s.caseBag) return _objectSpread(_objectSpread({}, it), {}, {
      short: 'Конфеты',
      name: 'Выбранные конфеты',
      bagIcon: 'sweet',
      desc: 'Кондитер выбрал конфеты. Для подарка ещё нужна особенная коробка. Спросите о ней Старого года на площади.'
    });
    return it;
  });
  if (s.caseBag && !s.gift) items.push({
    flag: 'caseBag',
    short: 'Для подарка',
    name: 'Коробка Старого года',
    desc: 'На коробке написано «Тому, кто придёт после меня». Вы сохранили её для подарка. Конфеты поможет выбрать Кондитер.'
  });
  if (s.mode && !s.sweet && !unusedItem('sweet')) items.unshift({
    flag: 'sweet',
    short: 'Карамель',
    name: 'Карамель',
    desc: 'Моя конфета. Можно кого-нибудь угостить.'
  });
  if (s.drawing && !s.invite2 && !s.talk) items.push(_objectSpread(_objectSpread({}, DATA.items.find(function (it) {
    return it.flag === 'invite2';
  })), {}, {
    name: 'Рисунок башни',
    desc: 'Рисунок часовой башни, который вам передал Кондитер.'
  }));
  var had = lastBag;
  var fresh = had ? items.filter(function (it) {
    return !had.includes(it.flag);
  }).map(function (it) {
    return it.flag;
  }) : [];
  lastBag = items.map(function (it) {
    return it.flag;
  });
  bar.replaceChildren();
  var head = el('div', null, 'bag-head');
  var _itemProgress = itemProgress(s),
    found = _itemProgress.count,
    itemTotal = _itemProgress.total;
  var icon = el('img', null, 'bag-icon');
  icon.src = prop('findings').toDataURL();
  icon.alt = '';
  head.title = 'Получено предметов за игру: ' + found + ' из ' + itemTotal;
  head.append(icon, el('span', 'Получено', 'bag-label'), el('span', found + '/' + itemTotal, 'bag-count'));
  bar.append(head);
  if (!items.length) {
    bar.append(el('span', 'Рюкзак пуст. Записи по делу остались в блокноте.', 'bag-empty'));
    return;
  }
  var _iterator21 = _createForOfIteratorHelper(items),
    _step21;
  try {
    var _loop7 = function _loop7() {
      var it = _step21.value;
      var b = el('button', null, 'slot' + (fresh.includes(it.flag) ? ' fresh' : ''));
      b.type = 'button';
      b.title = it.name;
      b.innerHTML = '<span class="slot-ico">' + "<img alt='' src='" + prop(it.bagIcon || it.flag).toDataURL() + "'>" + '</span><span class="slot-name">' + it.short + '</span>';
      b.onclick = function () {
        var desc = it.flag === 'box' && !s.sweet && unusedItem('sweet') ? 'Кубик подсказывает из коробки. На фабрике его можно распаковать.' : it.desc;
        show(it.name, desc, [['Блокнот', book]]);
      };
      bar.append(b);
    };
    for (_iterator21.s(); !(_step21 = _iterator21.n()).done;) {
      _loop7();
    }
  } catch (err) {
    _iterator21.e(err);
  } finally {
    _iterator21.f();
  }
}

/* ── мир ───────────────────────────────────────────────── */
var room,
  x,
  y,
  k,
  l,
  path = [],
  after,
  dir = 1,
  hint = function () {
    try {
      var value = localStorage.getItem('buro.lens');
      if (value !== null) return value === '1';
    } catch (_unused10) {}
    return matchMedia('(max-width:520px)').matches;
  }(),
  held = {},
  spots = [];
// Отдельный спрайт для сцены. Миниатюра рюкзака остаётся в prop().
var wrappedSprite;
function wrappedCube() {
  if (wrappedSprite) return wrappedSprite;
  var tile = document.createElement('canvas');
  tile.width = 48;
  tile.height = 42;
  var p = tile.getContext('2d');
  var ink = '#240d28',
    plum = '#550f31',
    red = '#b51e37',
    coral = '#fa5044',
    wine = '#83122f',
    amber = '#df740e',
    gold = '#ffbb20',
    sun = '#fff18c',
    bronze = '#8e361b';
  function rect(x, y, w, h, color) {
    p.fillStyle = color;
    p.fillRect(x, y, w, h);
  }
  function panel(x, y, w, h, c) {
    rect(x + 2, y, w - 4, h, c);
    rect(x + 1, y + 1, w - 2, h - 2, c);
    rect(x, y + 2, w, h - 4, c);
  }
  // Корпус, тёмная боковая грань и складки бумаги.
  panel(4, 15, 40, 27, ink);
  panel(6, 17, 36, 23, plum);
  rect(6, 21, 29, 17, wine);
  rect(7, 22, 26, 14, red);
  rect(7, 22, 2, 13, coral);
  rect(9, 22, 23, 1, '#e7353d');
  rect(35, 21, 1, 17, ink);
  rect(37, 22, 4, 13, wine);
  rect(36, 34, 2, 3, plum);
  rect(6, 37, 29, 1, '#a51d35');
  for (var _i12 = 0, _arr8 = [[12, 27], [28, 32], [31, 25], [10, 34]]; _i12 < _arr8.length; _i12++) {
    var _arr8$_i = _slicedToArray(_arr8[_i12], 2),
      _x10 = _arr8$_i[0],
      _y13 = _arr8$_i[1];
    rect(_x10 - 1, _y13, 3, 1, '#ff9270');
    rect(_x10, _y13 - 1, 1, 3, '#ff9270');
    rect(_x10, _y13, 1, 1, sun);
  }
  function ribbon(x, y, w, h) {
    rect(x, y, w, h, bronze);
    rect(x + 1, y, w - 2, h, amber);
    rect(x + 2, y, w - 4, h, gold);
    rect(x + 2, y, 1, h, sun);
  }
  ribbon(16, 21, 9, 18);
  rect(16, 21, 9, 2, bronze);
  rect(17, 23, 7, 1, amber);
  rect(17, 37, 7, 2, amber);
  // Крышка и кант.
  panel(1, 11, 46, 11, ink);
  panel(3, 13, 42, 7, wine);
  rect(3, 14, 33, 5, '#e82a37');
  rect(4, 13, 32, 2, coral);
  rect(5, 13, 13, 1, '#ffab73');
  rect(36, 13, 1, 7, plum);
  rect(37, 13, 7, 1, red);
  rect(3, 19, 33, 1, plum);
  ribbon(15, 13, 11, 7);
  rect(17, 13, 6, 1, sun);
  // Две петли банта с бликами и узел.
  var _loop8 = function _loop8() {
    var side = _arr9[_i13];
    var bar = function bar(u, y, w, h, c) {
      return rect(side < 0 ? 22 - u - w : 22 + u, y, w, h, c);
    };
    bar(6, 1, 8, 2, ink);
    bar(4, 2, 12, 2, ink);
    bar(2, 4, 15, 8, ink);
    bar(1, 7, 15, 6, ink);
    bar(4, 4, 11, 7, bronze);
    bar(6, 3, 8, 2, gold);
    bar(9, 3, 4, 1, sun);
    bar(13, 5, 2, 4, amber);
    bar(5, 5, 4, 2, amber);
    bar(7, 6, 6, 4, plum);
    bar(9, 7, 4, 2, ink);
    bar(4, 8, 4, 4, amber);
    bar(6, 10, 8, 2, gold);
    bar(9, 10, 4, 1, sun);
    bar(4, 12, 6, 1, bronze);
  };
  for (var _i13 = 0, _arr9 = [-1, 1]; _i13 < _arr9.length; _i13++) {
    _loop8();
  }
  panel(16, 6, 12, 9, ink);
  panel(18, 7, 8, 7, bronze);
  panel(18, 7, 7, 5, gold);
  rect(19, 8, 4, 2, sun);
  rect(24, 10, 2, 3, amber);
  wrappedSprite = tile;
  return tile;
}
function boxed() {
  return s.box && !s.out && s.end !== 9;
}

// Центры фасадов на площади в координатах холста 1600 × 900.
var facadeX = {
  0: 239,
  2: 290,
  3: 800,
  4: 1333,
  5: 800,
  6: 609,
  7: 993,
  8: 1365
};
var doors = [[18, 30, 18, 36, 2], [50, 22, 50, 33, 3], [83, 29, 83, 36, 4], [50, 42, 44, 46, 5], [15, 86, 15, 96, 0], [42, 86, 42, 96, 6], [62, 86, 62, 96, 7], [85, 86, 85, 96, 8]];
var info = ['Собрание', 'Мастерская', 'Конвейер', 'Хронометр', 'Лис', 'Почта', 'Витрина', 'Книга'];
// НПС показаны в тех локациях, где они участвуют в истории.
var NPC_PLACEMENT = {
  // В комнате 0 начальник уже нарисован в кресле на фоне; второй спрайт не ставим.
  0: [],
  1: [['square_oldyear', 31, 50, 1]],
  2: [['p08_snowman', 99, 65, 1], ['snow_secretary', 133, 65, 1]],
  3: [['p05_frost', 60, 68, 1], ['p06_snegurochka', 100, 57, 1]],
  4: [['p09_felix', 101, 58, 1]],
  5: [['p12_newyear', 101, 71, 1]],
  6: [['p07_fox', 115, 68, 1]],
  7: [['p13_pigeon', 28, 57, 1], ['p15_courier', 104, 57, 1]],
  8: [['p14_confectioner', 112, 61, 1], ['square_traveller', 41, 63, 1]],
  9: [['p04_archivist', 114, 69, 1]]
};
var ITEM_PLACEMENT = {
  letter: [0, 122, 38],
  parcel: [0, 46, 39],
  post: [7, 81.7, 37.1],
  permit: [0, 115, 39],
  hand: [9, 91, 55],
  card: [3, 73.5, 44.3],
  order: [8, 53, 38.5],
  invite: [1, 141, 48],
  invite2: [8, 33.2, 28],
  meet: [8, 16.8, 43],
  sweet: [8, 152, 48],
  refusal: [4, 134, 46.5],
  plan: [2, 37, 38],
  minutes: [2, 133, 39.5],
  support: [2, 61, 51.3],
  fox: [6, 76, 46.7],
  deal: [6, 7.5, 18.4],
  terms: [6, 132, 52.2],
  history: [9, 80, 51],
  proof: [0, 66.5, 34.7],
  report: [0, 32, 68],
  warrant: [0, 144, 69],
  gift: [8, 127, 36.8],
  box: [4, 57, 46.6]
};
// Положение подписей на холсте 1600 × 900, независимо от зоны предмета.
var itemLabels = {
  letter: {
    labelX: 1220
  },
  parcel: {
    labelLeft: 460,
    npcLabelY: 350
  },
  invite: {
    labelX: 1410,
    npcLabelY: 416
  },
  deal: {
    labelX: 205,
    npcLabelY: 184
  },
  sweet: {
    npcLabelY: 439
  },
  gift: {
    npcLabelY: 319
  },
  meet: {
    npcLabelY: 395
  }
};
// Верхняя и нижняя границы непрозрачной части спрайтов.
var bounds = {
  p04_archivist: [0, 308],
  p05_frost: [0, 308],
  p06_snegurochka: [0, 308],
  p07_fox: [0, 308],
  p08_snowman: [0, 308],
  p09_felix: [0, 308],
  p10_oldyear: [8, 293],
  p11_traveller: [0, 293],
  p12_newyear: [0, 308],
  p13_pigeon: [0, 308],
  p14_confectioner: [0, 308],
  p15_courier: [0, 308]
};
function enter(i, from) {
  var keepPosition = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
  if (room !== undefined && s.end) return protocolScreen();
  if (room !== undefined && s.early) return finish(10);
  if (!gate(i)) return show('Кубик', !s.letter ? 'Сначала возьмём письмо у начальника.' : i === 9 ? 'Для архива нужен допуск начальника после проверки на почте.' : 'Это жилая комната. Сначала попросим приглашение.', [['Подсказка', help]]);
  if (i === 5 && !puzzles.completed('talk') && !s.seen.includes(5)) return puzzles.open('talk', function () {
    return enter(5, from);
  });
  queuedWalk = null;
  c.classList.remove('walking');
  if (room !== undefined && room !== i && !keepPosition) sfxPlay("door");
  stride = 0;
  setSfxMood(SFX_AMBIENT[i] || null);
  sfxFirst(i, ROOM_FX[i]);
  if (room !== i) freeClicks = 0;
  room = s.at = i;
  if (!s.seen.includes(i)) s.seen.push(i);
  save();
  path = [];
  after = null;
  spots = [];
  loc.textContent = '31/12 · ' + names[i];
  taskEl.textContent = headerTask();
  if (!keepPosition) {
    x = 80;
    y = i === 0 ? 59 : i === 1 ? 69 : 70;
  }
  function spot(a, b, w, h, u, v, t, f) {
    spots.push({
      a: a * 1.6,
      b: b * .9,
      w: w * 1.6,
      h: h * .9,
      u: Math.round(u * 1.6),
      v: Math.round(v * .9),
      t: t,
      f: f
    });
  }
  if (i === 1) {
    var _iterator22 = _createForOfIteratorHelper(doors),
      _step22;
    try {
      var _loop9 = function _loop9() {
        var _step22$value = _slicedToArray(_step22.value, 5),
          a = _step22$value[0],
          b = _step22$value[1],
          u = _step22$value[2],
          v = _step22$value[3],
          j = _step22$value[4];
        if (j === from) {
          x = Math.round(u * 1.6);
          y = Math.round(v * .9);
        }
        spot(a, b, j === 5 ? 4 : 10, j === 5 ? 8 : 13, u, v, names[j], function () {
          return enter(j);
        });
        Object.assign(spots.at(-1), {
          labelX: facadeX[j],
          door: j
        });
        if (j === 7) spots.at(-1).npcLabelY = 618;
      };
      for (_iterator22.s(); !(_step22 = _iterator22.n()).done;) {
        _loop9();
      }
    } catch (err) {
      _iterator22.e(err);
    } finally {
      _iterator22.f();
    }
    spot(31 / 1.6, 45 / .9, 4, 7, 31 / 1.6, 50 / .9, 'Старый год', talkOldYear);
    spot(50, 58, 6, 9, 50, 70, 'Ёлка', function () {
      return note('Ёлка', '– Адвокат уже едет. До его приезда я обычное дерево.');
    });
  } else {
    spot(50, 94, 18, 7, 50, 86, i === 9 ? 'В толковое бюро' : 'На площадь', function () {
      return enter(i === 9 ? 0 : 1, i);
    });
    spots.at(-1).exit = true;
    if (!i) {
      // Границы на фоне бюро в координатах 160 × 90. Одна подпись на все части объекта.
      var bureauSpot = function bureauSpot(t, u, v, f, areas, npcLabelY) {
        var _areas$ = _slicedToArray(areas[0], 4),
          left = _areas$[0],
          top = _areas$[1],
          right = _areas$[2],
          bottom = _areas$[3];
        spots.push({
          t: t,
          u: u,
          v: v,
          f: f,
          areas: areas,
          a: (left + right) / 2,
          b: (top + bottom) / 2,
          npcLabelY: npcLabelY
        });
      };
      Object.assign(spots.at(-1), {
        a: 80,
        b: 84,
        w: 17,
        h: 6
      });
      bureauSpot('Начальник', 133, 56, talkChief, [[110, 35, 151, 42], [111, 42, 149, 51], [126, 24, 142, 35], [113, 28, 121, 35], [143, 31, 149, 35]], 410);
      bureauSpot('Архив', 35, 50, function () {
        return enter(9);
      }, [[29, 6, 44, 36]]);
      spots.at(-1).door = 9;
      var decor = function decor(t, u, v, areas, label, m) {
        return bureauSpot(t, u, v, function () {
          return note(t, m);
        }, areas, label);
      };
      decor('Камин', 12, 46, [[0, 19, 22, 30], [0, 30, 19, 42], [5, 0, 16, 19]], 92, 'Среди углей целая записка. «Не сжигать».');
      decor('Ёлочка', 52, 43, [[45, 27, 57, 36], [48, 21, 54, 27], [49, 36, 55, 41]], 220, 'Гирлянда распутана наполовину. Вторая половина ведёт в архив.');
      decor('Доска', 126, 56, [[111, 7, 148, 27]], 100, 'Красная нить ведёт от корзины мандаринов к портрету Кубика.');
    } else if (i === 6) {
      var _NPC_PLACEMENT$i$ = _slicedToArray(NPC_PLACEMENT[i][0], 3),
        u = _NPC_PLACEMENT$i$[1],
        _v = _NPC_PLACEMENT$i$[2];
      spots.push({
        a: u,
        b: _v - 7.7,
        feet: _v,
        u: u,
        v: _v + 5,
        t: 'Лис',
        f: talkFox,
        foxLabel: true,
        sprite: 'p07_fox',
        mirrored: true
      });
    } else if (i === 9) {
      var _NPC_PLACEMENT$i$2 = _slicedToArray(NPC_PLACEMENT[i][0], 3),
        _u = _NPC_PLACEMENT$i$2[1],
        _v2 = _NPC_PLACEMENT$i$2[2];
      spots.push({
        a: _u,
        b: _v2 - 7.7,
        w: 6,
        h: 8.7,
        u: _u,
        v: _v2 + 3,
        t: 'Архивариус',
        f: talkArchivist,
        npcLabelY: (_v2 - 15.4) * 10 - 38
      });
    } else if (i === 2 || i === 3 || i === 4 || i === 5 || i === 7 || i === 8) {
      if (i === 5) spots.push({
        a: 80,
        b: 27,
        w: 16,
        h: 16,
        u: 80,
        v: 67,
        t: info[3],
        f: inspectClock,
        clock: true
      });
      var _iterator23 = _createForOfIteratorHelper(NPC_PLACEMENT[i]),
        _step23;
      try {
        var _loop0 = function _loop0() {
          var _step23$value = _slicedToArray(_step23.value, 4),
            key = _step23$value[0],
            u = _step23$value[1],
            v = _step23$value[2],
            size = _step23$value[3];
          if (key === 'square_traveller' && (s.invite || s.invite2)) return 1; // continue
          var height = 15.4 * size;
          var t = {
            p04_archivist: 'Архивариус',
            p12_newyear: 'Новый год',
            p08_snowman: 'Геннадий Петрович',
            snow_secretary: 'Секретарь снеговиков',
            p05_frost: 'Дед Мороз',
            p06_snegurochka: 'Снегурочка',
            p09_felix: 'Феликс',
            p13_pigeon: 'Почтовый голубь',
            p15_courier: 'Курьер',
            p14_confectioner: 'Кондитер',
            square_traveller: 'Путешественник'
          }[key];
          spots.push({
            a: u,
            b: v - height / 2,
            w: 6,
            h: height / 2 + 1,
            u: i === 5 ? u - 11 : u,
            v: i === 5 ? v : v + 5,
            t: t,
            f: key === 'p15_courier' ? talkCourier : key === 'p13_pigeon' ? talkPigeon : inspectSpot,
            npcLabelY: (v - height) * 10 - 38
          });
          if (i === 2) Object.assign(spots.at(-1), {
            sprite: key,
            feet: v,
            f: function f() {
              return talkSnowman(t);
            }
          });
          if (i === 3) Object.assign(spots.at(-1), {
            sprite: key,
            feet: v,
            f: key === 'p05_frost' ? talkFrost : talkSnowgirl
          });
          if (i === 5) Object.assign(spots.at(-1), {
            sprite: key,
            feet: v,
            f: talkNewYear
          });
          if (i === 4) Object.assign(spots.at(-1), {
            sprite: key,
            feet: v,
            mirrored: true,
            f: talkFelix
          });
          if (i === 8) Object.assign(spots.at(-1), {
            sprite: key,
            feet: v,
            mirrored: true,
            f: function f() {
              return talkCandy(t);
            }
          });
          if (i === 7) Object.assign(spots.at(-1), {
            sprite: key,
            feet: v,
            mirrored: key === 'p15_courier'
          });
        };
        for (_iterator23.s(); !(_step23 = _iterator23.n()).done;) {
          if (_loop0()) continue;
        }
      } catch (err) {
        _iterator23.e(err);
      } finally {
        _iterator23.f();
      }
    } else spot(50, 32, 47, 26, 50, 67, info[i - 2], inspectSpot);
  }
  var _iterator24 = _createForOfIteratorHelper(DATA.items),
    _step24;
  try {
    var _loop10 = function _loop10() {
        var source = _step24.value;
        var it = source.flag === 'gift' ? _objectSpread(_objectSpread({}, source), {}, {
          short: 'Конфеты',
          name: 'Конфеты на прилавке',
          sceneIcon: 'sweet'
        }) : source.flag === 'proof' && !knowsApplicationNumber() ? _objectSpread(_objectSpread({}, source), {}, {
          name: 'Сверка'
        }) : source;
        var place = ITEM_PLACEMENT[it.flag];
        if (!place || place[0] !== i || s[it.flag] && !['proof', 'report', 'history'].includes(it.flag)) return 0; // continue
        // Скрытые улики могут стать доступны без повторного входа в бюро.
        if (unusedItem(it.flag)) return 0; // continue
        if (it.flag === 'invite2' && s.invite && (!s.snowgirl || s.drawing)) return 0; // continue
        var _place = _slicedToArray(place, 3),
          iu = _place[1],
          iv = _place[2];
        spots.push(_objectSpread(_objectSpread({}, itemLabels[it.flag]), {}, {
          a: iu,
          b: iv,
          w: it.flag === "history" ? 7 : i === 2 ? 3.9 : i === 8 ? 4 : 4.5,
          h: it.flag === "hand" ? 3 : 5,
          u: iu,
          v: iv,
          t: it.short,
          item: it,
          f: function f() {
            if (i === 2) return inspectSnowItem(it);
            if (i === 3) return show(it.name, s.post ? knowsApplicationNumber() ? 'На конверте знакомый номер заявки. Спросите о нём Деда Мороза.' : 'Среди открыток лежит конверт. Спросите о нём Деда Мороза.' : 'На конверте виден почтовый штемпель. Сверьте его с квитанцией на почте.', [['Закрыть', function () {}]]);
            if (i === 4) return inspectFactory(it);
            if (i === 8) return inspectCandy(it);
            if (i === 6 && it.flag !== 'terms') {
              var text = it.flag === 'fox' ? it.desc : knowsApplicationNumber() ? 'В журнале есть запись о заявке № 314. Расспросите Лиса.' : 'В журнале собраны записи о сделках. Расспросите Лиса.';
              return show(it.name, text, [['Закрыть', function () {}]]);
            }
            var sc = DATA.scenes.find(function (q) {
              return q.id === it.flag && q.room === room;
            });
            if (sc && ready(sc)) return act(sc);
            if (it.flag === 'proof' && s.proof) return show(it.name, it.desc, [['Протокол', showProtocol]]);
            if (it.flag === 'report' && s.report) return showProtocol();
            if (it.flag === 'proof' && ok('talk refusal') && (s.card || s.order || s.deal)) return compare();
            if (it.flag === 'report' && s.proof) return protocolDraft();
            if (i === 7) return show(it.name, 'Сначала получите письмо в Бюро.', [['Закрыть', function () {}]]);
            if (i === 6) return show(it.name, 'Сначала обсудите условия сделки с Лисом.', [['Закрыть', function () {}]]);
            if (i === 9) return show(it.name, s[it.flag] ? it.desc : 'Архивариус: «Сначала выясните, почему отклонили заявку. Тогда я смогу найти нужную запись».', [['Закрыть', function () {}]]);
            if (i === 0) return show(it.name, it.flag === 'parcel' ? s.letter ? 'Сначала выслушайте Кубика.' : 'Сначала получите письмо у Начальника.' : 'Пока рано использовать этот предмет.', [['Закрыть', function () {}]]);
            inspect();
          }
        }));
        if (i === 2) Object.assign(spots.at(-1), it.flag === 'support' ? {
          w: 2.7,
          h: 2.1
        } : {
          w: 3,
          h: 3
        });
        if (i === 3) Object.assign(spots.at(-1), {
          w: 2.75,
          h: 1.65
        });
        if (i === 4) {
          var radius = propSizes[it.flag] / 20;
          Object.assign(spots.at(-1), {
            w: radius + .6,
            h: radius * (it.flag === 'refusal' ? .6 : 1) + .6
          });
        }
        if (i === 8) {
          var _radius = (propSizes[it.flag] || 42) / 20;
          Object.assign(spots.at(-1), {
            w: _radius + .65,
            h: _radius * candyPropRatio(it.flag) + .65
          });
        }
        if (i === 7) Object.assign(spots.at(-1), {
          w: 2.8,
          h: 1.7
        });
        if (i === 6) {
          var _radius2 = (propSizes[it.flag] || 42) / 20;
          Object.assign(spots.at(-1), {
            w: _radius2 + .6,
            h: _radius2 * (it.flag === 'terms' ? .52 : 1) + .6
          });
        }
        if (i === 9) {
          var _book = it.flag === 'history';
          Object.assign(spots.at(-1), {
            w: _book ? 7.5 : 2.8,
            h: _book ? 4 : 2.5,
            v: 70
          });
        }
        if (i === 0) {
          if (it.flag === 'permit') spots.at(-1).v = 56;
          var _radius3 = (propSizes[it.flag] || 42) / 20 + .65;
          Object.assign(spots.at(-1), {
            w: _radius3,
            h: it.flag === 'proof' ? 2.1 : _radius3
          });
        }
      },
      _ret;
    for (_iterator24.s(); !(_step24 = _iterator24.n()).done;) {
      _ret = _loop10();
      if (_ret === 0) continue;
    }
  } catch (err) {
    _iterator24.e(err);
  } finally {
    _iterator24.f();
  }
  var _floorPoint = floorPoint(x, y);
  var _floorPoint2 = _slicedToArray(_floorPoint, 2);
  x = _floorPoint2[0];
  y = _floorPoint2[1];
  if (!keepPosition) {
    k = x + 9;
    l = y;
  }
  if (i === 7) spots.push({
    a: 131,
    b: 47,
    w: 10,
    h: 5.4,
    u: 131,
    v: 55,
    mailTray: true,
    t: 'Лоток волшебной почты',
    npcLabelY: 548,
    f: function f() {
      var sc = DATA.scenes.find(function (q) {
        return q.id === 'early';
      });
      if (ready(sc)) return act(sc);
      show('Волшебная почта', s.post ? 'Приём посылок по этому делу закрыт.' : 'На табличке мелким шрифтом: «Только коробки. Вместо адреса достаточно имени».');
    }
  });
  for (var _i14 = 0, _spots = spots; _i14 < _spots.length; _i14++) {
    var o = _spots[_i14];
    var _floorPoint3 = floorPoint(o.u, o.v);
    var _floorPoint4 = _slicedToArray(_floorPoint3, 2);
    o.u = _floorPoint4[0];
    o.v = _floorPoint4[1];
  }
  var group = document.getElementById('scene-actions');
  group.replaceChildren();
  var _loop1 = function _loop1() {
    var _o$a, _o$b;
    var o = _arr0[_i15];
    var btn = document.createElement('button');
    if ((i === 2 || i === 3 || i === 4 || i === 5 || i === 7 || i === 8) && o.sprite) {
      btn.disabled = true;
    } else if (o.f === talkArchivist || o.foxLabel) btn.tabIndex = -1;
    btn.textContent = o.t;
    btn.style.setProperty('--x', ((_o$a = o.a) !== null && _o$a !== void 0 ? _o$a : k) / 1.6 + '%');
    btn.style.setProperty('--y', ((_o$b = o.b) !== null && _o$b !== void 0 ? _o$b : l) / .9 + '%');
    btn.onclick = function () {
      return o.cube ? talkCube() : go(o.u, o.v, o.f);
    };
    btn.onfocus = function () {
      if (o.cube) {
        btn.style.setProperty('--x', k / 1.6 + '%');
        btn.style.setProperty('--y', l / .9 + '%');
      }
    };
    o.button = btn;
    group.append(btn);
  };
  for (var _i15 = 0, _arr0 = [].concat(_toConsumableArray(spots), [{
      t: 'Кубик',
      cube: true
    }]); _i15 < _arr0.length; _i15++) {
    _loop1();
  }
  syncSceneActions();
}
function itemGone(flag) {
  if (unusedItem(flag)) return true;
  if (room === 9 && flag === 'history') return false;
  // Обновляем видимость и после действий без повторного входа в бюро.
  if (flag === 'invite' && !s.old) return true;
  if (flag === 'permit' && !s.post) return true;
  if (flag === 'proof' && !s.proof && !(s.talk && s.refusal && (s.card || s.order || s.deal))) return true;
  if (flag === 'report' && !s.proof && !s.report) return true;
  if (flag === 'warrant' && !s.truth) return true;
  return flag === 'invite2' && s.drawing || !!s[flag] && !['proof', 'report'].includes(flag);
}
function syncSceneActions() {
  var _iterator25 = _createForOfIteratorHelper(spots),
    _step25;
  try {
    for (_iterator25.s(); !(_step25 = _iterator25.n()).done;) {
      var o = _step25.value;
      if (!o.button) continue;
      if (o.item) o.button.hidden = itemGone(o.item.flag);
      if (o.mailTray) o.button.textContent = o.t = s.post ? 'Лоток · приём закрыт' : 'Лоток волшебной почты';
    }
  } catch (err) {
    _iterator25.e(err);
  } finally {
    _iterator25.f();
  }
}
function cubeReady() {
  return room === 0 && s.letter && !s.idea && !s.early && !s.end;
}
function talkCube() {
  if (cubeReady()) return act(DATA.scenes.find(function (sc) {
    return sc.id === 'idea';
  }));
  help();
}

// Координаты опоры детектива на сетке 160 × 90. Общие границы для ходьбы и поиска пути.
function free(a, b) {
  if (a < 4 || a > 156 || b > 88) return false;
  switch (room) {
    case 0:
      // Кресло, диван, стол начальника и полки у входа.
      if (b < 41 || b > 86) return false;
      if (a < 43 && b < 50 && (a > 15 || b < 45)) return false;
      if (a >= 104 && b < 56) return false;
      if ((a < 13 || a > 146) && b >= 51) return false;
      return b < 66 || a >= 46 && a <= 109;
    case 1:
      {
        // Верхняя дорожка проходит между ступенями резиденции и башней.
        var center = Math.abs(a - 80);
        if (b < 29 || b < 32 && center > 23) return false;
        if (b < 56 && (a < 18 || a > 142)) return false;
        if (b >= 32 && b <= 46 && center <= (b < 41 ? 5 : 10)) return false;
        if (b >= 44 && b <= 60 && center <= Math.min(11, 5 + b - 44)) return false;
        // Скаты крыш расширяются к фасадам. Между домами остаются три улицы.
        if (b >= 61 && b <= 83) {
          var roof = Math.min(16, 3 + (b - 61) * 2);
          if (Math.abs(a - 24) <= roof || Math.abs(a - 61) <= roof || Math.abs(a - 99) <= roof || Math.abs(a - 136) <= roof) return false;
        }
        return true;
      }
    case 2:
      // Колонны и ступени.
      return b >= 57 && (b >= 66 || a >= 45 && a <= 61 || a >= 76 && a <= 149);
    case 3:
      return b >= 54;
    // Верстаки
    case 4:
      return b >= 58;
    // Конвейер
    case 5:
      return b >= 66 && (b >= 71 || a >= 17 && a <= 119);
    case 6:
      return b >= (a >= 35 && a <= 95 || a >= 116 ? 59 : 56);
    case 7:
      return b >= (a < 31 ? 55 : 49);
    case 8:
      return b >= (a < 44 ? 51 : 49);
    case 9:
      // Архив: края стеллажей, лестницы и стол.
      return b >= 64 && a >= 12 && a <= 148 && (b >= 70 || a >= 36 && a <= 49 || a >= 108 && a <= 125);
    default:
      return false;
  }
}
function floorPoint(u, v) {
  var a = Math.round(u),
    b = Math.round(v);
  if (free(a, b)) return [u, v];
  var best = Infinity,
    point;
  for (var j = 29; j <= 88; j++) {
    if (Math.pow(j - v, 2) >= best) continue;
    for (var i = 4; i <= 156; i++) {
      var dist = Math.pow(i - u, 2) + Math.pow(j - v, 2);
      if (dist < best && free(i, j)) {
        best = dist;
        point = [i, j];
      }
    }
  }
  return point;
}
var queuedWalk;
function go(u, v, f) {
  var _floorPoint5 = floorPoint(u, v);
  var _floorPoint6 = _slicedToArray(_floorPoint5, 2);
  u = _floorPoint6[0];
  v = _floorPoint6[1];
  if (after) {
    queuedWalk = [u, v, f];
    return;
  }
  queuedWalk = null;
  if (!RM) {
    c.classList.add('walking');
    var r = sceneRect();
    var point = el('span', null, 'walk-point');
    point.style.cssText = 'position:fixed;pointer-events:none;z-index:9;border:3px solid #ffe3a0;box-shadow:0 0 0 2px #61372c;border-radius:50%;width:18px;height:18px;left:' + (r.left + u * r.width / 160 - 9) + 'px;top:' + (r.top + v * r.height / 90 - 9) + 'px';
    document.body.append(point);
    setTimeout(function () {
      return point.remove();
    }, 400);
  }
  var start = Math.round(y) * 160 + Math.round(x),
    q = [start],
    prev = new Map([[start, -1]]);
  var end = start,
    best = Infinity;
  for (var j = 0; j < q.length; j++) {
    var n = q[j],
      a = n % 160,
      b = n / 160 | 0,
      m = Math.pow(a - u, 2) + Math.pow(b - v, 2);
    if (m < best) {
      end = n;
      best = m;
    }
    if (!m) break;
    for (var _i16 = 0, _arr1 = [1, -1, 160, -160, 161, 159, -161, -159]; _i16 < _arr1.length; _i16++) {
      var h = _arr1[_i16];
      var w = n + h;
      if (!prev.has(w) && free(w % 160, w / 160 | 0) && free(a, w / 160 | 0) && free(w % 160, b)) {
        prev.set(w, n);
        q.push(w);
      }
    }
  }
  path = [];
  if (RM) {
    x = end % 160;
    y = end / 160 | 0;
    k = x + (x > 143 ? -10 : x < 17 ? 10 : -dir * 10) * (room === 1 ? .59 : 1);
    l = y - 1;
    after = null;
    return f === null || f === void 0 ? void 0 : f();
  }
  for (var _n = end; _n !== start; _n = prev.get(_n)) path.push([_n % 160, _n / 160 | 0]);
  after = f;
}
function spotAt(a, b) {
  if (room === 2 || room === 3 || room === 4 || room === 5 || room === 6 || room === 7 || room === 8) {
    var npc = spots.find(function (o) {
      return o.sprite && onNpc(o, a, b);
    });
    if (npc) return npc;
  }
  if (room !== 5 && room !== 7) {
    if (room === 9 && Math.abs(a - 80) <= 7 && Math.abs(b - 69) <= 2.6) return spots.find(function (o) {
      var _o$item;
      return ((_o$item = o.item) === null || _o$item === void 0 ? void 0 : _o$item.flag) === 'history';
    });
    var item = spots.find(function (o) {
      return o.item && !itemGone(o.item.flag) && Math.abs(a - o.a) <= o.w && Math.abs(b - o.b) <= o.h;
    });
    if (item) return item;
  }
  if (hint) {
    var label = spots.find(function (o) {
      var r = o.labelBox;
      return r && !o.button.hidden && a * 10 >= r.left && a * 10 <= r.left + r.w && b * 10 >= r.top && b * 10 <= r.top + r.h;
    });
    if (label && !label.sprite && label.f !== talkArchivist) return label;
  }
  if (room === 5) return spots.find(function (o) {
    return o.clock ? onClock(a, b) : o.exit && Math.abs(a - o.a) < o.w && Math.abs(b - o.b) < o.h;
  });
  if (room === 0) return spots.find(function (o) {
    return o.areas ? o.areas.some(function (_ref1) {
      var _ref10 = _slicedToArray(_ref1, 4),
        left = _ref10[0],
        top = _ref10[1],
        right = _ref10[2],
        bottom = _ref10[3];
      return a >= left && a <= right && b >= top && b <= bottom;
    }) : o.exit && Math.abs(a - o.a) <= o.w && Math.abs(b - o.b) <= o.h;
  });
  return _toConsumableArray(spots).reverse().find(function (o) {
    return !o.sprite && (!o.item || !itemGone(o.item.flag)) && Math.abs(a - o.a) < o.w && Math.abs(b - o.b) < o.h;
  });
}
function pos(e) {
  var r = sceneRect();
  return [(e.clientX - r.left) * 160 / r.width, (e.clientY - r.top) * 90 / r.height];
}
c.onpointermove = function (e) {
  return c.style.cursor = _callSpread(spotAt, void 0, _toConsumableArray(pos(e))) ? 'pointer' : 'crosshair';
};
var freeClicks = 0;
function walkFree(a, b) {
  if (room === 1) return go(a, b);
  freeClicks = (freeClicks + 1) % 3;
  return go(a, b, freeClicks === 0 ? function () {
    return inspect();
  } : undefined);
}
c.onclick = function (e) {
  var _o$item2;
  if (!s.mode) return mode();
  if (s.end) return protocolScreen();
  if (s.early) return finish(10);
  var _pos = pos(e),
    _pos2 = _slicedToArray(_pos, 2),
    a = _pos2[0],
    b = _pos2[1],
    o = spotAt(a, b);
  if (a < 0 || a > 160 || b < 0 || b > 90) return;
  if (room === 1 && (o === null || o === void 0 || (_o$item2 = o.item) === null || _o$item2 === void 0 ? void 0 : _o$item2.flag) === 'invite') {
    path = [];
    after = null;
    queuedWalk = null;
    return go(o.u, o.v, o.f);
  }
  if (room === 0) {
    path = [];
    after = null;
    queuedWalk = null;
    if (o !== null && o !== void 0 && o.item) return go(o.u, o.v, o.f);
    if (Math.hypot(a - k, b - l + 6) < 4) return talkCube();
    if (o) return go(o.u, o.v, o.f);
    return walkFree(a, b);
  }
  if (room === 9 || room === 2 || room === 3 || room === 4 || room === 5 || room === 6 || room === 7 || room === 8) {
    path = [];
    after = null;
    queuedWalk = null;
  }
  if (Math.hypot(a - k, b - l + 6) < 4) talkCube();else if (o) go(o.u, o.v, o.f);else walkFree(a, b);
};
function nearbyDoor() {
  return spots.find(function (o) {
    if (o.button.hidden) return false;
    if (o.exit) {
      if (room === 7) return Math.abs(x - o.u) <= 5 && y >= o.v - 4;
      return Math.abs(x - o.u) <= 14 && y >= o.v - 3;
    }
    if (o.door === 3) return y < 38 && Math.abs(x - 80) <= 16;
    if (o.door === 5) return y >= 38 && y <= 49 && Math.abs(x - 80) <= 16;
    if (o.door === 9) return Math.hypot(x - o.u, y - o.v) <= 8;
    if (o.door == null) return false;
    return Math.abs(x - o.u) <= 14 && (o.v > 60 ? y >= 84 : y <= 41);
  });
}
onkeydown = function onkeydown(e) {
  var _e$target$closest, _e$target;
  if (bootScreen.open || rotateHint.open || d.open) return;
  var bkBox = document.getElementById('bk');
  if (bkBox && !bkBox.hidden) {
    if (e.key === 'Tab') {
      var stops = _toConsumableArray(bkBox.querySelectorAll('[tabindex="0"],button:not(:disabled),a[href],summary')).filter(function (el) {
        return !el.closest('[inert]') && el.getClientRects().length;
      });
      var first = stops[0],
        _last = stops[stops.length - 1];
      if (!first || !stops.includes(document.activeElement) || document.activeElement === (e.shiftKey ? first : _last)) {
        var _ref11;
        e.preventDefault();
        (_ref11 = e.shiftKey ? _last : first) === null || _ref11 === void 0 || _ref11.focus({
          preventScroll: true
        });
      }
      return;
    }
    if (e.code === 'Escape') {
      if (bkState === 'cover') {
        if (s.mode && !s.end) {
          bkHide();
          enter(s.at || 0);
        }
      } else bookCover();
    }
    return;
  }
  if (!s.mode) return mode();
  held[e.code] = 1;
  if (e.code === 'KeyB') book();
  if (e.code === 'KeyM') mapView();
  if (/^(Arrow(Up|Down|Left|Right)|Key[WASD])$/.test(e.code)) {
    var _document$activeEleme;
    e.preventDefault();
    if ((_document$activeEleme = document.activeElement) !== null && _document$activeEleme !== void 0 && _document$activeEleme.matches('#scene-actions button, header nav button')) document.activeElement.blur();
  }
  if ((e.code === 'KeyE' || e.key === 'Enter' && !((_e$target$closest = (_e$target = e.target).closest) !== null && _e$target$closest !== void 0 && _e$target$closest.call(_e$target, 'button,a,input,summary'))) && !e.repeat) {
    var _document$activeEleme2, _near$sort$;
    e.preventDefault();
    if (((_document$activeEleme2 = document.activeElement) === null || _document$activeEleme2 === void 0 || (_document$activeEleme2 = _document$activeEleme2.parentElement) === null || _document$activeEleme2 === void 0 ? void 0 : _document$activeEleme2.id) === 'scene-actions') return document.activeElement.click();
    if (room === 1) {
      var envelope = spots.find(function (o) {
        var _o$item3;
        return ((_o$item3 = o.item) === null || _o$item3 === void 0 ? void 0 : _o$item3.flag) === 'invite' && !itemGone('invite');
      });
      if (envelope && Math.hypot(x - envelope.u, y - envelope.v) <= 7) {
        path = [];
        after = null;
        queuedWalk = null;
        return envelope.f();
      }
    }
    if (room === 9) {
      path = [];
      after = null;
      queuedWalk = null;
      var _distance = function _distance(o) {
        return Math.hypot(x - o.u, y - o.v);
      };
      var _near = spots.filter(function (o) {
        return o.item && !o.button.hidden && _distance(o) <= 8;
      }).sort(function (a, b) {
        return _distance(a) - _distance(b);
      })[0];
      if (_near) return _near.f();
      var _door = nearbyDoor();
      if (_door) return _door.f();
      return inspect();
    }
    if (room === 0) {
      path = [];
      after = null;
      queuedWalk = null;
      var _distance2 = function _distance2(o) {
        return Math.hypot(x - o.u, y - o.v);
      };
      var _near2 = spots.filter(function (o) {
        return !o.exit && (!o.item || !itemGone(o.item.flag)) && _distance2(o) <= 8;
      }).sort(function (a, b) {
        return _distance2(a) - _distance2(b);
      });
      var item = _near2.find(function (o) {
        return o.item;
      });
      if (item) return item.f();
      var _door2 = nearbyDoor();
      if (_door2) return _door2.f();
      if (cubeReady() && Math.hypot(x - k, y - l) < 12) return talkCube();
      if (_near2.length) return _near2[0].f();
      if (x >= 109 && x <= 151 && y <= 61) return talkChief();
      return inspect();
    }
    var door = nearbyDoor();
    if (door) return door.f();
    if (cubeReady() && Math.hypot(x - k, y - l) < 12) return talkCube();
    var distance = function distance(o) {
      return Math.hypot(x - o.u, y - o.v);
    };
    var near = spots.filter(function (o) {
      return !o.sprite && !o.button.hidden && !o.exit && o.door == null && distance(o) < (room === 2 || room === 5 ? 8 : 12);
    });
    (_near$sort$ = near.sort(function (a, b) {
      return distance(a) - distance(b);
    })[0]) === null || _near$sort$ === void 0 || _near$sort$.f();
  }
};
onkeyup = function onkeyup(e) {
  return delete held[e.code];
};
onblur = function onblur() {
  return held = {};
};

/* ── отрисовка ─────────────────────────────────────────── */
var last = 0;
// Приёмный лоток. Свет падает слева, со стороны камина.
var mailTrayImage;
function mailTray() {
  if (mailTrayImage) return mailTrayImage;
  var img = document.createElement('canvas');
  img.width = 100;
  img.height = 54;
  var g = img.getContext('2d');
  var bar = function bar(x, y, w, h, color) {
    g.fillStyle = color;
    g.fillRect(x, y, w, h);
  };
  var edge = '#341b23',
    bronze = '#95502d',
    gold = '#d38d47',
    light = '#ffda90';
  var seed = 314;
  var rnd = function rnd() {
    return (seed = seed * 16807 % 2147483647) / 2147483647;
  };
  // Рассеянная тень и контакт с полом.
  for (var i = 0; i < 7; i++) bar(4 + i, 42 - i, 96 - i * 3, 10, '#230f231b');
  bar(9, 44, 82, 3, '#25122299');
  for (var _i17 = 0, _arr10 = [13, 78]; _i17 < _arr10.length; _i17++) {
    var _x11 = _arr10[_i17];
    bar(_x11, 43, 9, 4, edge);
    bar(_x11 + 1, 44, 6, 2, bronze);
    bar(_x11 + 2, 44, 2, 1, gold);
  }
  // Тонированное дерево с тонкими горизонтальными волокнами.
  bar(8, 24, 84, 19, edge);
  bar(10, 43, 80, 2, edge);
  var grain = ['#582623', '#6a2c24', '#783324', '#8d4029', '#93442a', '#9e492c', '#96442b', '#8b3825', '#833525', '#823423', '#803525', '#712d22', '#622624', '#492122'];
  grain.forEach(function (tone, i) {
    bar(10, 27 + i, 80, 1, tone);
    for (var j = 0; j < 10; j++) bar(11 + Math.floor(rnd() * 67), 27 + i, 1 + Math.floor(rnd() * 10), 1, j % 2 ? '#ffc57519' : '#35162825');
  });
  bar(10, 27, 4, 14, '#ffb9642b');
  bar(70, 27, 20, 14, '#29122433');
  bar(10, 41, 80, 2, '#612923');
  bar(11, 41, 75, 1, '#ad5831');
  bar(13, 41, 17, 1, '#de8748');
  for (var _i18 = 0, _arr11 = [12, 82]; _i18 < _arr11.length; _i18++) {
    var _x12 = _arr11[_i18];
    bar(_x12, 28, 6, 13, '#512120');
    bar(_x12 + 1, 29, 4, 11, bronze);
    bar(_x12 + 1, 29, 1, 10, gold);
    for (var _i19 = 0, _arr12 = [30, 37]; _i19 < _arr12.length; _i19++) {
      var _y14 = _arr12[_i19];
      bar(_x12 + 2, _y14, 2, 2, edge);
      bar(_x12 + 2, _y14, 2, 1, gold);
      bar(_x12 + 2, _y14, 1, 1, light);
    }
  }
  // Трапециевидная горловина, латунная кромка и свет внутри.
  var well = ['#603029', '#4a2020', '#351923', '#251222', '#281422', '#321623', '#421d23', '#602821', '#833921', '#ab5026', '#d97833', '#efa34b', '#ffc56d'];
  for (var _i20 = 0; _i20 < 18; _i20++) {
    var _x13 = 14 - Math.floor(_i20 / 2),
      _y15 = 7 + _i20;
    bar(_x13, _y15, 100 - 2 * _x13, 1, edge);
    if (_i20 === 0) continue;
    bar(_x13 + 1, _y15, 98 - 2 * _x13, 1, bronze);
    bar(_x13 + 2, _y15, 95 - 2 * _x13, 1, _i20 === 1 ? light : gold);
    bar(_x13 + 4, _y15, 91 - 2 * _x13, 1, bronze);
    if (_i20 < 3) continue;
    bar(_x13 + 5, _y15, 90 - 2 * _x13, 1, edge);
    if (_i20 < 4 || _i20 > 16) continue;
    bar(_x13 + 6, _y15, 88 - 2 * _x13, 1, well[_i20 - 4]);
    bar(_x13 + 7, _y15, 1, 1, '#fdba6433');
    bar(83 - _x13, _y15, 11, 1, '#290e2438');
  }
  for (var _i21 = 0; _i21 < 6; _i21++) bar(40 - _i21 * 3, 18 + _i21, 20 + _i21 * 6, 1, '#ffad4128');
  bar(6, 24, 88, 3, edge);
  bar(7, 24, 86, 2, bronze);
  bar(9, 24, 78, 1, gold);
  bar(11, 24, 30, 1, light);
  bar(18, 24, 8, 1, '#fff2c4');
  for (var _i22 = 0, _arr13 = [[28, 16], [62, 13], [55, 20], [37, 8], [71, 18]]; _i22 < _arr13.length; _i22++) {
    var _arr13$_i = _slicedToArray(_arr13[_i22], 2),
      _x14 = _arr13$_i[0],
      _y16 = _arr13$_i[1];
    bar(_x14 - 1, _y16, 3, 1, '#ffc36693');
    bar(_x14, _y16 - 1, 1, 3, '#ffc36693');
    bar(_x14, _y16, 1, 1, '#fff2bb');
  }
  // Накладная эмблема с сургучной печатью.
  for (var _i23 = 0; _i23 < 3; _i23++) {
    var w = 10 - _i23 * 2;
    for (var _i24 = 0, _arr14 = [41 - w, 59]; _i24 < _arr14.length; _i24++) {
      var _x15 = _arr14[_i24];
      bar(_x15, 30 + _i23 * 2, w, 2, '#512120');
      bar(_x15, 30 + _i23 * 2, w, 1, _i23 ? bronze : gold);
      bar(_x15 + 1, 30 + _i23 * 2, 3, 1, _i23 ? gold : light);
    }
  }
  bar(40, 27, 20, 14, edge);
  bar(41, 28, 18, 12, bronze);
  bar(42, 29, 16, 10, '#e2a961');
  bar(43, 29, 14, 8, '#f6d396');
  for (var _i25 = 0; _i25 < 7; _i25++) {
    bar(43 + _i25, 29 + _i25, 1, 1, bronze);
    bar(56 - _i25, 29 + _i25, 1, 1, bronze);
    if (_i25 < 4) {
      bar(43 + _i25, 37 - _i25, 1, 1, '#bd7842');
      bar(56 - _i25, 37 - _i25, 1, 1, '#bd7842');
    }
  }
  bar(48, 32, 4, 6, '#802023');
  bar(47, 33, 6, 4, '#932022');
  bar(48, 33, 4, 3, '#ce3127');
  bar(49, 33, 2, 1, '#ff9460');
  return mailTrayImage = img;
}
function draw(t) {
  var _bkEl;
  requestAnimationFrame(draw);
  if (window.YandexBridge.isPaused()) {
    last = t;
    return;
  }
  if (((_bkEl = bkEl()) === null || _bkEl === void 0 ? void 0 : _bkEl.hidden) === false) {
    last = t;
    return;
  }
  var dt = Math.min(.05, (t - last) / 1000);
  last = t;
  var a = ctx,
    g = room === 1,
    z = g ? .59 : 1;
  var oldX = x,
    oldY = y;
  var moving = false;
  if (!d.open && !rotateHint.open) {
    var dx = (held.KeyD || held.ArrowRight || 0) - (held.KeyA || held.ArrowLeft || 0);
    var dy = (held.KeyS || held.ArrowDown || 0) - (held.KeyW || held.ArrowUp || 0);
    var speed = dt * 38;
    if (dx || dy) {
      path = [];
      after = null;
      queuedWalk = null;
      var u = x + dx * speed,
        _v3 = y + dy * speed;
      if (free(Math.round(u), Math.round(y))) x = u;
      if (free(Math.round(x), Math.round(_v3))) y = _v3;
      if (dx) dir = dx;
      moving = true;
    } else while (path.length && speed > 0) {
      var _path$at = path.at(-1),
        _path$at2 = _slicedToArray(_path$at, 2),
        _u2 = _path$at2[0],
        _v4 = _path$at2[1],
        r = Math.hypot(_u2 - x, _v4 - y);
      if (Math.abs(_u2 - x) > .1) dir = Math.sign(_u2 - x);
      moving = true;
      if (r <= speed) {
        x = _u2;
        y = _v4;
        speed -= r;
        path.pop();
      } else {
        x += (_u2 - x) * speed / r;
        y += (_v4 - y) * speed / r;
        speed = 0;
      }
    }
    if (!path.length && !after && queuedWalk && !dx && !dy) go.apply(void 0, _toConsumableArray(queuedWalk));
    if (!path.length) c.classList.remove('walking');
    if (!path.length && after) {
      var f = after;
      after = null;
      f();
      return;
    }
  }
  footsteps(Math.hypot(x - oldX, y - oldY));
  k += (x + (x > 143 ? -10 : x < 17 ? 10 : -dir * 10) * z - k) * dt * 6;
  l += (y - 1 - l) * dt * 6;
  a.drawImage(room < 2 ? art[room] : art[room + 1], 0, 0, 1600, 900);
  if (g && !RM) {
    a.fillStyle = '#fffC';
    for (var i = 0; i < 170; i++) a.fillRect((i * 293 + 30 * Math.sin(t / 1200 + i)) % 1600, (i * 121 + t * (.025 + i % 4 * .012)) % 900, 4, 4);
    for (var _i26 = 0; _i26 < 9; _i26++) {
      a.fillStyle = '#fff3';
      a.beginPath();
      a.arc(1280 + Math.sin(_i26 + t / 900) * 10, 60 - (t / 60 + _i26 * 8) % 70, 8 + _i26, 0, 7);
      a.fill();
    }
  }
  function light(x, y, r) {
    var h = a.createRadialGradient(x, y, 0, x, y, r);
    h.addColorStop(0, '#ffcf62aa');
    h.addColorStop(1, '#ffa12000');
    a.fillStyle = h;
    a.fillRect(x - r, y - r, r * 2, r * 2);
  }
  BuroFX.back(a, room, t, dt, RM);
  if (g) for (var j = 0; j < 10; j++) light(800 + Math.sin(j * 4) * j * 6, 450 + j * 11, 18 + (RM ? 0 : 10 * Math.sin(t / 300 + j)));
  if (path.length) {
    a.strokeStyle = '#fff3aa';
    a.lineWidth = 4;
    a.beginPath();
    a.arc(path[0][0] * 10, path[0][1] * 10, 13, 0, 7);
    a.stroke();
  }
  function sprite(u, v, bot) {
    a.save();
    a.translate(u * 10, v * 10);
    a.scale((bot ? 1 : dir) * z, z);
    a.fillStyle = '#21163166';
    a.beginPath();
    a.ellipse(0, 0, bot ? 29 : 42, 9, 0, 0, 7);
    a.fill();
    if (bot && boxed()) {
      a.imageSmoothingEnabled = false;
      a.translate(0, RM ? 0 : Math.round(5 * Math.sin(t / 300)));
      // Нижняя часть штатной платформы Кубика, без рук и корпуса.
      a.drawImage(art[2], 1036, 682, 310, 220, -31, -49, 62, 44);
      a.drawImage(wrappedCube(), -48, -118, 96, 84);
    } else if (bot) a.drawImage(art[2], 930, 315, 553, 610, -42, -110 + 6 * Math.sin(t / 300), 84, 93);else a.drawImage(art[2], 0, 10, 850, 980, -65, -154 * (1 + (moving ? 0 : BuroFX.breath(t, 3, RM))) - (moving && !RM ? Math.abs(Math.sin(t / 85)) * 8 : 0), 130, 154 * (1 + (moving ? 0 : BuroFX.breath(t, 3, RM))));
    a.restore();
  }
  // Персонажи окружения: прозрачные full-body PNG, привязанные к полу локации.
  var _iterator26 = _createForOfIteratorHelper(NPC_PLACEMENT[room] || []),
    _step26;
  try {
    var _loop12 = function _loop12() {
        var _step26$value = _slicedToArray(_step26.value, 4),
          key = _step26$value[0],
          u = _step26$value[1],
          v = _step26$value[2],
          size = _step26$value[3];
        if (key === 'square_traveller' && (s.invite || s.invite2)) return 0; // continue
        var im = npcImages[key];
        if (!im || !im.complete || !im.naturalWidth) return 0; // continue
        var _ref12 = bounds[key] || [0, im.naturalHeight],
          _ref13 = _slicedToArray(_ref12, 2),
          top = _ref13[0],
          bottom = _ref13[1];
        var h = 154 * z * size,
          w = h * im.naturalWidth / (bottom - top);
        a.fillStyle = '#21163155';
        a.beginPath();
        a.ellipse(u * 10, v * 10 - 2, w * .34, 7 * z, 0, 0, 7);
        a.fill();
        var mirrorNpc = room === 4 && key === 'p09_felix' || room === 6 && key === 'p07_fox' || room === 7 && key === 'p15_courier' || room === 8 && (key === 'p14_confectioner' || key === 'square_traveller');
        if (mirrorNpc) {
          a.save();
          a.translate(2 * u * 10, 0);
          a.scale(-1, 1);
        }
        var br = BuroFX.breath(t, u, RM);
        if (room === 2 || room === 3 || room === 4 || room === 5 || room === 6 || room === 7 || room === 8) {
          var npc = spots.find(function (o) {
            return o.sprite === key;
          });
          if (npc) npc.breath = br;
        }
        a.save();
        a.translate(u * 10, v * 10);
        a.scale(1 - br * .5, 1 + br);
        a.translate(-u * 10, -v * 10);
        a.drawImage(im, 0, top, im.naturalWidth, bottom - top, u * 10 - w / 2, v * 10 - h, w, h);
        a.restore();
        if (mirrorNpc) a.restore();
      },
      _ret3;
    for (_iterator26.s(); !(_step26 = _iterator26.n()).done;) {
      _ret3 = _loop12();
      if (_ret3 === 0) continue;
    }
  } catch (err) {
    _iterator26.e(err);
  } finally {
    _iterator26.f();
  }
  if (room === 7) {
    a.save();
    a.imageSmoothingEnabled = false;
    a.drawImage(mailTray(), 1210, 416, 200, 108);
    a.restore();
  }
  var _iterator27 = _createForOfIteratorHelper(spots),
    _step27;
  try {
    for (_iterator27.s(); !(_step27 = _iterator27.n()).done;) {
      var o = _step27.value;
      if (o.item && !itemGone(o.item.flag)) {
        if (room === 9 && o.item.flag === 'history') continue; // Том уже раскрыт на столе.
        var it = o.item,
          cx = o.a * 10,
          cy = o.b * 10,
          scale = z;
        var size = (propSizes[it.flag] || 42) * scale;
        BuroFX.glint(a, cx, cy, size, t, RM);
        a.save();
        a.imageSmoothingEnabled = false;
        a.shadowColor = '#211631dd';
        a.shadowBlur = 5 * scale;
        a.shadowOffsetY = (room === 2 ? 1 : 3) * scale;
        var propHeight = room === 9 ? size * .45 : room === 2 ? size * (it.flag === 'support' ? .72 : 1) : it.flag === 'post' ? size * .46 : it.flag === 'terms' ? size * .52 : it.flag === 'proof' ? size * .68 : room === 3 && it.flag === 'card' ? size * .48 : room === 4 && it.flag === 'refusal' ? size * .6 : room === 8 ? size * candyPropRatio(it.flag) : size;
        var poster = it.flag === 'plan' || it.flag === 'minutes';
        if (poster) {
          a.fillStyle = '#482a21';
          a.fillRect(cx - 26, cy - 26, 52, 52);
          a.shadowColor = 'transparent';
          a.fillStyle = '#b47843';
          a.fillRect(cx - 24, cy - 24, 48, 48);
        }
        a.drawImage(prop(it.sceneIcon || it.flag), cx - size / 2, cy - propHeight / 2, size, propHeight);
        if (poster) {
          for (var _i27 = 0, _arr15 = [-18, 18]; _i27 < _arr15.length; _i27++) {
            var _dx = _arr15[_i27];
            a.fillStyle = '#51291c';
            a.fillRect(cx + _dx - 4, cy - 23, 8, 8);
            a.fillStyle = '#ffda83';
            a.fillRect(cx + _dx - 3, cy - 22, 5, 5);
          }
        }
        a.restore();
        BuroFX.twinkle(a, cx, cy, size, t, RM);
      }
    }
  } catch (err) {
    _iterator27.e(err);
  } finally {
    _iterator27.f();
  }
  sprite(x, y, false);
  sprite(k, l, true);
  BuroFX.front(a, room, t, dt, RM);
  a.font = '700 ' + labelPx + 'px Handjet, "Courier New", monospace';
  a.textAlign = 'center';
  if (hint) {
    var labels = spots;
    var occupied = [],
      pad = labelPx * 1.4;
    var _iterator28 = _createForOfIteratorHelper(labels),
      _step28;
    try {
      var _loop11 = function _loop11() {
          var _o$labelX, _o$npcLabelY;
          var o = _step28.value;
          if (o.item && itemGone(o.item.flag)) return 0; // continue
          var txt = o.t;
          if (!txt) return 0; // continue
          var w = Math.min(1580, Math.ceil(a.measureText(txt).width) + pad),
            u = Math.max(w / 2 + 8, Math.min(1592 - w / 2, o.labelLeft != null ? o.labelLeft + w / 2 : (_o$labelX = o.labelX) !== null && _o$labelX !== void 0 ? _o$labelX : o.a * 10)),
            v = o.clock ? 65 : (_o$npcLabelY = o.npcLabelY) !== null && _o$npcLabelY !== void 0 ? _o$npcLabelY : o.b * 10 - (o.foxLabel ? 102 : o.item ? room === 9 && o.item.flag === 'history' ? 86 : room === 2 && o.item.flag === 'minutes' ? 60 : 62 : o.nameOnly || o.t === "Старый год" ? 96 : 0);
          var left = Math.round(u - w / 2);
          var anchorTop = Math.max(5, Math.min(890 - pad, v - pad / 2));
          var candidates = [anchorTop];
          for (var step = 1; step <= 2; step++) {
            var shift = step * (pad + 4);
            if (anchorTop - shift >= 5) candidates.push(anchorTop - shift);
            if (anchorTop + shift + pad <= 895) candidates.push(anchorTop + shift);
          }
          var overlapsAt = function overlapsAt(y) {
            return occupied.filter(function (r) {
              return left < r.left + r.w + 5 && left + w + 5 > r.left && y < r.top + r.h + 4 && y + pad + 4 > r.top;
            }).length;
          };
          var top = candidates.reduce(function (best, y) {
            var score = overlapsAt(y) * 1000 + Math.abs(y - anchorTop);
            return score < best.score ? {
              y: y,
              score: score
            } : best;
          }, {
            y: anchorTop,
            score: Infinity
          }).y;
          var mid = top + pad / 2;
          occupied.push({
            left: left,
            top: top,
            w: w,
            h: pad
          });
          if (o.button) o.labelBox = {
            left: left,
            top: top,
            w: w,
            h: pad
          };
          a.fillStyle = '#502637';
          a.beginPath();
          a.roundRect(left, top + pad * .14, w, pad, pad * .15);
          a.fill();
          a.fillStyle = '#743e2b';
          a.beginPath();
          a.roundRect(left, top, w, pad, pad * .15);
          a.fill();
          a.fillStyle = '#ffedc2';
          a.beginPath();
          a.roundRect(left + 2, top + 2, w - 4, pad - 4, pad * .12);
          a.fill();
          a.fillStyle = '#fff9dd';
          a.fillRect(left + 5, top + 3, w - 10, 2);
          a.fillStyle = '#752834';
          a.beginPath();
          a.arc(left + 4, mid, 11, 0, 2 * Math.PI);
          a.fill();
          a.fillStyle = '#b54242';
          a.beginPath();
          a.arc(left + 4, mid - 1, 8, 0, 2 * Math.PI);
          a.fill();
          a.fillStyle = '#e4b369';
          a.fillRect(left + 1, mid - 4, 6, 6);
          a.fillStyle = '#391e27';
          a.fillText(txt, u, mid + labelPx * .31, w - pad * .65);
        },
        _ret2;
      for (_iterator28.s(); !(_step28 = _iterator28.n()).done;) {
        _ret2 = _loop11();
        if (_ret2 === 0) continue;
      }
    } catch (err) {
      _iterator28.e(err);
    } finally {
      _iterator28.f();
    }
  }
  var msg = headerTask();
  if (taskEl.textContent !== msg) taskEl.textContent = msg;
}

// Головоломки дела 31/12. Состояние каждого уровня хранится отдельно.
var puzzles = function () {
  var MAPS = [[[["..M..P", "....#.", "M.....", "...X..", "M..#..", "S....."], "↑↑↑↑↑ →→→→→"], [["M....P", "M.M...", "#.....", "......", "...#.X", "S....."], "↑↑→↑ ↑←↑→ →↓→↑ →→"], [[".MM..P", "#....M", ".#....", "......", "......", "S...X."], "↑↑→→ ↑↑←↑ →→→↓ →↑"], [["..M..P", "....#.", "......", "...M..", "M...X.", "S..#.."], "↑↑↑↑ ↑→→→ ↓↓↓→ ↑→↑↑"], [["#.M..P", "......", "..M.#.", "......", "...M..", "S...X."], "↑↑↑→ →↓↓→ ↑↑↑← ↑→→→"]], [[[".....P", ".M#X..", "MX##.X", "..>..M", "X.....", "S....."], "→→→→ ↑→↑ ←←↓ ←←↑← ↑↑→↑ →→→→"], [["#.X..P", ".MX.X#", "....X.", ".....M", "M>..#.", "S....."], "↑↑↑↑ →↓→↓ ↓→↓→ →↑↑← ←↑↑↑ →→"], [[".#..#P", ".X...M", "...X.#", "...M>.", "..M.X.", "SX...."], "↑↑↑→ ↓↓→→ ↑←↑↑ ↑→↓→ →↑"], [[".X..XP", "...X..", "#.#..X", "#M....", "M.....", "S>...M"], "↑→↑→ →↓→↓ →↑↑← ↑↑→↑"], [["#.XX.P", ".#....", ".X...X", ".....M", ".M.#..", "SM>..."], "↑↑→→ ↓←↓→ →↑→↑ ←↑↑↑ →"]], [[["X......XP", "#...X.^..", ".X>.....#", ">.#...#..", "^...X.X.#", "#X..#X.M.", "....#X.#.", "###..v.Mv", "S.M.X...."], "→→→↑ →→→→ ↑←↑↑ →↑↑↑↑ →↑"], [[">...#.#.P", "##.Xv^.X.", ".#XX..X..", "#X#..#..X", "....^..X.", "#....MX#.", "...#.M>.#", ".......v.", "S....MX.."], "↑↑→↑ ↑→→↓ →↓↓↓ →↑↑↑ ↑→↑→ ↑→↑↑"], [["..vX#.X.P", "#...X>...", "...^#X...", ".X#.#.X..", "..M.#.#..", "X#^M.v...", "X..XX....", ">....##..", "S#...#..M"], "↑↑→↑ →↓→→ →↑→↓ ↓↓→↑ ↑↑↑↑ ↑↑↑"], [[".#.#....P", "X..#.>...", "X.v#>....", "...##M#..", "...X...M.", "XX...X...", "..##XX^.#", "...v.X..#", "SX..M.^#."], "↑↑→↓ →→→→ →↑↑← ↑↑↑↑ →↓↓↓ ↓→↑↑ ↑↑"], [["#...X.X#P", ".X..vX...", "M....v...", "...M..#^.", ".#.X..>.^", "#X#...XXX", ".X#.>.#.#", ".....M...", "S..#.##.."], "↑→→→ →→↑↑ ←↑↑← ←←←↑ →→↑↑ →↓→→ ↓→↑↑ →↑"]]];
  var WIND = {
    '>': [0, 1],
    '<': [0, -1],
    '^': [-1, 0],
    'v': [1, 0]
  };
  var AP = [{
    names: ['Левый ящик', 'Средний ящик', 'Правый ящик'],
    notes: ['Документ у меня.', 'Документ у меня.', 'Документ в левом ящике.'],
    ans: 2,
    story: 'Архивариус: «Сегодня помощники решили пошутить, и все записки врут.»',
    rule: 'Все три записки ложные.',
    win: 'Записки врут, значит документа нет ни слева, ни посередине. Он справа.'
  }, {
    names: ['Левый ящик', 'Средний ящик', 'Правый ящик'],
    notes: ['Документ в среднем ящике.', 'Документа в левом ящике нет.', 'Документа в среднем ящике нет.'],
    ans: 0,
    story: 'Архивариус: «Записки оставляли три моих помощника. Один из них всегда говорит правду. К сожалению, я забыл, который.»',
    rule: 'Из трёх записок одна верна, а две ложны.',
    win: 'Левая записка ложна, средняя ложна, верна только правая.'
  }, {
    names: ['Ящик №1', 'Ящик №2', 'Ящик №3', 'Ящик №4', 'Ящик №5', 'Ящик №6', 'Ящик №7'],
    notes: ['Номер нужного ящика нечётный.', 'Из записок №3 и №7 верна ровно одна.', 'Записки №2 и №5 либо обе верны, либо обе ложны.', 'Записка №7 верна.', 'Документ в ящике №3 или №4.', 'Документ не в ящике №1.', 'Записка №5 ложна.'],
    ans: 2,
    story: 'Архивариус: «Эти семь записок писали по очереди. Некоторые ссылаются друг на друга, и я уже сам запутался.»',
    rule: 'Из семи записок ровно три верны, а четыре ложны. Некоторые записки говорят о других записках.',
    win: 'Верны ровно записки №1, №5 и №6, остальные четыре ложны. Другого расположения документа с тремя верными записками не существует.'
  }];
  var archiveVariants = [[{
    "tip": "Если документ в левом ящике, число верных записок будет равно 2."
  }, {
    "notes": ["Документ в среднем ящике.", "Документ в правом ящике.", "Документ в среднем ящике."],
    "ans": 0,
    "tip": "Если документ в среднем ящике, число верных записок будет равно 2.",
    "win": "Только в этом случае все три записки ложны."
  }, {
    "notes": ["Документ в правом ящике.", "Документ в левом ящике.", "Документ в левом ящике."],
    "ans": 1,
    "tip": "Если документ в правом ящике, число верных записок будет равно 1.",
    "win": "Только в этом случае все три записки ложны."
  }, {
    "notes": ["Документ в среднем ящике.", "Документ в левом ящике.", "Документ в среднем ящике."],
    "ans": 2,
    "tip": "Если документ в левом ящике, число верных записок будет равно 1.",
    "win": "Только в этом случае все три записки ложны."
  }, {
    "notes": ["Документ в правом ящике.", "Документ в правом ящике.", "Документ в среднем ящике."],
    "ans": 0,
    "tip": "Если документ в среднем ящике, число верных записок будет равно 1.",
    "win": "Только в этом случае все три записки ложны."
  }], [{
    "tip": "Если документ в среднем ящике, число верных записок будет равно 2."
  }, {
    "notes": ["Документа нет в среднем ящике.", "Документа нет в среднем ящике.", "Документ в среднем ящике."],
    "ans": 1,
    "tip": "Если документ в правом ящике, число верных записок будет равно 2.",
    "win": "Верна только записка на правом ящике."
  }, {
    "notes": ["Документ в левом ящике.", "Документа нет в левом ящике.", "Документа нет в правом ящике."],
    "ans": 2,
    "tip": "Если документ в левом ящике, число верных записок будет равно 2.",
    "win": "Верна только записка на среднем ящике."
  }, {
    "notes": ["Документа нет в левом ящике.", "Документ в правом ящике.", "Документа нет в правом ящике."],
    "ans": 0,
    "tip": "Если документ в среднем ящике, число верных записок будет равно 2.",
    "win": "Верна только записка на правом ящике."
  }, {
    "notes": ["Документ в правом ящике.", "Документа нет в правом ящике.", "Документа нет в среднем ящике."],
    "ans": 1,
    "tip": "Если документ в правом ящике, число верных записок будет равно 2.",
    "win": "Верна только записка на среднем ящике."
  }], [{
    "tip": "Сравните записки №5 и №7. Что это говорит о записке №4?"
  }, {
    "notes": ["Номер нужного ящика чётный.", "Номер нужного ящика меньше 3.", "Документ в ящике №2 или №4.", "Документа нет ни в ящике №3, ни в ящике №7.", "Из записок №3 и №2 верна ровно одна.", "Записки №4 и №5 либо обе верны, либо обе ложны.", "Хотя бы одна из записок №4 и №6 верна."],
    "ans": 5,
    "win": "Верны только записки №1, №4, №7.",
    "tip": "Проверьте вариант, где верны только записки №1, №4, №7."
  }, {
    "notes": ["Номер нужного ящика чётный.", "Номер нужного ящика меньше 5.", "Документ в ящике №2 или №5.", "Документа нет ни в ящике №1, ни в ящике №7.", "Из записок №1 и №4 верна ровно одна.", "Записки №3 и №5 либо обе верны, либо обе ложны.", "Хотя бы одна из записок №5 и №6 верна."],
    "ans": 0,
    "win": "Верны только записки №2, №6, №7.",
    "tip": "Проверьте вариант, где верны только записки №2, №6, №7."
  }, {
    "notes": ["Номер нужного ящика чётный.", "Номер нужного ящика меньше 4.", "Документ в ящике №3 или №7.", "Документа нет ни в ящике №4, ни в ящике №6.", "Из записок №3 и №2 верна ровно одна.", "Записки №1 и №5 либо обе верны, либо обе ложны.", "Хотя бы одна из записок №4 и №5 верна."],
    "ans": 4,
    "win": "Верны только записки №4, №6, №7.",
    "tip": "Проверьте вариант, где верны только записки №4, №6, №7."
  }, {
    "notes": ["Номер нужного ящика чётный.", "Номер нужного ящика меньше 2.", "Документ в ящике №2 или №4.", "Документа нет ни в ящике №4, ни в ящике №5.", "Из записок №1 и №4 верна ровно одна.", "Записки №3 и №2 либо обе верны, либо обе ложны.", "Хотя бы одна из записок №6 и №5 верна."],
    "ans": 1,
    "win": "Верны только записки №1, №3, №4.",
    "tip": "Проверьте вариант, где верны только записки №1, №3, №4."
  }]];
  var JOKES = ['Заявление на перенос понедельника.', 'Справка об отсутствии справки.', 'Протокол заседания, которое не состоялось.'];
  var ORD = [{
    t: 'Упаковать пустоту. На столе открытая пустая коробка.',
    a: ['Закрыть коробку', 'Положить внутрь открытку', 'Сложить коробку пополам', 'Набить коробку стружкой'],
    s: [0],
    h: 'Коробка должна остаться пустой.',
    win: 'Коробка закрыта. Внутри ничего нет.'
  }, {
    t: 'Упаковать маленькую коробку в большую. Маленькая уже закрыта, большая открыта.',
    a: ['Открыть маленькую коробку', 'Положить маленькую коробку в большую', 'Закрыть большую коробку', 'Снять дно большой коробки'],
    s: [1, 2],
    h: 'Маленькую коробку не открывайте. Обе коробки должны быть закрыты.',
    win: 'Маленькая коробка внутри большой. Обе закрыты.'
  }, {
    t: 'Упаковать воздух без коробки. Под рукой только пустой воздушный шарик.',
    a: ['Наполнить шарик водой', 'Надуть шарик', 'Завязать горлышко', 'Выпустить воздух'],
    s: [1, 2],
    h: 'Если завязать горлышко слишком рано, воздух не попадёт внутрь.',
    win: 'Шарик надут и крепко завязан.'
  }, {
    t: 'Упаковать книгу в коробку с крышкой. Коробка пока лежит на столе в разобранном виде.',
    a: ['Разобрать коробку', 'Собрать коробку', 'Положить книгу внутрь', 'Закрыть крышку'],
    s: [1, 2, 3],
    h: 'Сначала у коробки должны появиться дно и стенки.',
    win: 'Книга внутри, крышка закрыта.'
  }, {
    t: 'Упаковать тишину. В открытой коробке лежит звонкий колокольчик.',
    a: ['Вынуть колокольчик', 'Закрыть коробку', 'Встряхнуть коробку', 'Добавить бубенец'],
    s: [0, 1],
    h: 'Посылка должна молчать, даже если её тряхнут.',
    win: 'Колокольчик остался снаружи. В закрытой коробке тихо.'
  }, {
    t: 'Положить в посылку снеговику белый снежок, который не растает в тепле.',
    a: ['Положить шарик из ваты', 'Положить снежок из сугроба', 'Положить ледяной шарик', 'Положить красный помпон'],
    s: [0],
    h: 'Что похоже на снег, но не тает?',
    win: 'Ватный снежок доедет даже до Тулы.'
  }, {
    t: 'Спрятать подарок в прозрачной коробке. Снаружи никто не должен увидеть, что внутри.',
    a: ['Завернуть подарок на столе в плотную бумагу', 'Положить подарок в коробку', 'Завернуть подарок в прозрачную плёнку', 'Снять обёртку'],
    s: [0, 1],
    h: 'Заверните сам подарок, пока он ещё снаружи.',
    win: 'Коробка прозрачная, а сюрприз остался тайной.'
  }, {
    t: 'Уместить письмо в конверт вдвое короче листа. Сохранить весь текст.',
    a: ['Сложить лист пополам', 'Вложить письмо в конверт', 'Отрезать нижнюю половину листа', 'Вложить чистый лист'],
    s: [0, 1],
    h: 'Лист можно сделать короче без ножниц.',
    win: 'Письмо в конверте. Ни строчки не пропало.'
  }, {
    t: 'Упаковать стеклянный ёлочный шар. Он не должен касаться дна коробки.',
    a: ['Выстелить дно стружкой', 'Положить шар в коробку', 'Высыпать стружку из коробки', 'Приклеить шар ко дну'],
    s: [0, 1],
    h: 'Когда шар окажется в коробке, под ним уже должна быть мягкая подстилка.',
    win: 'Шар лежит на мягкой стружке.'
  }, {
    t: 'Обе варежки уже в посылке. Соединить их так, чтобы одну нельзя было потерять.',
    a: ['Связать варежки за петельки', 'Завязать каждую петельку отдельно', 'Разложить варежки по разным углам', 'Срезать петельки'],
    s: [0],
    h: 'Нужен общий узел для двух петелек.',
    win: 'Варежки связаны и останутся парой.'
  }];
  // Why each action fails when chosen out of turn, in button data order.
  var orderReasons = [['', 'С открыткой внутри коробка уже не пустая.', 'Сложенная коробка не закрыта и не держит форму.', 'Стружка займёт место пустоты.'], ['Маленькая коробка уже закрыта. В списке нет действия, чтобы закрыть её снова.', 'Сначала проверьте, открыта ли большая коробка.', 'Через закрытую крышку маленькая коробка не пройдёт.', 'Без дна маленькая коробка выпадет.'], ['Для воздуха в шарике должно остаться место. Вода в заказ не входит.', '', 'Через завязанное горлышко шарик не надуть.', 'Если выпустить воздух, в шарике нечего будет отправлять.'], ['Коробка нужна в собранном виде, иначе она не удержит книгу.', '', 'У разобранной коробки ещё нет дна и стенок. Книгу пока некуда положить.', 'Крышку можно закрыть только после того, как книга окажется внутри.'], ['', 'Колокольчик останется внутри и зазвенит в дороге.', 'Встряхивание не устраняет источник звона.', 'Бубенец тоже звенит в дороге.'], ['', 'В тепле настоящий снег растает.', 'Лёд в тепле превратится в воду.', 'Помпон не растает, но снеговик просил белый снежок.'], ['', 'Через стенки будет видно подарок. Завернуть его на столе нужно до упаковки.', 'Сквозь прозрачную плёнку подарок всё равно видно.', 'Без обёртки подарок будет виден через стенки.'], ['', 'Развёрнутый лист вдвое длиннее конверта и целиком не войдёт.', 'Вместе с половиной листа пропадёт часть текста.', 'На чистом листе нет письма.'], ['', 'Шар сразу коснётся дна. Если насыпать стружку потом, она окажется сверху.', 'Без стружки между стеклом и дном не останется мягкой прослойки.', 'Приклеенный шар будет касаться дна.'], ['', 'Два отдельных узла не соединят варежки.', 'В разных углах варежки по-прежнему не связаны.', 'Без петелек варежки нечем соединить.']];
  function packingError(order, steps, answer, labels) {
    var j = 0;
    while (j < steps.length && steps[j] === answer[j]) j++;
    var action = steps[j],
      expected = answer[j],
      stamp = order.a.length;
    if (action == null) {
      if (expected === stamp) return 'Упаковка готова, но без наклейки «ГОСТ» автомат её не примет.';
      var unfinished = ['', 'Маленькая коробка внутри, но большая ещё открыта.', 'Если не завязать горлышко, воздух выйдет.', j === 1 ? 'Коробка собрана, но книга ещё на столе.' : 'Книга внутри, но крышка ещё открыта.', 'Колокольчик убрали, но коробка ещё открыта.', '', 'Подарок завёрнут, но остался на столе.', 'Письмо сложено, но ещё не в конверте.', 'Подстилка готова, но шар ещё снаружи.', ''];
      return unfinished[ORD.indexOf(order)] + ' Следующий шаг – «' + labels[expected] + '».';
    }
    var prefix = 'Шаг ' + (j + 1) + ' «' + labels[action] + '». ';
    if (expected == null) return prefix + 'Заказ уже выполнен. Уберите действия после последнего нужного шага.';
    if (action === stamp) return prefix + 'Наклейка подтверждает готовность заказа. Сначала закончите упаковку.';
    if (expected === stamp) return prefix + 'Упаковка уже готова. Осталось только наклеить «ГОСТ».';
    if (action > stamp) return prefix + 'Это лишнее действие. Автомат принимает только необходимые шаги. ' + order.h;
    return prefix + (orderReasons[ORD.indexOf(order)][action] || order.h);
  }
  var batches = [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 0, 1], [2, 3, 4, 5], [6, 7, 8, 9]];
  var EXTRA = ['Наклеить наклейку «ГОСТ»', 'Позвать Кубика', 'Пересчитать наклейки', 'Обмотать коробку лентой', 'Нажать красную кнопку', 'Выключить свет'],
    FN = [2, 4, 4];
  var BM = [{
    len: [2, 3, 4],
    ms: 800,
    replay: 1,
    restart: 0,
    nb: 3,
    rev: 0
  }, {
    len: [3, 5, 7],
    ms: 450,
    replay: 1,
    restart: 0,
    nb: 5,
    rev: 0
  }, {
    len: [4, 6, 8, 10],
    ms: 260,
    replay: 0,
    restart: 1,
    nb: 5,
    rev: 1
  }];
  var titles = {
    post: 'Голубиная почта',
    hand: 'Свидетели противоречат',
    refusal: 'Упаковка по ГОСТу',
    talk: 'Мелодия полуночи'
  };
  var levels = ['Лёгкий', 'Средний', 'Сложный'];
  var intros = {
    post: 'Голубь: «Декабрьский журнал в центральном отделении. Покажите моему сменщику дорогу за выпиской. Ему надо ещё забрать письма из трёх ящиков».',
    hand: 'Архивариус: «Допуск вижу. Осталось найти образец подписи. Помощники разложили документы и оставили записки».',
    refusal: 'Феликс: «Положил журнал отказов на конвейер, пока искал очки. Теперь автомат выдаст его только после последнего заказа. Выручите?»',
    talk: 'Табличка у двери: «Повторите мелодию, и вас услышат. Стучать бесполезно. Толщина стен – два метра».'
  };
  var wins = {
    post: 'Голубь: «Уже вернулся? Я даже чай налить не успел! Вот выписка из журнала».',
    hand: 'Архивариус: «А вот и образец. Давайте сюда письмо».',
    refusal: 'Феликс: «Успели! В прошлый раз журнал уехал в Тулу».',
    talk: 'За дверью послышались шаги. «Заходите! Простите за звонок. Я сам обычно пользуюсь ключом».'
  };
  function selectLevel(current, choose, back) {
    var selected = current;
    var row = el('div', null, 'btns pz-levels');
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', 'Уровень сложности');
    var buttons = levels.map(function (name, i) {
      var b = button(name, function () {
        return select(i);
      });
      var stars = el('span', null, 'level-stars');
      stars.setAttribute('aria-hidden', 'true');
      for (var n = 0; n <= i; n++) stars.append(el('i'));
      b.prepend(stars);
      return b;
    });
    function select(i) {
      selected = i;
      buttons.forEach(function (b, j) {
        b.classList.toggle('primary', j === i);
        b.setAttribute('aria-pressed', String(j === i));
      });
      confirm.disabled = i == null;
    }
    row.append.apply(row, _toConsumableArray(buttons));
    show(current == null ? 'Сложность головоломок' : 'Сменить сложность', [el('p', 'Чтобы сменить сложность во время игры, попросите Кубика. Пройденные задания сохранятся.'), row], [['Назад', back], [current == null ? 'Начать' : 'Применить', function () {
      return choose(selected);
    }, true]]);
    d.classList.add('pz-picker');
    var confirm = d.querySelector('.dlg-panel > .btns .primary');
    select(current !== null && current !== void 0 ? current : 1);
  }
  function settings(back) {
    var _s$difficulty;
    selectLevel((_s$difficulty = s.difficulty) !== null && _s$difficulty !== void 0 ? _s$difficulty : 1, function (level) {
      s.difficulty = level;
      save();
      back();
    }, back);
  }
  function button(text, fn) {
    var cls = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    var b = el('button', text, 'pz-btn ' + cls);
    b.type = 'button';
    b.onclick = fn;
    return b;
  }
  // Маленькие спрайты рисуются на сетке без сглаживания.
  var sprites = {
    bird: ['             kkkyk', '           krrryrrk', '          krppprrrrk', '         kyyyyyyyyyk', '        kkkkkkkkkkkkk', '          kggwwwkkwkoo', '    kk   kgwwwwwkkwkyyo', '   kwwk  kgwwwwwwwgk', '  kgwwgkkbbagwwwggk', '  kbggggbkfffaabbk', '   kbwgggkfyffftwk', 'kk  kbwwggkttttwwgk', 'kgkk kbbggbkwgtwwgk', 'kbggkkkkbbkkwggtwgk', ' kbbgggggwwkkkykkkkk', '  kkkbbggggkttoootkk', '    kkkbbbgktyyyytk', '       kkkkkttoyttk', '         o kokkkkkk', '        oo  oo'],
    M: ['         kkkykkk', '      kkkwwwwwwwkkk', '     kwwwwwwwwwwgggk', '    kgggwwgggwwgggbbk', '   kkkkkkkkkkkkkkkkkkk', '    krpprrrrrrrrrdddk', '    krpyyyyyyyyyyytdk', '    krpkkkkkkkkkkktdk', '    krprrrrrrrrrrdddk', '    krprktttttttkrddk', '    krprkwiwwwiwkrddk', '    krprkwwiyiwwkrddk', '    krprkwwwwwwwkrddk', '    krprkkkkkkkkkrddk', '    krprrrrrrrrrrdddk', '    kyyyyyyyyyyyyyttk', '    kkkkkkkkkkkkkkkkk', '         kytttk', '         kytttk', '       kkttttttkk', '      kbbbbbbbbbbk'],
    P: ['           yooorr', '           trrrr', '           tk', '          kwwk', '         kwwggk', '        kwwrrggk', '       kwwrddrggk', '      kwwrkyykrggk', '     kwwrkywwykrggk', '    kwwrdkywwykdrggk', '   kwwrddrkyykrddrggk', '  kwwrrrrrrrrrrrrrrggk', ' kwwggwwggwwwwgggwwgggk', ' kkkkykkkkkyykkkkkykkkk', '   ktotttkkkkkktttotk', '   kkkkkkkyyykkkkkkkk', '   kywyokttrrttkoywyk', '   kywyoktrrrrtkoywyk', '   kttttktrryrtkttttk', '   kyoyoktrrrrtkoyoyk', '   kkkkkkttttttkkkkkk', '  kgggggwwwwwwwwgggggk'],
    '#': ['           y', '          ywy', '           y', '          bgb', '         bwggb', '        bwwwggb', '       bggffgabb', '         afyfa', '        bwwfgab', '       bwwwwwggb', '      bggwfgggabb', '     baaffffyfaaab', '        afyfffab', '       bwwfffaggb', '      bwwwwggwwggb', '     bwwwggwwwgggab', '    bggffygggfffaabb', '   baafffffffyfaaaaab', '      aaaaataaaaa', '          kttk', '        ggkttkgg'],
    X: ['              ggwwgg', '            ggwwwwwg', '          gwwwwggg', '         gwwwgg', '          gwwwgg', '            gwwg', '           gwwg', '          gwgg', '     kkkkkkkkkkkkkk', '    kwwwwwwwwwwwwggk', '    kgggwwggggwwggbk', '    kkkkkkkkkkkkkkkk', '     krrrtddddtrrdk', '     kddddddddddddk', '     ktddddtrrrrtdk', '     kddddddddddddk', '     krrrtrrrrtdrdk', '     kddddddddddddk', '    kkkkkkkkkkkkkkkk', '   kbbbbbbbbbbbbbbbbk', '  gggggggggggggggggggg'],
    box: ["      kkk      kkk      ", "     kpprrk  krpprk     ", "    kprrrrkkrrrrrdk     ", "    krk  kryyrk  dk     ", "    kdrkkryyyyrkkdk     ", "     kddrrryyrrddk      ", " kkkkkkkkkkkkkkkkkkkkkk ", " kwyyyyyykprrrkyyyyyyyk ", " kyyyyyyykprrrkyyyyyyok ", " kiooooookrrrdkooooooik ", " kkkkkkkkkkkkkkkkkkkkkk ", "  kttttttkrrrdkttttttk  ", "  kyyoyyykprrrkyyyyook  ", "  kywyyyykprrrkyyyoook  ", "  kyyyyyykprrrkyyyoiok  ", "  kyyyyyykprrrkyyooook  ", "  kyyyyyokprrrkyoooook  ", "  kyyyyookrrdkoooiiik   ", "  kiiiiiikrrrdkiiiiiik  ", "  kttttttkdddktttttttk  ", "  kkkkkkkkkkkkkkkkkkkk  "],
    drawer: ['     kkkkkkkkkkkkkk     ', '    kiiiiiiiiiiiiiik    ', '   kikkkkkkkkkkkkkkik   ', '  kikttkkkkkkkkkkkktik  ', '  ktkkkwwwwwkkkwwwwktk  ', '  ktkwweeeeewwwweeewtk  ', '  ktkeeeeeeeeeeeeeektk  ', '  ktkkkkkkkkkkkkkkkktk  ', ' kkkkkkkkkkkkkkkkkkkkkk ', ' kyymmmmmmmmmmmmmmmmyyk ', ' kmkttttttttttttttttkmk ', ' kmtitkkkkkkkkkkkkiitmk ', ' kmtitkyyyyyyyyyykittmk ', ' kmtttkyweeeeeeeyktiimk ', ' kmitikyennnnneeyktttmk ', ' kmtitkmmmmmmmmmmkitimk ', ' kmtttzzkkkkkkkkzzittmk ', ' kmitttkywyyyyymktttimk ', ' kmttitkmmzzzzmmkttttmk ', ' kzkzzzzkkkkkkkkzzzzkzk ', ' kmmzzzzzzzzzzzzzzzzmmk ', ' kkkkkkkkkkkkkkkkkkkkkk '],
    arrow: ['    k    ', '   kkk   ', '  kkkkk  ', ' kkkkkkk ', 'kkkkykkkk', '   kyk   ', '   kyk   ', '   kyk   ']
  };
  var drawerInk = {
    m: '#d79542',
    z: '#723822',
    e: '#ffe8b2',
    n: '#966746'
  };
  var palette = {
    a: '#163e4b',
    d: '#772336',
    i: '#b98354',
    k: '#432634',
    w: '#fffdf5',
    y: '#ffcd62',
    t: '#a46135',
    r: '#ba3633',
    b: '#456991',
    g: '#8faac0',
    p: '#f58c68',
    o: '#e67526',
    f: '#247269'
  };
  function pixel(key, color) {
    var turn = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
    var im = el('canvas', null, 'pz-pixel'),
      rows = sprites[key],
      g = im.getContext('2d');
    var size = rows.length > 12 ? 24 : 12;
    im.width = im.height = size;
    im.setAttribute('aria-hidden', 'true');
    im.style.transform = 'rotate(' + turn + 'deg)';
    rows.forEach(function (row, y) {
      return _toConsumableArray(row).forEach(function (ch, x) {
        if (ch === ' ') return;
        g.fillStyle = key === 'drawer' && drawerInk[ch] || palette[ch] || color;
        g.fillRect(x + (size === 24 ? 0 : Math.floor((size - row.length) / 2)), y + Math.floor((size - rows.length) / 2), 1, 1);
      });
    });
    return im;
  }
  function completed(id) {
    var _s$puzzles;
    return !!(s[id] || (_s$puzzles = s.puzzles) !== null && _s$puzzles !== void 0 && (_s$puzzles = _s$puzzles[id]) !== null && _s$puzzles !== void 0 && _s$puzzles.done);
  }
  function open(id, next) {
    var _s$puzzles2, _s$puzzles2$id, _s4, _s4$puzzles, _s$difficulty2, _state$runs, _state$runs$level;
    var skipConfirmed = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
    sfxPlay("unlock");
    var state = (_s$puzzles2$id = (_s$puzzles2 = (_s4$puzzles = (_s4 = s).puzzles) !== null && _s4$puzzles !== void 0 ? _s4$puzzles : _s4.puzzles = {})[id]) !== null && _s$puzzles2$id !== void 0 ? _s$puzzles2$id : _s$puzzles2[id] = {
      runs: {}
    };
    var level = (_s$difficulty2 = s.difficulty) !== null && _s$difficulty2 !== void 0 ? _s$difficulty2 : 1;
    var q = (_state$runs$level = (_state$runs = state.runs)[level]) !== null && _state$runs$level !== void 0 ? _state$runs$level : _state$runs[level] = {
      hints: 0
    };
    var wrap = el('div', null, 'pz'),
      board = el('div', null, 'pz-board'),
      status = el('div', null, 'pz-status');
    var head = el('div', null, 'pz-row'),
      tools = el('div', null, 'pz-row');
    var live = function live() {
      return d.open && d.contains(wrap) && !state.done;
    };
    var persist = function persist() {
      return save();
    };
    var say = function say(msg) {
      var bad = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
      sfxPlay(bad ? "wrong" : "clue");
      status.textContent = msg;
      status.className = 'pz-status' + (bad ? ' pz-bad' : '');
    };
    status.setAttribute('role', 'status');
    function finish() {
      var skip = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
      var reason = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
      if (!skip && !live()) return;
      state.done = skip ? 'skipped' : 'solved';
      sfxPlay(skip ? 'failReturn' : 'winSmall');
      persist();
      var actions = [[{
        post: 'Посмотреть выписку',
        hand: 'Сравнить подписи',
        refusal: 'Открыть журнал',
        talk: 'Войти в башню'
      }[id], function () {
        return window.YandexBridge.interstitial(next);
      }, 1]];
      show(titles[id], [reason, wins[id]].filter(Boolean).join('\n\n'), actions);
    }
    if (skipConfirmed) return finish(true);
    if (state.done) return next();
    var change = function change() {
      return selectLevel(level, function (n) {
        s.difficulty = n;
        persist();
        open(id, next);
      }, function () {
        return open(id, next);
      });
    };
    head.append(id === 'talk' ? melodyBell(0) : pixel({
      post: 'bird',
      hand: 'drawer',
      refusal: 'box'
    }[id], '#db9b35'), el('span', intros[id]));
    if (id === 'refusal' && s.box) head.append(el('span', s.out ? 'Кубик: «Я здесь исключительно в качестве консультанта».' : 'Из коробки: «Изнутри эта машина выглядит гораздо проще».'));
    wrap.append(head, board, status, tools);
    var detail = {
      post: mail,
      hand: archive,
      refusal: factory,
      talk: tower
    }[id]({
      level: level,
      q: q,
      board: board,
      finish: finish,
      say: say,
      live: live,
      persist: persist
    });
    var hints = detail.hints;
    var hint = button('Спросить Кубика', function () {
      q.hints = Math.min(3, q.hints + 1);
      s.hints = (s.hints || 0) + 1;
      persist();
      say('Кубик: «' + hints()[q.hints - 1] + '»');
      update();
    });
    var skip = button('Пропустить', function () {
      return show('Пропустить головоломку?', 'Кубик поможет закончить задание. На оценку протокола это не повлияет.', [['Вернуться', function () {
        return open(id, next);
      }, 1], ['Пропустить', function () {
        open(id, next, true);
      }]]);
    });
    var solution = button('', function () {
      if (q.solutionUnlocked) return say('Кубик: «' + detail.solution() + '»');
      window.YandexBridge.rewarded(function () {
        q.solutionUnlocked = true;
        s.hints = (s.hints || 0) + 1;
        persist();
        if (live()) {
          say('Кубик: «' + detail.solution() + '»');
          update();
        }
      }, function (rewarded) {
        if (!live()) return;
        if (rewarded) {
          say('Кубик: «' + detail.solution() + '»');
          update();
        } else say('Реклама не показана или просмотр не засчитан. Бесплатные подсказки по-прежнему доступны.');
      });
    });
    var update = function update() {
      skip.hidden = q.hints < 3;
      hint.textContent = q.hints === 3 ? 'Подсказка Кубика' : 'Кубик · подсказка ' + (q.hints + 1) + ' из 3';
      solution.textContent = q.solutionUnlocked ? 'Подробное решение' : 'Решение за рекламу';
    };
    tools.append(button('Сложность · ' + levels[level], change), hint, solution, skip);
    update();
    show(titles[id], [wrap]);
    d.classList.add('puzzle');
    d.onkeydown = board.onkeydown || null;
    board.onkeydown = null;
  }
  function mail(_ref14) {
    var _q$route;
    var level = _ref14.level,
      q = _ref14.q,
      board = _ref14.board,
      finish = _ref14.finish,
      say = _ref14.say,
      persist = _ref14.persist,
      live = _ref14.live;
    var variants = MAPS[level];
    if (q.variant == null) {
      if (q.route) q.variant = 0;else {
        var key = 'buro3112.mail.' + level;
        var index = Math.floor(Math.random() * variants.length);
        try {
          var _last2 = localStorage.getItem(key);
          if (_last2 !== null) index = (Number(_last2) + 1) % variants.length;
          localStorage.setItem(key, String(index));
        } catch (_unused11) {}
        q.variant = index;
      }
    }
    var _variants$q$variant = _slicedToArray(variants[q.variant], 2),
      map = _variants$q$variant[0],
      path = _variants$q$variant[1],
      n = map.length;
    (_q$route = q.route) !== null && _q$route !== void 0 ? _q$route : q.route = [[n - 1, 0]];
    var at = function at(r, c) {
      var _map$r;
      return (_map$r = map[r]) === null || _map$r === void 0 ? void 0 : _map$r[c];
    };
    var count = function count() {
      return q.route.filter(function (_ref15) {
        var _ref16 = _slicedToArray(_ref15, 2),
          r = _ref16[0],
          c = _ref16[1];
        return at(r, c) === 'M';
      }).length;
    };
    var grid = el('div', null, 'pz-map'),
      controls = el('div', null, 'pz-row');
    var label = {
      M: 'Ящик',
      X: 'Дымящая труба',
      '#': 'Ель',
      P: 'Почта',
      S: 'Старт',
      '>': 'Ветер вправо',
      '<': 'Ветер влево',
      '^': 'Ветер вверх',
      v: 'Ветер вниз'
    };
    grid.style.setProperty('--n', n);
    grid.setAttribute('data-columns', String(n));
    var meter = el('strong');
    var rules = el('ul');
    rules.append(el('li', 'Нажимайте на соседние клетки или используйте стрелки на клавиатуре.'), el('li', 'Лететь можно вверх, вниз, вправо и влево.'), el('li', 'Нельзя пролетать через ели, дымящие трубы и уже посещённые клетки.'));
    if (level) rules.append(el('li', 'Клетки со стрелками автоматически перемещают голубя ещё на одну клетку по направлению ветра.'));
    var details = el('details'),
      summary = el('summary', 'Правила');
    summary.style.cursor = 'pointer';
    details.append(summary, rules, el('p', 'Если зашли в тупик, нажмите «Шаг назад» или «Сначала».'));
    board.append(el('strong', 'Помогите голубю доставить письма!'), el('p', 'Проложите маршрут через все три красных почтовых ящика, а затем доберитесь до здания почты.'), details, grid, controls);
    var used = function used(r, c) {
      return q.route.some(function (_ref17) {
        var _ref18 = _slicedToArray(_ref17, 2),
          a = _ref18[0],
          b = _ref18[1];
        return a === r && b === c;
      });
    };
    function paint() {
      var _q$route$at = q.route.at(-1),
        _q$route$at2 = _slicedToArray(_q$route$at, 2),
        a = _q$route$at2[0],
        b = _q$route$at2[1];
      map.forEach(function (row, r) {
        return _toConsumableArray(row).forEach(function (key, c) {
          var cell = grid.children[r * n + c],
            here = r === a && c === b;
          cell.className = 'pz-cell' + (used(r, c) ? ' visited' : '') + (here ? ' here' : '');
          cell.replaceChildren();
          var idx = q.route.findIndex(function (_ref19) {
            var _ref20 = _slicedToArray(_ref19, 2),
              x = _ref20[0],
              y = _ref20[1];
            return x === r && y === c;
          });
          if (idx >= 0) {
            for (var _i28 = 0, _arr16 = [idx - 1, idx + 1]; _i28 < _arr16.length; _i28++) {
              var j = _arr16[_i28];
              var dest = q.route[j];
              if (!dest) continue;
              var segment = el('span', null, 'pz-trail');
              segment.style.transform = 'rotate(' + Math.atan2(dest[0] - r, dest[1] - c) + 'rad)';
              cell.append(segment);
            }
          }
          if (here) cell.append(pixel('bird'));else if (idx >= 0) cell.append(el('span', null, key === 'M' ? 'pz-stamp' : 'pz-dot'));else if (key in WIND) cell.append(pixel('arrow', null, {
            '^': 0,
            '>': 90,
            v: 180,
            '<': 270
          }[key]));else if (sprites[key]) cell.append(pixel(key));
          cell.setAttribute('aria-label', r + 1 + ', ' + (c + 1) + ' ' + (here ? 'Голубь' : idx >= 0 && key === 'M' ? 'Письмо забрано' : label[key] || 'Снег') + (used(r, c) ? ' · посещено' : ''));
        });
      });
      meter.textContent = 'Ящики ' + count() + ' / 3';
      persist();
    }
    function move(r, c) {
      var _q$route2;
      var _q$route$at3 = q.route.at(-1),
        _q$route$at4 = _slicedToArray(_q$route$at3, 2),
        a = _q$route$at4[0],
        b = _q$route$at4[1];
      if (Math.abs(r - a) + Math.abs(c - b) !== 1) return say('Выберите клетку рядом с голубем.', true);
      var key = at(r, c);
      var valid = function valid(x, y) {
        return at(x, y) && !'#X'.includes(at(x, y)) && !used(x, y);
      };
      if (!valid(r, c)) return say('Здесь не пролететь. Попробуйте другой путь.', true);
      var step = [[r, c]];
      if (WIND[key]) {
        var _WIND$key = _slicedToArray(WIND[key], 2),
          dr = _WIND$key[0],
          dc = _WIND$key[1];
        r += dr;
        c += dc;
        if (!valid(r, c)) return say('Ветер снесёт голубя с пути.', true);
        step.push([r, c, 1]);
      }
      if (at(r, c) === 'P' && count() < 3) return say('Остались письма. Проверьте красные ящики.', true);
      (_q$route2 = q.route).push.apply(_q$route2, step);
      paint();
      if (at(r, c) === 'P') return finish();
      say(WIND[key] ? 'Ветер подхватил голубя.' : '');
    }
    map.forEach(function (row, r) {
      return _toConsumableArray(row).forEach(function (_, c) {
        return grid.append(button('', function () {
          return move(r, c);
        }));
      });
    });
    var directions = {
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1]
    };
    board.onkeydown = function (e) {
      if (live() && directions[e.key]) {
        e.preventDefault();
        var _q$route$at5 = q.route.at(-1),
          _q$route$at6 = _slicedToArray(_q$route$at5, 2),
          a = _q$route$at6[0],
          b = _q$route$at6[1],
          _directions$e$key = _slicedToArray(directions[e.key], 2),
          _x16 = _directions$e$key[0],
          _y17 = _directions$e$key[1];
        move(a + _x16, b + _y17);
      }
    };
    controls.append(meter, button('Шаг назад', function () {
      if (q.route.length > 1 && q.route.pop()[2]) q.route.pop();
      paint();
      say('');
    }), button('Сначала', function () {
      q.route = [[n - 1, 0]];
      paint();
      say('');
    }));
    paint();
    var hints = function hints() {
      return ['Оставьте себе выход от третьего ящика к почте. По пройденным клеткам вернуться нельзя.', 'Если впереди тупик, отмените последний ход.', 'Начните сначала и двигайтесь так: ' + path + '. Ветер уже учтён.'];
    };
    return {
      hints: hints,
      solution: function solution() {
        return hints()[2];
      }
    };
  }
  function archive(_ref21) {
    var _q$marks;
    var level = _ref21.level,
      q = _ref21.q,
      board = _ref21.board,
      finish = _ref21.finish,
      say = _ref21.say,
      persist = _ref21.persist;
    var variants = archiveVariants[level];
    if (q.variant == null) {
      var key = 'buro3112.archive.' + level;
      q.variant = 0;
      if (!q.marks) {
        try {
          var _last3 = localStorage.getItem(key);
          q.variant = _last3 === null ? Math.floor(Math.random() * variants.length) : (Number(_last3) + 1) % variants.length;
          localStorage.setItem(key, String(q.variant));
        } catch (_unused12) {
          q.variant = Math.floor(Math.random() * variants.length);
        }
      }
      persist();
    }
    var puzzle = _objectSpread(_objectSpread({}, AP[level]), variants[q.variant]);
    var details = el('details'),
      summary = el('summary', 'Правила');
    summary.style.cursor = 'pointer';
    details.append(summary, el('p', 'В одном из ящиков спрятан документ. На каждом ящике есть записки с утверждениями, которые могут быть правдивыми или ложными.'), el('p', 'Ваша задача: определить, в каком ящике находится документ.'), el('p', 'Кнопки «Правда» и «Ложь» позволяют отмечать свои ответы. Повторное нажатие снимает отметку.'));
    board.append(el('strong', 'Найдите ящик с образцом подписи.'), el('p', puzzle.rule), details);
    var shelf = el('div', null, 'pz-drawers');
    board.append(shelf);
    (_q$marks = q.marks) !== null && _q$marks !== void 0 ? _q$marks : q.marks = puzzle.notes.map(function () {
      return 0;
    });
    puzzle.notes.forEach(function (note, i) {
      var cell = el('div', null, 'pz-drawer'),
        name = puzzle.names[i];
      var mark = el('div', null, 'pz-marks');
      var choices = ['Правда', 'Ложь'].map(function (label, j) {
        var value = j + 1;
        var btn = button(label, function () {
          q.marks[i] = q.marks[i] === value ? 0 : value;
          refresh();
          persist();
        });
        btn.setAttribute('aria-label', name + ' · ' + label);
        mark.append(btn);
        return btn;
      });
      function refresh() {
        choices.forEach(function (btn, j) {
          var selected = q.marks[i] === j + 1;
          btn.classList.toggle('mark' + (j + 1), selected);
          btn.setAttribute('aria-pressed', String(selected));
        });
      }
      var open = button('Открыть', function () {
        if (i === puzzle.ans) return finish(false, puzzle.win);
        say('Внутри: «' + JOKES[i % 3] + '» Проверьте другую версию.', true);
      });
      open.setAttribute('aria-label', 'Открыть · ' + name);
      refresh();
      cell.append(pixel('drawer'), el('strong', name), el('span', note), mark, open);
      shelf.append(cell);
    });
    var hints = function hints() {
      return [['Исключите каждый ящик, на который указывает хотя бы одна записка.', 'Попробуйте считать каждую записку по очереди единственной верной.', 'Сначала проверьте утверждения о документе, затем сравните записки.'][level], puzzle.tip, 'Откройте ' + puzzle.names[puzzle.ans].toLowerCase() + '.'];
    };
    return {
      hints: hints,
      solution: function solution() {
        return hints()[2] + ' ' + puzzle.win;
      }
    };
  }
  function factory(_ref22) {
    var _q$positions, _q$order, _q$steps;
    var level = _ref22.level,
      q = _ref22.q,
      board = _ref22.board,
      finish = _ref22.finish,
      say = _ref22.say,
      persist = _ref22.persist;
    if (!q.factoryRevision) {
      if (!q.packed) q.steps = [];
      q.factoryRevision = 1;
    }
    if (q.batch == null) {
      q.batch = 0;
      if (q.order == null) {
        var key = 'buro3112.factory.' + level;
        q.batch = Math.floor(Math.random() * batches.length);
        try {
          var _last4 = localStorage.getItem(key);
          if (_last4 !== null) q.batch = (Number(_last4) + 1) % batches.length;
          localStorage.setItem(key, String(q.batch));
        } catch (_unused13) {}
      }
    }
    var orders = batches[q.batch].map(function (i) {
      return ORD[i];
    });
    (_q$positions = q.positions) !== null && _q$positions !== void 0 ? _q$positions : q.positions = {};
    (_q$order = q.order) !== null && _q$order !== void 0 ? _q$order : q.order = 0;
    (_q$steps = q.steps) !== null && _q$steps !== void 0 ? _q$steps : q.steps = [];
    var title = el('strong'),
      rules = el('p'),
      actions = el('div', null, 'pz-actions'),
      seq = el('div', null, 'pz-order'),
      bar = el('div', null, 'pz-row');
    var hard = level === 2,
      total = hard ? 5 : FN[level];
    var progress = el('strong');
    board.append(progress, title, rules, actions, seq, bar);
    seq.setAttribute('aria-live', 'polite');
    if (q.order === 1 && q.steps[0] === 0 && !q.slotMode) q.steps.shift();
    q.slotMode = true;
    function draw() {
      actions.replaceChildren();
      bar.replaceChildren();
      seq.replaceChildren();
      progress.textContent = 'Заказ ' + (q.order + 1) + ' из ' + total;
      if (q.order === 4) {
        seq.hidden = true;
        persist();
        return warehouse();
      }
      var order = orders[q.order],
        labels = order.a.concat(hard ? EXTRA : []);
      var answer = order.s.concat(hard ? [order.a.length] : []);
      seq.hidden = false;
      title.textContent = order.t;
      if (q.packed) {
        progress.textContent = 'Упаковано ' + (q.order + 1) + ' из ' + total;
        title.textContent = 'Заказ № ' + (q.order + 1) + ' упакован!';
        title.style.color = '#365b47';
        rules.textContent = order.win;
        seq.textContent = answer.map(function (i) {
          return labels[i];
        }).join(' → ');
        bar.append(button(q.order + 1 === total ? 'Завершить упаковку' : q.order === 3 ? 'Перейти на склад' : 'Следующий заказ', function () {
          if (q.order + 1 === total) return finish();
          q.packed = false;
          q.order++;
          q.steps = [];
          title.style.color = '';
          say('');
          draw();
        }, 'pz-main'));
        persist();
        return;
      }
      rules.textContent = 'Выберите нужные действия в правильном порядке. Для выполнения заказа может понадобиться одно или несколько действий. Автомат принимает только необходимые действия.' + (hard ? ' Последний шаг – наклейка «ГОСТ». Ошибка вернёт вас к первому заказу.' : level === 0 ? ' ' + order.h : '');
      q.steps = _toConsumableArray(new Set(q.steps));
      if (!q.positions[q.order]) {
        var ids = labels.map(function (_, i) {
          return i;
        });
        for (var i = ids.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var _ref23 = [ids[j], ids[i]];
          ids[i] = _ref23[0];
          ids[j] = _ref23[1];
        }
        q.positions[q.order] = ids;
      }
      q.positions[q.order].forEach(function (i) {
        var name = labels[i];
        var choice = button(name, function () {
          q.steps.push(i);
          say('');
          draw();
        });
        if (q.steps.includes(i)) {
          choice.dataset.picked = 'true';
          choice.textContent = q.steps.indexOf(i) + 1 + '. ' + name;
        }
        choice.disabled = q.steps.includes(i);
        actions.append(choice);
      });
      seq.hidden = !q.steps.length;
      q.steps.forEach(function (id, i) {
        return seq.append(el('div', i + 1 + '. ' + labels[id]));
      });
      var undo = button('Отменить шаг', function () {
        q.steps.pop();
        say('');
        draw();
      });
      var clear = button('Очистить', function () {
        q.steps = [];
        say('');
        draw();
      });
      undo.disabled = clear.disabled = !q.steps.length;
      var pack = button('Упаковать', function () {
        if (answer.join() !== q.steps.join()) {
          var error = 'Заказ № ' + (q.order + 1) + '. ' + packingError(order, q.steps, answer, labels);
          if (hard) {
            q.order = 0;
            q.steps = [];
            draw();
            say(error + ' Автомат вернул вас к первому заказу.', true);
          } else say(error, true);
          return;
        }
        q.packed = true;
        say('');
        sfxPlay('clue');
        draw();
      }, 'pz-main');
      pack.disabled = !q.steps.length;
      bar.append(undo, clear, pack);
      persist();
    }
    function warehouse() {
      var _q$stacks, _q$moves;
      (_q$stacks = q.stacks) !== null && _q$stacks !== void 0 ? _q$stacks : q.stacks = [[5, 4, 3, 2, 1], [], []];
      (_q$moves = q.moves) !== null && _q$moves !== void 0 ? _q$moves : q.moves = 0;
      title.textContent = 'Перенесите стопку на ленту 3';
      rules.textContent = 'Выберите ленту, затем место назначения. Снимать можно только верхнюю коробку. Большую на маленькую не ставьте.';
      actions.className = 'pz-belts';
      q.stacks.forEach(function (stack, i) {
        var belt = button('', function () {
          if (q.pick == null) {
            if (!stack.length) return say('Эта лента пуста.');
            q.pick = i;
          } else {
            var from = q.stacks[q.pick];
            if (from !== stack && stack.at(-1) < from.at(-1)) return say('Большая коробка раздавит маленькую.', true);
            if (from !== stack) {
              stack.push(from.pop());
              q.moves++;
            }
            q.pick = null;
          }
          if (q.stacks[2].length === 5) return finish(false, 'Все коробки на третьей ленте. Ходов: ' + q.moves + '.');
          say('');
          draw();
        }, 'pz-belt');
        belt.setAttribute('aria-pressed', String(q.pick === i));
        var _iterator29 = _createForOfIteratorHelper(_toConsumableArray(stack).reverse()),
          _step29;
        try {
          for (_iterator29.s(); !(_step29 = _iterator29.n()).done;) {
            var size = _step29.value;
            var pack = el('span', String(size), 'pz-pack');
            pack.style.width = 24 + size * 14 + '%';
            belt.append(pack);
          }
        } catch (err) {
          _iterator29.e(err);
        } finally {
          _iterator29.f();
        }
        belt.append(el('strong', 'Лента ' + (i + 1)));
        actions.append(belt);
      });
      bar.append(el('span', 'Ходов: ' + q.moves), button('Расставить заново', function () {
        delete q.stacks;
        q.pick = null;
        q.moves = 0;
        draw();
        say('');
      }));
    }
    draw();
    var hints = function hints() {
      return q.order === 4 ? ['Сначала освободите самую большую коробку.', 'Перенесите четыре верхние коробки на вторую ленту.', 'Соберите три маленькие на третьей, а четвёртую перенесите на вторую. Если застряли, я могу закончить.'] : [orders[q.order].h, hard ? 'После всех действий наклейте «ГОСТ».' : 'Сначала определите, что должно оказаться в посылке.', orders[q.order].s.map(function (i) {
        return orders[q.order].a[i];
      }).concat(hard ? [EXTRA[0]] : []).join(' → ')];
    };
    function solution() {
      if (q.order !== 4) return 'Для текущего заказа: ' + hints()[2] + '.';
      // Коротчайший маршрут от текущего расположения коробок (не меняет игру).
      var initial = q.stacks.map(function (stack) {
        return stack.slice();
      });
      var queue = [[initial, []]],
        seen = new Set([JSON.stringify(initial)]);
      for (var i = 0; i < queue.length; i++) {
        var _queue$i = _slicedToArray(queue[i], 2),
          stacks = _queue$i[0],
          moves = _queue$i[1];
        if (stacks[2].length === 5) return (q.pick != null ? 'Сначала отмените выбор ленты. ' : '') + 'Переносы между лентами: ' + moves.map(function (_ref24) {
          var _ref25 = _slicedToArray(_ref24, 2),
            from = _ref25[0],
            to = _ref25[1];
          return from + 1 + ' → ' + (to + 1);
        }).join(', ') + '.';
        for (var from = 0; from < 3; from++) for (var to = 0; to < 3; to++) {
          if (from === to || !stacks[from].length || stacks[to].length && stacks[to].at(-1) < stacks[from].at(-1)) continue;
          var next = stacks.map(function (stack) {
            return stack.slice();
          });
          next[to].push(next[from].pop());
          var _key = JSON.stringify(next);
          if (!seen.has(_key)) {
            seen.add(_key);
            queue.push([next, [].concat(_toConsumableArray(moves), [[from, to]])]);
          }
        }
      }
      return 'Нажмите «Расставить заново» и попросите решение ещё раз.';
    }
    return {
      hints: hints,
      solution: solution
    };
  }
  var bells = [['Снежинка', '#509dd3', 523.25], ['Звезда', '#edb531', 659.25], ['Варежка', '#d9534f', 783.99], ['Ёлка', '#409663', 880], ['Месяц', '#9467bf', 987.77]];
  function melodyBell(i) {
    var im = el('canvas', null, 'pz-pixel');
    im.width = im.height = 40;
    im.setAttribute('aria-hidden', 'true');
    var g = im.getContext('2d');
    var ink = '#371f35',
      bronze = '#8f401e',
      gold = '#ffae24',
      light = '#fff3a2';
    var _i29 = _slicedToArray([['#193668', '#2464a7', '#9aeaff'], ['#8e3d17', '#d77c17', '#fff88e'], ['#841637', '#b52440', '#ff9681'], ['#12444a', '#126655', '#85e2a0'], ['#452566', '#644196', '#d8a4ff']][i], 3),
      deep = _i29[0],
      shade = _i29[1],
      glow = _i29[2];
    var paint = function paint(x, y, w, h, c) {
      g.fillStyle = c;
      g.fillRect(x, y, w, h);
    };
    var band = function band(y, r, h, c) {
      return paint(20 - r, y, r * 2, h, c);
    };
    // Кольцо, язычок и тёмная внутренняя часть раструба.
    for (var _i30 = 0, _arr17 = [1, 2, 3, 4, 5, 6, 7, 8]; _i30 < _arr17.length; _i30++) {
      var _y18 = _arr17[_i30];
      var r = [0, 3, 4, 5, 5, 5, 5, 4, 3][_y18];
      band(_y18, r, 1, ink);
      band(_y18, r - 1, 1, _y18 < 5 ? gold : bronze);
      if (_y18 >= 3 && _y18 <= 6) band(_y18, 2, 1, ink);
      if (_y18 === 4 || _y18 === 5) g.clearRect(19, _y18, 2, 1);
    }
    paint(17, 2, 4, 1, light);
    band(34, 5, 3, ink);
    band(37, 4, 1, ink);
    band(38, 2, 1, ink);
    band(34, 4, 2, bronze);
    band(36, 3, 1, gold);
    band(37, 2, 1, bronze);
    paint(18, 35, 2, 2, light);
    band(32, 15, 2, ink);
    band(34, 12, 1, ink);
    // Силуэт и ступенчатые блики на цветной эмали.
    [4, 7, 9, 10, 11, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 15, 16, 17].forEach(function (r, j) {
      var y = 8 + j;
      band(y, r, 1, ink);
      if (!j) return;
      band(y, r - 1, 1, deep);
      paint(21 - r, y, 2 * r - 5, 1, shade);
      paint(22 - r, y, 2 * r - 9, 1, bells[i][1]);
      paint(23 - r, y, 2, 1, glow);
      if (j < 5) paint(23 - r, y, 2 * r - 10, 1, glow);
    });
    paint(11, 14, 2, 4, '#fffde0');
    paint(10, 18, 2, 3, glow);
    paint(29, 22, 1, 3, glow);
    band(7, 5, 3, ink);
    band(8, 4, 1, gold);
    paint(17, 8, 3, 1, light);
    band(28, 17, 5, ink);
    band(29, 18, 3, ink);
    band(29, 16, 3, bronze);
    band(29, 14, 2, gold);
    band(29, 11, 1, light);
    paint(6, 30, 3, 1, light);
    band(32, 13, 1, deep);
    var symbol = ['...x.../x..x..x/.x.x.x./xxxxxxx/.x.x.x./x..x..x/...x...', '...x.../..xxx../xxxxxxx/.xxxxx./..xxx../.xx.xx./.x...x.', '..xxx../.xxxxx./.xxxxx./xxxxxx./xxxxxx./.xxxx../..xxxx.', '...x.../..xxx../...x.../.xxxxx./..xxx../xxxxxxx/...x...', '..xxxx./.xxx.../xxx..../xxx..../xxx..../.xxx.../..xxxx.'][i].split('/');
    var _loop13 = function _loop13() {
      var _arr18$_i = _slicedToArray(_arr18[_i31], 3),
        dx = _arr18$_i[0],
        dy = _arr18$_i[1],
        c = _arr18$_i[2];
      symbol.forEach(function (row, y) {
        return _toConsumableArray(row).forEach(function (v, x) {
          if (v === 'x') paint(13 + x * 2 + dx, 13 + y * 2 + dy, 2, 2, c);
        });
      });
    };
    for (var _i31 = 0, _arr18 = [[-1, 0, deep], [1, 0, deep], [0, -1, deep], [0, 1, deep], [0, 0, '#fff9db']]; _i31 < _arr18.length; _i31++) {
      _loop13();
    }
    return im;
  }
  function tone(i) {
    if (!sfxOn) return;
    try {
      var audio = sfxCtx();
      if (!audio) return;
      var osc = audio.createOscillator(),
        gain = audio.createGain(),
        t = audio.currentTime;
      osc.frequency.value = bells[i][2];
      gain.gain.setValueAtTime(.0001, t);
      gain.gain.exponentialRampToValueAtTime(.13, t + .012);
      gain.gain.exponentialRampToValueAtTime(.0001, t + .58);
      osc.connect(gain);
      gain.connect(effectsBus);
      osc.start(t);
      osc.stop(t + .6);
    } catch (_unused14) {}
  }
  var bellStarts = new Map();
  function nextMelody(level) {
    var _BM$level = BM[level],
      nb = _BM$level.nb,
      len = _BM$level.len,
      key = 'buro3112.bells.' + level;
    var random = function random(n) {
      return Math.floor(Math.random() * n);
    };
    // Cycle through all distinct opening pairs before reusing one.
    var count = nb * (nb - 1);
    var index = bellStarts.get(level);
    try {
      var saved = localStorage.getItem(key);
      if (saved !== null && Number.isInteger(+saved) && +saved >= 0 && +saved < count) index = +saved;
    } catch (_unused15) {}
    index = index == null ? random(count) : (index + 1) % count;
    bellStarts.set(level, index);
    try {
      localStorage.setItem(key, String(index));
    } catch (_unused16) {}
    var first = index % nb;
    var notes = [first, (first + 1 + Math.floor(index / nb)) % nb];
    while (notes.length < len.at(-1)) {
      var choices = Array.from({
        length: nb
      }, function (_, i) {
        return i;
      }).filter(function (i) {
        return i !== notes.at(-1);
      });
      var unused = choices.filter(function (i) {
        return !notes.includes(i);
      });
      var pool = unused.length ? unused : choices;
      notes.push(pool[random(pool.length)]);
    }
    return notes;
  }
  function tower(_ref26) {
    var _q$round, _q$sound;
    var level = _ref26.level,
      q = _ref26.q,
      board = _ref26.board,
      finish = _ref26.finish,
      say = _ref26.say,
      live = _ref26.live,
      persist = _ref26.persist;
    var b = BM[level],
      group = el('div', null, 'pz-bells'),
      row = el('div', null, 'pz-row'),
      meter = el('strong');
    (_q$round = q.round) !== null && _q$round !== void 0 ? _q$round : q.round = 0;
    (_q$sound = q.sound) !== null && _q$sound !== void 0 ? _q$sound : q.sound = true;
    // Сохраняем не только раунд, но и уже сыгранную часть мелодии.
    // Старые сохранения без позиции продолжаются с начала текущего раунда.
    var locked = true;
    var pos = Array.isArray(q.notes) && Number.isInteger(q.pos) && q.pos > 0 && q.pos < b.len[q.round] ? q.pos : 0;
    var sound = button('', function () {
      q.sound = !q.sound;
      sync();
    });
    var play = button(q.notes ? 'Продолжить' : 'Начать', function () {
      var _q$notes;
      (_q$notes = q.notes) !== null && _q$notes !== void 0 ? _q$notes : q.notes = nextMelody(level);
      replay();
    }, 'pz-main');
    function sync() {
      q.pos = pos;
      meter.textContent = 'Раунд ' + (q.round + 1) + ' из ' + b.len.length + ' · ' + pos + ' / ' + b.len[q.round];
      sound.textContent = q.sound ? 'Звук включён' : 'Без звука';
      sound.setAttribute('aria-pressed', String(q.sound));
      persist();
    }
    function light(i, ms) {
      var node = group.children[i];
      node.classList.add('lit');
      if (q.sound) tone(i);
      var token = {};
      node.off = token;
      window.YandexBridge.wait(ms).then(function () {
        if (node.off === token) node.classList.remove('lit');
      });
    }
    var wait = function wait(ms) {
      return window.YandexBridge.wait(ms);
    };
    function replay() {
      return _replay.apply(this, arguments);
    }
    function _replay() {
      _replay = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        var _iterator30, _step30, i, _t;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.p = _context.n) {
            case 0:
              if (live()) {
                _context.n = 1;
                break;
              }
              return _context.a(2);
            case 1:
              locked = true;
              pos = 0;
              play.disabled = true;
              sync();
              say('Запомните мелодию…');
              _context.n = 2;
              return wait(450);
            case 2:
              _iterator30 = _createForOfIteratorHelper(q.notes.slice(0, b.len[q.round]));
              _context.p = 3;
              _iterator30.s();
            case 4:
              if ((_step30 = _iterator30.n()).done) {
                _context.n = 7;
                break;
              }
              i = _step30.value;
              if (live()) {
                _context.n = 5;
                break;
              }
              return _context.a(2);
            case 5:
              light(i, b.ms);
              _context.n = 6;
              return wait(b.ms + 135);
            case 6:
              _context.n = 4;
              break;
            case 7:
              _context.n = 9;
              break;
            case 8:
              _context.p = 8;
              _t = _context.v;
              _iterator30.e(_t);
            case 9:
              _context.p = 9;
              _iterator30.f();
              return _context.f(9);
            case 10:
              if (live()) {
                _context.n = 11;
                break;
              }
              return _context.a(2);
            case 11:
              locked = false;
              play.textContent = 'Показать ещё раз';
              play.disabled = !b.replay;
              say(b.rev ? 'Ваша очередь. Начните с последней ноты.' : 'Ваша очередь. Повторите мелодию.');
            case 12:
              return _context.a(2);
          }
        }, _callee, null, [[3, 8, 9, 10]]);
      }));
      return _replay.apply(this, arguments);
    }
    function press(_x17) {
      return _press.apply(this, arguments);
    }
    function _press() {
      _press = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(i) {
        var len;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              if (!(locked || !live())) {
                _context2.n = 1;
                break;
              }
              return _context2.a(2);
            case 1:
              light(i, 180);
              len = b.len[q.round];
              if (!(i !== q.notes[b.rev ? len - 1 - pos : pos])) {
                _context2.n = 3;
                break;
              }
              locked = true;
              play.disabled = true;
              pos = 0;
              if (b.restart) q.round = 0;
              sync();
              say('Кубик: «Если нас спросят, мы репетируем». ' + (b.restart ? 'Вернёмся к первому раунду.' : 'Попробуем этот раунд ещё раз.'), true);
              _context2.n = 2;
              return wait(1450);
            case 2:
              return _context2.a(2, replay());
            case 3:
              pos++;
              sync();
              if (!(pos === len)) {
                _context2.n = 6;
                break;
              }
              locked = true;
              play.disabled = true;
              if (!(q.round === b.len.length - 1)) {
                _context2.n = 4;
                break;
              }
              return _context2.a(2, finish());
            case 4:
              q.round++;
              pos = 0;
              q.pos = 0;
              persist();
              say('Верно! Слушайте дальше.');
              _context2.n = 5;
              return wait(900);
            case 5:
              replay();
            case 6:
              return _context2.a(2);
          }
        }, _callee2);
      }));
      return _press.apply(this, arguments);
    }
    bells.slice(0, b.nb).forEach(function (_ref27, i) {
      var _ref28 = _slicedToArray(_ref27, 1),
        name = _ref28[0];
      var btn = button('', function () {
          return press(i);
        }, 'pz-bell'),
        im = melodyBell(i);
      btn.append(im, el('span', name));
      group.append(btn);
    });
    row.append(play, sound);
    board.append(meter, el('p', b.rev ? 'Играйте в обратном порядке. Один показ на раунд. При ошибке начнём с первого.' : 'Повторите звон по подсветке или на слух. При ошибке повторим только этот раунд.'), group, row);
    sync();
    if (pos > 0) {
      // Игрок может продолжить с уже сыгранной ноты без повторного показа.
      locked = false;
      play.textContent = 'Показать ещё раз';
      play.disabled = !b.replay;
      say('Продолжайте мелодию с того места, где остановились.');
    }
    var hints = function hints() {
      return ['Следите за светлой рамкой вокруг колокола.', 'Запоминайте мелодию парами.', q.notes ? q.notes.slice(0, b.len[q.round]).map(function (i) {
        return bells[i][0];
      })[b.rev ? 'reverse' : 'slice']().join(' → ') : 'Нажмите «Начать». Я подскажу порядок после показа.'];
    };
    function solution() {
      var _q$notes2;
      (_q$notes2 = q.notes) !== null && _q$notes2 !== void 0 ? _q$notes2 : q.notes = nextMelody(level);
      persist();
      return 'Порядок для текущего раунда: ' + hints()[2] + '. Если уже начали отвечать, продолжайте с нужного места.';
    }
    return {
      hints: hints,
      solution: solution
    };
  }
  return {
    open: open,
    settings: settings,
    selectLevel: selectLevel,
    completed: completed
  };
}();

/* ── книга: обложка, вступление, финал ────────── */
var bkState = 'cover';
var bkSpread = 0;
function bkEl() {
  return document.getElementById('bk');
}
// Подгоняем только содержимое обложки, не меняя размер переплёта.
function fitCover(page) {
  var content = page.querySelector('.bk-cover-content');
  if (!content || !page.clientHeight) return;
  var style = getComputedStyle(page);
  var h = page.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
  var scale = Math.min(1, h / Math.max(1, content.offsetHeight), content.clientWidth / Math.max(1, content.scrollWidth));
  content.style.setProperty('--cover-fit', String(scale));
}
function introSheet(page) {
  var text = el('div', null, 'intro-text');
  _callSpread(text.append, text, _toConsumableArray(page.childNodes));
  var nav = el('div', null, 'intro-flip');
  var prev = el('button', '←'),
    next = el('button', 'Далее →');
  prev.setAttribute('aria-label', 'Назад по тексту');
  next.setAttribute('aria-label', 'Продолжить чтение');
  nav.append(prev, next);
  nav.hidden = true;
  page.classList.add('intro-sheet');
  page.append(text, nav);
  var index = 0,
    last = 0;
  function turn(to) {
    index = Math.max(0, Math.min(last, to));
    text.scrollLeft = index * text.clientWidth;
    prev.disabled = index === 0;
    next.disabled = index === last;
  }
  prev.onclick = function () {
    sfxPlay('pageTurn');
    turn(index - 1);
  };
  next.onclick = function () {
    sfxPlay('pageTurn');
    turn(index + 1);
  };
  page.fitIntro = function () {
    if (!text.clientWidth || !text.clientHeight) return;
    nav.hidden = true;
    if (text.scrollWidth > text.clientWidth + 2) nav.hidden = false;
    last = Math.max(0, Math.round(text.scrollWidth / text.clientWidth) - 1);
    turn(index);
  };
  page.fitIntro();
}
function pageOverflow() {
  for (var _i32 = 0, _arr19 = ['bkL', 'bkR']; _i32 < _arr19.length; _i32++) {
    var id = _arr19[_i32];
    var p = document.getElementById(id);
    if (!p) continue;
    if (p.fitIntro) {
      p.fitIntro();
      continue;
    }
    var cover = !p.parentElement.classList.contains('opened');
    if (cover && id === 'bkR') fitCover(p);
    var more = !cover && p.scrollHeight > p.clientHeight + 4;
    p.classList.toggle('can-scroll', more);
    p.classList.toggle('at-end', p.scrollTop + p.clientHeight >= p.scrollHeight - 4);
    p.tabIndex = more ? 0 : -1;
  }
}
(_globalThis$addEventL2 = globalThis.addEventListener) === null || _globalThis$addEventL2 === void 0 || _globalThis$addEventL2.call(globalThis, 'resize', pageOverflow);
(_document$fonts = document.fonts) === null || _document$fonts === void 0 || _document$fonts.ready.then(pageOverflow);
function focusBook() {
  requestAnimationFrame(function () {
    var _ref29;
    var b = bkEl();
    if (!b || b.hidden || bkTurning) return;
    pageOverflow();
    (_ref29 = b.querySelector('#bkNav button.primary') || b.querySelector('#bkNav button')) === null || _ref29 === void 0 || _ref29.focus({
      preventScroll: true
    });
  });
}
function bkShow() {
  var b = bkEl();
  if (!b) return;
  document.querySelector('main').inert = true;
  b.hidden = false;
  focusBook();
}
function bkHide() {
  document.querySelector("main").inert = false;
  discardIntro();
  var b = bkEl();
  if (b) b.hidden = true;
}
function bkRender(left, right, nav, opened, target) {
  var box = (target === null || target === void 0 ? void 0 : target.bkBook) || document.getElementById('bkBook');
  var L = (target === null || target === void 0 ? void 0 : target.bkL) || document.getElementById('bkL');
  var R = (target === null || target === void 0 ? void 0 : target.bkR) || document.getElementById('bkR');
  var N = (target === null || target === void 0 ? void 0 : target.bkNav) || document.getElementById('bkNav');
  box.classList.toggle('opened', !!opened);
  box.classList.toggle('history', bkState === 'history');
  L.replaceChildren();
  R.replaceChildren();
  var _iterator31 = _createForOfIteratorHelper(left || []),
    _step31;
  try {
    for (_iterator31.s(); !(_step31 = _iterator31.n()).done;) {
      var n = _step31.value;
      L.append(n);
    }
  } catch (err) {
    _iterator31.e(err);
  } finally {
    _iterator31.f();
  }
  var _iterator32 = _createForOfIteratorHelper(right || []),
    _step32;
  try {
    for (_iterator32.s(); !(_step32 = _iterator32.n()).done;) {
      var _n2 = _step32.value;
      R.append(_n2);
    }
  } catch (err) {
    _iterator32.e(err);
  } finally {
    _iterator32.f();
  }
  N.replaceChildren();
  var _iterator33 = _createForOfIteratorHelper(nav || []),
    _step33;
  try {
    for (_iterator33.s(); !(_step33 = _iterator33.n()).done;) {
      var o = _step33.value;
      var b = el('button', o[0], o[2] === 'primary' ? 'primary' : 'bk-btn');
      b.type = 'button';
      b.onclick = o[1];
      N.append(b);
    }
  } catch (err) {
    _iterator33.e(err);
  } finally {
    _iterator33.f();
  }
  for (var _i33 = 0, _arr20 = [L, R]; _i33 < _arr20.length; _i33++) {
    var p = _arr20[_i33];
    p.fitIntro = null;
    p.classList.remove('intro-sheet', 'can-scroll', 'at-end');
    p.tabIndex = -1;
    p.onscroll = pageOverflow;
    p.scrollTop = 0;
    if (typeof ResizeObserver !== 'undefined' && !p.dataset.observed) {
      new ResizeObserver(pageOverflow).observe(p);
      p.dataset.observed = '1';
    }
  }
  if (target) return;
  bkShow();
  bkEl().scrollTop = 0;
}
var bkTurning = false;
function bkTurn(_x18) {
  return _bkTurn.apply(this, arguments);
}
function _bkTurn() {
  _bkTurn = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(fn) {
    var back,
      box,
      stage,
      nav,
      compact,
      wasOpen,
      before,
      pages,
      offsets,
      old,
      animations,
      duration,
      play,
      frame,
      _after,
      opened,
      copies,
      cover,
      shade,
      direction,
      front,
      rear,
      shift,
      frontX,
      rearX,
      origin,
      reverse,
      flat,
      edge,
      spread,
      closed,
      open,
      _box$querySelector,
      _args4 = arguments;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          back = _args4.length > 1 && _args4[1] !== undefined ? _args4[1] : false;
          if (!bkTurning) {
            _context4.n = 1;
            break;
          }
          return _context4.a(2);
        case 1:
          sfxPlay(back && fn === bookCover ? 'closeBook' : 'pageTurn');
          box = document.getElementById('bkBook');
          if (!(!(box !== null && box !== void 0 && box.animate) || matchMedia('(prefers-reduced-motion: reduce)').matches)) {
            _context4.n = 2;
            break;
          }
          return _context4.a(2, fn());
        case 2:
          stage = box.parentElement;
          nav = document.getElementById('bkNav');
          compact = matchMedia('(max-width:900px)').matches;
          wasOpen = box.classList.contains('opened');
          before = box.getBoundingClientRect();
          pages = _toConsumableArray(box.querySelectorAll('.bk-page'));
          offsets = pages.map(function (p) {
            return p.scrollTop;
          });
          old = compact ? null : box.cloneNode(true);
          animations = [];
          duration = compact ? 220 : 560;
          play = function play(node, frames) {
            var easing = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 'cubic-bezier(.42,0,.3,1)';
            animations.push(node.animate(frames, {
              duration: duration,
              easing: easing,
              fill: 'both'
            }));
          };
          bkTurning = true;
          nav.inert = true;
          stage.classList.add('bk-moving');
          _context4.p = 3;
          fn();
          pages.forEach(function (p) {
            p.scrollTop = 0;
          });
          if (compact) {
            play(box, [{
              opacity: .45,
              transform: 'translateX(' + (back ? -16 : 16) + 'px)'
            }, {
              opacity: 1,
              transform: 'none'
            }], 'ease-out');
          } else {
            frame = stage.getBoundingClientRect();
            _after = box.getBoundingClientRect();
            opened = box.classList.contains('opened');
            old.removeAttribute('id');
            old.querySelectorAll('[id]').forEach(function (n) {
              return n.removeAttribute('id');
            });
            old.classList.add('bk-copy');
            old.inert = true;
            old.setAttribute('aria-hidden', 'true');
            Object.assign(old.style, {
              left: before.left - frame.left + 'px',
              top: before.top - frame.top + 'px',
              width: before.width + 'px',
              height: before.height + 'px'
            });
            stage.append(old);
            copies = _toConsumableArray(old.querySelectorAll('.bk-page'));
            copies.forEach(function (p, i) {
              p.scrollTop = offsets[i];
            });
            cover = wasOpen !== opened;
            if (!cover) {
              shade = document.createElement('div');
              shade.className = 'bk-shade';
              box.append(shade);
              play(shade, [{
                opacity: 0
              }, {
                opacity: .32,
                offset: .5
              }, {
                opacity: 0
              }]);
            }
            direction = back ? 1 : -1;
            front = cover && !wasOpen ? old : copies[back ? 0 : 1];
            rear = cover && !opened ? box : pages[back ? 1 : 0]; // Move the closed folder's hinge between the cover edge and the spread's centre.
            shift = _after.left + _after.width / 2 - before.left;
            frontX = !wasOpen ? shift : 0;
            rearX = !opened ? before.left + before.width / 2 - _after.left : 0;
            origin = back ? '100% 50%' : '0% 50%';
            reverse = back ? '0% 50%' : '100% 50%';
            flat = {
              transform: 'perspective(2200px) translateX(0px) rotateY(0deg)',
              filter: cover ? 'none' : 'brightness(1)',
              transformOrigin: origin
            };
            edge = function edge(x, angle) {
              return {
                transform: 'perspective(2200px) translateX(' + x + 'px) rotateY(' + angle + 'deg)',
                filter: cover ? 'none' : 'brightness(.74)',
                transformOrigin: origin
              };
            };
            if (wasOpen && opened) {
              old.classList.add('bk-sheets');
              play(copies[back ? 1 : 0], [{
                opacity: 1
              }, {
                opacity: 1,
                offset: .499
              }, {
                opacity: 0,
                offset: .5
              }, {
                opacity: 0
              }], 'linear');
            }
            if (cover) {
              spread = opened ? box : old;
              closed = {
                transform: 'scale(.96)',
                opacity: 0
              };
              open = {
                transform: 'scale(1)',
                opacity: 1
              };
              play(spread, opened ? [closed, open, open] : [open, open, closed]);
            }
            // One clock keeps the two faces aligned at the spine.
            play(front, [flat, _objectSpread(_objectSpread({}, edge(frontX, direction * 90)), {}, {
              offset: .5
            }), edge(frontX, direction * 90)], 'cubic-bezier(.36,0,.64,1)');
            play(rear, [edge(rearX, -direction * 90), _objectSpread(_objectSpread({}, edge(rearX, -direction * 90)), {}, {
              offset: .5
            }), flat].map(function (frame) {
              return _objectSpread(_objectSpread({}, frame), {}, {
                transformOrigin: reverse
              });
            }), 'cubic-bezier(.36,0,.64,1)');
          }
          play(nav, [{
            opacity: 0
          }, {
            opacity: 1
          }], 'ease-in');
          _context4.n = 4;
          return Promise.allSettled(animations.map(function (a) {
            return a.finished;
          }));
        case 4:
          _context4.p = 4;
          animations.forEach(function (a) {
            return a.cancel();
          });
          (_box$querySelector = box.querySelector('.bk-shade')) === null || _box$querySelector === void 0 || _box$querySelector.remove();
          old === null || old === void 0 || old.remove();
          stage.classList.remove('bk-moving');
          nav.inert = false;
          bkTurning = false;
          focusBook();
          return _context4.f(4);
        case 5:
          return _context4.a(2);
      }
    }, _callee4, null, [[3,, 4, 5]]);
  }));
  return _bkTurn.apply(this, arguments);
}
function bkBlocks(list, cls) {
  var out = [];
  var ul = null;
  var _iterator34 = _createForOfIteratorHelper(list),
    _step34;
  try {
    for (_iterator34.s(); !(_step34 = _iterator34.n()).done;) {
      var _step34$value = _slicedToArray(_step34.value, 2),
        tag = _step34$value[0],
        text = _step34$value[1];
      if (tag === 'li') {
        if (!ul) {
          ul = el('ul', null, 'bk-list');
          out.push(ul);
        }
        ul.append(el('li', text));
        continue;
      }
      ul = null;
      if (tag === 'h2') out.push(el('h3', text, 'bk-h'));else if (tag === 'mode' || tag === 'control') {
        var _text$split = text.split(/ \u2013 ([^]*)/),
          _text$split2 = _slicedToArray(_text$split, 2),
          label = _text$split2[0],
          value = _text$split2[1];
        var row = el('p', null, 'bk-' + tag);
        row.append(el('strong', label), el('span', value));
        out.push(row);
      } else if (tag === 'strong' || tag === 'ps') {
        var _row = el('p');
        _row.append(el(tag === 'ps' ? 'em' : 'strong', text));
        out.push(_row);
      } else out.push(el('p', text));
    }
  } catch (err) {
    _iterator34.e(err);
  } finally {
    _iterator34.f();
  }
  return out;
}

/* обложка */
var bkPhoto;
function prepareBookPhoto() {
  var _DATA$portraits;
  if (!bkPhoto && (_DATA$portraits = DATA.portraits) !== null && _DATA$portraits !== void 0 && _DATA$portraits.detective_id) {
    var _bkPhoto$decode, _bkPhoto;
    bkPhoto = document.createElement('img');
    bkPhoto.alt = 'Детектив Толкового бюро';
    bkPhoto.src = DATA.portraits.detective_id;
    (_bkPhoto$decode = (_bkPhoto = bkPhoto).decode) === null || _bkPhoto$decode === void 0 || _bkPhoto$decode.call(_bkPhoto).catch(function () {});
  }
  return bkPhoto;
}
// В сборке Яндекс Игр отдельная Метрика сайта не подключается.
function bookHistory() {
  discardIntro();
  bkState = 'history';
  var _itemProgress2 = itemProgress(s),
    count = _itemProgress2.count,
    total = _itemProgress2.total;
  var solved = DATA.scenes.filter(function (sc) {
    return s[sc.id];
  }).length;
  function stat(label, value, max) {
    var group = el('div'),
      row = el('div', null, 'case-stat');
    var number = el('b', String(value));
    if (max) number.append(el('small', ' / ' + max));
    row.append(el('span', label), number);
    group.append(row);
    if (max) {
      var track = el('div', null, 'case-track');
      for (var i = 0; i < max; i++) track.append(el('i', null, i < value ? 'found' : ''));
      group.append(track);
    }
    return group;
  }
  var left = el('div', null, 'case-stats'),
    right = el('div', null, 'case-stats');
  left.append(el('header', 'Прохождение'), stat('Предметы', count, total), stat('Сцены', solved, DATA.scenes.length), stat('Подсказки', s.hints || 0));
  var finals = el('div', null, 'case-finals');
  DATA.ends.forEach(function (end, i) {
    var found = unlocked.has(end.key);
    var badge = el('span', null, found ? 'found' : '');
    badge.append(el('i'), String(i + 1).padStart(2, '0'));
    badge.setAttribute('aria-label', 'Концовка ' + (i + 1) + (found ? ' открыта' : ' закрыта'));
    finals.append(badge);
  });
  right.append(el('header', 'Концовки'), stat('Открыто', unlocked.size, DATA.ends.length), finals);
  bkRender([left], [right], [['Назад', bookCover, 'primary']], true);
}
function bookCover() {
  var _window$YandexCloud3, _window$YandexCloud4;
  bkState = 'cover';
  var page = [el('div', DATA.book.series, 'bk-series'), el('h1', DATA.book.title, 'bk-title'), el('div', null, 'bk-evidence'), el('div', null, 'bk-stamp-row')];
  for (var _i34 = 0, _arr21 = [1, 0]; _i34 < _arr21.length; _i34++) {
    var id = _arr21[_i34];
    var stamp = document.createElement('img');
    stamp.src = ART[id];
    stamp.alt = '';
    page[2].append(stamp);
  }
  var row = page[page.length - 1];
  row.append(el('span', 'Заявка № 314', 'bk-mark'));
  row.append(el('span', '31 декабря · 21:40', 'bk-mark'));
  page.push(el('p', DATA.book.lead, 'bk-lead'));
  if (((_window$YandexCloud3 = window.YandexCloud) === null || _window$YandexCloud3 === void 0 ? void 0 : _window$YandexCloud3.status()) === 'local') page.push(el('p', 'Облако недоступно: прогресс сохраняется только на этом устройстве.', 'bk-small'));else if (((_window$YandexCloud4 = window.YandexCloud) === null || _window$YandexCloud4 === void 0 ? void 0 : _window$YandexCloud4.status()) === 'retry') page.push(el('p', 'Нет связи с облаком: прогресс сохранён на устройстве, повторяем отправку.', 'bk-small'));
  page.push(el('p', 'Заявление принято', 'bk-accepted'));
  page.push(el('p', 'Отказаться от расследования нельзя.', 'bk-hint'));
  var resumable = s.mode && !s.end && !s.early;
  var nav = [['Открыть дело', openFolder, resumable || s.end || s.early ? false : 'primary']];
  if (resumable) nav.unshift(['Продолжить · ' + names[s.at || 0], function () {
    bkHide();
    enter(s.at || 0);
  }, 'primary']);
  if (s.end) nav.unshift(['Открыть протокол', function () {
    return protocolScreen();
  }, 'primary']);else if (s.early) nav.unshift(['Прочитать протокол', function () {
    return finish(10);
  }, 'primary']);
  nav.splice(nav.length - 1, 0, ['История', bookHistory]);
  var content = el('div', null, 'bk-cover-content');
  content.append.apply(content, page);
  bkRender(null, [content], nav, false);
  fitCover(document.getElementById('bkR'));
  prepareBookPhoto();
  prepareIntro();
}

// Lay out the spread off the interaction path. The cover stays mounted until it turns.
var pendingIntro;
function discardIntro() {
  pendingIntro === null || pendingIntro === void 0 || pendingIntro.layer.remove();
  pendingIntro = null;
}
function prepareIntro() {
  discardIntro();
  var cover = document.getElementById('bkBook');
  if (!(cover !== null && cover !== void 0 && cover.animate) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var layer = el('div', null, 'bk-ready');
  layer.inert = true;
  var stage = el('div', null, 'bk-stage bk-moving');
  var parts = {
    bkBook: el('div', null, 'bk-book'),
    bkL: el('section', null, 'bk-page bk-left'),
    bkR: el('section', null, 'bk-page bk-right'),
    bkNav: el('nav', null, 'bk-nav')
  };
  parts.bkBook.append(parts.bkL, parts.bkR);
  stage.append(parts.bkBook, parts.bkNav);
  layer.append(stage);
  bookIntro(parts);
  bkEl().append(layer);
  parts.bkL.fitIntro();
  parts.bkR.fitIntro();
  pendingIntro = {
    layer: layer,
    stage: stage,
    parts: parts
  };
}
function openFolder() {
  return _openFolder.apply(this, arguments);
}
function _openFolder() {
  _openFolder = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
    var ready, layer, stage, parts, cover, previous, nav, effects, play, half, hinge, _i36, _Object$entries, _Object$entries$_i, id, node;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.p = _context5.n) {
        case 0:
          if (!bkTurning) {
            _context5.n = 1;
            break;
          }
          return _context5.a(2);
        case 1:
          sfxPlay('folder');
          if (!(!pendingIntro || matchMedia('(prefers-reduced-motion: reduce)').matches)) {
            _context5.n = 2;
            break;
          }
          discardIntro();
          return _context5.a(2, bookIntro());
        case 2:
          ready = pendingIntro;
          layer = ready.layer, stage = ready.stage, parts = ready.parts;
          parts.bkL.fitIntro();
          parts.bkR.fitIntro();
          cover = document.getElementById('bkBook');
          previous = cover.parentElement;
          nav = document.getElementById('bkNav');
          effects = [];
          play = function play(node, frames, duration, delay, easing) {
            return effects.push(node.animate(frames, {
              duration: duration,
              delay: delay,
              easing: easing,
              fill: 'both'
            }));
          };
          bkTurning = true;
          previous.inert = true;
          _context5.p = 3;
          if (matchMedia('(max-width:900px)').matches) {
            play(previous, [{
              opacity: 1
            }, {
              opacity: 0
            }], 150, 0, 'ease-in');
            play(layer, [{
              opacity: 0,
              transform: 'translateX(12px)'
            }, {
              opacity: 1,
              transform: 'none'
            }], 210, 30, 'ease-out');
          } else {
            half = 245;
            hinge = 'perspective(2000px) ';
            play(nav, [{
              opacity: 1
            }, {
              opacity: 0
            }], 110, 0, 'ease-out');
            play(layer, [{
              opacity: 0
            }, {
              opacity: 1
            }], 210, 0, 'ease-out');
            play(cover, [{
              transformOrigin: 'left center',
              transform: hinge + 'translateX(0%) rotateY(0deg)',
              opacity: 1
            }, {
              transformOrigin: 'left center',
              transform: hinge + 'translateX(50%) rotateY(-90deg)',
              opacity: 0
            }], half, 0, 'cubic-bezier(.42,0,.75,.55)');
            play(parts.bkL, [{
              transformOrigin: 'right center',
              transform: hinge + 'rotateY(90deg)'
            }, {
              transformOrigin: 'right center',
              transform: hinge + 'rotateY(0deg)'
            }], half, half, 'cubic-bezier(.25,.45,.58,1)');
            play(parts.bkNav, [{
              opacity: 0
            }, {
              opacity: 1
            }], 180, half, 'ease-out');
          }
          _context5.n = 4;
          return Promise.allSettled(effects.map(function (a) {
            return a.finished;
          }));
        case 4:
          _context5.p = 4;
          effects.forEach(function (a) {
            return a.cancel();
          });
          previous.inert = false;
          bkTurning = false;
          focusBook();
          if (pendingIntro === ready) {
            previous.replaceWith(stage);
            for (_i36 = 0, _Object$entries = Object.entries(parts); _i36 < _Object$entries.length; _i36++) {
              _Object$entries$_i = _slicedToArray(_Object$entries[_i36], 2), id = _Object$entries$_i[0], node = _Object$entries$_i[1];
              node.id = id;
            }
            stage.classList.remove('bk-moving');
            discardIntro();
            bkState = 'intro';
            bkEl().scrollTop = 0;
          }
          return _context5.f(4);
        case 5:
          return _context5.a(2);
      }
    }, _callee5, null, [[3,, 4, 5]]);
  }));
  return _openFolder.apply(this, arguments);
}
/* первый разворот */
function bookIntro(target) {
  if (!target) bkState = 'intro';
  var left = [];
  if (DATA.portraits && DATA.portraits.detective_id) {
    var f = el('div', null, 'bk-portrait');
    var img = prepareBookPhoto();
    f.append(img, el('span', 'Служебное\nудостоверение', 'bk-id-stamp'));
    left.push(f);
  }
  _callSpread(left.push, left, _toConsumableArray(bkBlocks(DATA.book.left)));
  var right = bkBlocks(DATA.book.right);
  bkRender(left, right, [['Назад', function () {
    return bkTurn(bookCover, true);
  }], ['Приступить к расследованию', bookStart, 'primary']], true, target);
  for (var _i35 = 0, _arr22 = ['bkL', 'bkR']; _i35 < _arr22.length; _i35++) {
    var id = _arr22[_i35];
    introSheet((target === null || target === void 0 ? void 0 : target[id]) || document.getElementById(id));
  }
}
function bookStart() {
  mode();
}

/* финал на развороте */
function endingHints() {
  var hints = ['У кого коробка, а у кого конфеты?', 'Что общего у старой книги и протокола снеговиков?', 'Где хору репетировать до праздника?', 'Что требует инструкция?', 'Что будет без замены?', 'Кто может подменить дежурного?', 'Кто сохранил фантик от подаренной конфеты?', 'На какой срок Лис предлагает договор?', 'Кому досталась карамель, а кто остался в коробке?', 'Что примет волшебная почта до сверки?'];
  var missing = DATA.ends.filter(function (e) {
    return !unlocked.has(e.key);
  });
  if (!missing.length) return null;
  var block = el('details', null, 'bk-small');
  block.append(el('summary', 'Намёки на другие концовки (' + missing.length + ')'));
  var _iterator35 = _createForOfIteratorHelper(missing),
    _step35;
  try {
    for (_iterator35.s(); !(_step35 = _iterator35.n()).done;) {
      var e = _step35.value;
      block.append(el('p', '◆ ' + hints[e.key - 1]));
    }
  } catch (err) {
    _iterator35.e(err);
  } finally {
    _iterator35.f();
  }
  block.ontoggle = pageOverflow;
  return block;
}
function bookEnding() {
  bkState = 'ending';
  var e = endingByKey(s.end) || DATA.ends[0];
  var left = [];
  var pic = (DATA.finals || {})[String(e.key)];
  if (pic) {
    var fr = el('div', null, 'bk-illus');
    var img = document.createElement('img');
    img.src = pic;
    img.alt = '';
    fr.append(img);
    left.push(fr);
  }
  left.push(el('div', 'Дело закрыто', 'bk-seal'), el('h1', e.title, 'bk-title'), el('p', e.text), el('p', 'Через год. ' + e.year, 'bk-small'));
  var right = [el('h3', 'Протокол расследования', 'bk-h')];
  var extra = [];
  if (s.deal) extra.push(s.party ? 'Лис получил приглашение.' : 'Праздник не устраивали. Приглашение Лису не понадобилось.');
  if (s.support) extra.push(s.end === 3 ? 'На площади выступил хор снеговиков.' : 'Снеговики получили ключ от морозильного зала.');
  if (s.box && s.end !== 9) extra.push(s.out ? 'Кубик распакован.' : 'Из коробки доносится просьба снять бант.');
  if (extra.length) {
    var ul = el('ul', null, 'bk-list');
    extra.forEach(function (t) {
      return ul.append(el('li', t));
    });
    right.push(ul);
  }
  if (s.early) {
    right.push(el('h4', 'Короткий отчёт'), el('p', '31 декабря, 21:43. Голубь доставил квитанцию Хронометра и открытку. Новый год подтвердил, что получил подарок и выйдет на дежурство. Дело закрыто.'), el('p', '1 января, 00:00. Новый год установил звезду. Наступил январь.'), el('p', 'Из открытки мы знаем, что Новый год передумал. Почему он сначала отказался от дежурства, мы не выяснили.'));
  } else {
    right.push(el('p', protocolVerdict(), 'bk-seal'), protoList(protocolRows(true)));
  }
  right.push(el('p', progressText(), 'bk-small'));
  var remaining = endingHints();
  if (remaining) right.push(remaining);
  right.push(el('p', 'Кубик, секретарь расследования.', 'bk-sign'));
  right.push(el('p', 'Автор игры: Леся Дудник', 'bk-small'));
  bkRender(left, right, [['Новое прохождение', function () {
    bkHide();
    mode();
  }, 'primary'], ['Открыть книгу', bookCover]], true);
}

/* ── запуск ────────────────────────────────────────────── */
try {
  if (localStorage.getItem('buro.big') === '1') document.body.classList.add('big');
} catch (e) {}
(_document$getElementB = document.getElementById('lensBtn')) === null || _document$getElementB === void 0 || _document$getElementB.setAttribute('aria-pressed', String(hint));
(_document$getElementB2 = document.getElementById('bigBtn')) === null || _document$getElementB2 === void 0 || _document$getElementB2.setAttribute('aria-pressed', String(document.body.classList.contains('big')));
fitCanvas();
decorateIcons();
function setupNavTips() {
  var tip = document.createElement('div');
  tip.id = 'navTip';
  tip.hidden = true;
  document.body.append(tip);
  var _iterator36 = _createForOfIteratorHelper(document.querySelectorAll('header nav button')),
    _step36;
  try {
    var _loop14 = function _loop14() {
      var btn = _step36.value;
      btn.removeAttribute('title');
      function show() {
        var on = btn.getAttribute('aria-pressed') === 'true';
        var names = {
          lensBtn: on ? 'Скрыть названия объектов' : 'Показать названия объектов',
          bigBtn: on ? 'Обычный текст' : 'Крупный текст',
          fxBtn: 'анимацию и свет',
          musicBtn: 'музыку',
          sfxBtn: 'звуковые эффекты'
        };
        var action = ['fxBtn', 'musicBtn', 'sfxBtn'].includes(btn.id) ? on ? 'Выключить ' : 'Включить ' : '';
        tip.textContent = btn.dataset.ico === 'full' ? document.fullscreenElement ? 'Выйти из полноэкранного режима' : 'Полный экран' : btn.dataset.ico === 'cube' ? 'Подсказка Кубика' : action + (names[btn.id] || btn.getAttribute('aria-label'));
        tip.hidden = false;
        var r = btn.getBoundingClientRect();
        tip.style.top = r.bottom + 7 + 'px';
        tip.style.left = Math.max(5, Math.min(innerWidth - tip.offsetWidth - 5, r.left + (r.width - tip.offsetWidth) / 2)) + 'px';
      }
      btn.onpointerenter = function (e) {
        if (e.pointerType === 'mouse') show();
      };
      btn.onfocus = function () {
        if (btn.matches(':focus-visible')) show();
      };
      btn.onblur = btn.onpointerleave = hideTip;
      btn.addEventListener('click', hideTip);
    };
    for (_iterator36.s(); !(_step36 = _iterator36.n()).done;) {
      _loop14();
    }
  } catch (err) {
    _iterator36.e(err);
  } finally {
    _iterator36.f();
  }
  function hideTip() {
    tip.hidden = true;
  }
  window.addEventListener('scroll', hideTip, true);
  window.addEventListener('resize', hideTip);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') hideTip();
  });
}
setupNavTips();
renderBag();
var rotateHint = document.getElementById('rotateHint');
var portraitScreen = matchMedia('(orientation: portrait) and (max-width: 900px)');
rotateHint.oncancel = function (e) {
  return e.preventDefault();
};
function syncOrientation() {
  if (portraitScreen.matches) {
    held = {};
    if (!rotateHint.open) {
      window.buroDialog(rotateHint);
      rotateHint.showModal();
    }
  } else if (rotateHint.open) {
    rotateHint.close();
    if (!d.open && !bkEl().hidden) focusBook();
  }
}
// Пауза платформы не меняет выбранные пользователем настройки музыки и эффектов.
var platformOwnsAudioPause = false;
var platformAudioQueue = Promise.resolve();
function syncPlatformPause() {
  if (window.YandexBridge.isPaused()) held = {};
  platformAudioQueue = platformAudioQueue.then(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          if (SFX) {
            _context3.n = 1;
            break;
          }
          return _context3.a(2);
        case 1:
          if (!window.YandexBridge.isPaused()) {
            _context3.n = 3;
            break;
          }
          if (!(SFX.state === 'running')) {
            _context3.n = 2;
            break;
          }
          platformOwnsAudioPause = true;
          _context3.n = 2;
          return SFX.suspend();
        case 2:
          _context3.n = 4;
          break;
        case 3:
          if (!platformOwnsAudioPause) {
            _context3.n = 4;
            break;
          }
          platformOwnsAudioPause = false;
          _context3.n = 4;
          return SFX.resume();
        case 4:
          return _context3.a(2);
      }
    }, _callee3);
  }))).catch(function (err) {
    return console.warn('Не удалось изменить состояние звука:', err);
  });
}
window.YandexBridge.onPauseChange(syncPlatformPause);
document.addEventListener('contextmenu', function (event) {
  return event.preventDefault();
});
function prepareGame() {
  return _prepareGame.apply(this, arguments);
}
function _prepareGame() {
  _prepareGame = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
    var _document$fonts2;
    var bar, status, images, tick, results, retry, _retry, _t2;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.p = _context6.n) {
        case 0:
          bar = bootScreen.querySelector('progress');
          status = bootScreen.querySelector('span');
          bookCover();
          images = [].concat(_toConsumableArray(art), _toConsumableArray(Object.values(npcImages)), _toConsumableArray(document.querySelectorAll('#bk img')));
          bar.max = images.length + 1;
          bar.value = 0;
          tick = function tick() {
            bar.value++;
            status.textContent = 'Подготовка дела · ' + Math.floor(100 * bar.value / bar.max) + '%';
          };
          _context6.n = 1;
          return Promise.allSettled([].concat(_toConsumableArray(images.map(function (img) {
            return Promise.resolve().then(function () {
              if (typeof img.decode === 'function') return img.decode();
              if (img.complete) return img.naturalWidth ? undefined : Promise.reject(new Error('Изображение не загружено'));
              return new Promise(function (resolve, reject) {
                img.addEventListener('load', resolve, {
                  once: true
                });
                img.addEventListener('error', reject, {
                  once: true
                });
              });
            }).finally(tick);
          })), [Promise.resolve((_document$fonts2 = document.fonts) === null || _document$fonts2 === void 0 ? void 0 : _document$fonts2.ready).finally(tick)]));
        case 1:
          results = _context6.v;
          if (!art.some(function (img, i) {
            return results[i].status === 'rejected' && !img.naturalWidth;
          })) {
            _context6.n = 2;
            break;
          }
          bar.hidden = true;
          status.textContent = 'Не удалось загрузить локации. ';
          retry = el('button', 'Повторить');
          retry.onclick = function () {
            return location.reload();
          };
          status.after(retry);
          retry.focus();
          return _context6.a(2);
        case 2:
          // Не открываем интерактивный экран до инициализации SDK и определения языка.
          status.textContent = 'Подключаем Яндекс Игры…';
          _context6.p = 3;
          _context6.n = 4;
          return window.YandexBridge.initialized;
        case 4:
          _context6.n = 6;
          break;
        case 5:
          _context6.p = 5;
          _t2 = _context6.v;
          console.warn('Не удалось подключить SDK Яндекс Игр:', _t2);
          bar.hidden = true;
          status.textContent = 'Не удалось подключить Яндекс Игры. Проверьте соединение и попробуйте снова.';
          _retry = el('button', 'Повторить');
          _retry.onclick = function () {
            return location.reload();
          };
          status.after(_retry);
          _retry.focus();
          return _context6.a(2);
        case 6:
          bootScreen.close();
          enter(s.at || 0);
          focusBook();
          if (portraitScreen.addEventListener) portraitScreen.addEventListener("change", syncOrientation);else portraitScreen.addListener(syncOrientation);
          syncOrientation();
          window.YandexBridge.ready();
          requestAnimationFrame(draw);
        case 7:
          return _context6.a(2);
      }
    }, _callee6, null, [[3, 5]]);
  }));
  return _prepareGame.apply(this, arguments);
}
prepareGame();
