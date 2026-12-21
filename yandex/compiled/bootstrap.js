function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
// SDK загружается до движка: платформа должна успеть подготовить хранилище.
window.YandexBridge.initialized.then(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
  var status, script;
  return _regenerator().w(function (_context) {
    while (1) switch (_context.n) {
      case 0:
        status = bootScreen.querySelector('span');
        status.textContent = 'Подготавливаем изображения…';
        _context.n = 1;
        return prepareImages();
      case 1:
        status.textContent = 'Проверяем сохранения…';
        _context.n = 2;
        return window.YandexCloud.prepare(window.YandexBridge.getPlayer, function (local, cloud) {
          return new Promise(function (resolve) {
            status.textContent = 'На устройстве и в облаке разные прохождения. Какое продолжить? Выбранное сохранение заменит другое.';
            var choices = document.createElement('div');
            choices.className = 'cloud-choice';
            function option(title, value, data) {
              var button = document.createElement('button');
              var details = document.createElement('small');
              var state = data.story ? JSON.parse(data.story) : {};
              var endings = data.endings ? JSON.parse(data.endings) : [];
              var count = DATA.scenes.filter(function (scene) {
                return state[scene.id];
              }).length;
              button.textContent = title;
              details.textContent = 'Сцен: ' + count + ' из ' + DATA.scenes.length + ' · концовок: ' + endings.length + ' · подсказок: ' + (state.hints || 0);
              button.append(details);
              button.onclick = function () {
                choices.remove();
                resolve(value);
              };
              return button;
            }
            var localButton = option('На этом устройстве', 'local', local);
            choices.append(localButton, option('В облаке', 'cloud', cloud));
            status.after(choices);
            localButton.focus();
          });
        });
      case 2:
        status.textContent = 'Загружаем материалы дела…';
        script = document.createElement('script');
        script.src = './compiled/game.js';
        script.onerror = function () {
          return showStartupError();
        };
        document.body.append(script);
      case 3:
        return _context.a(2);
    }
  }, _callee);
}))).catch(showStartupError);
function showStartupError() {
  var screen = document.getElementById('boot');
  var bar = screen.querySelector('progress');
  var status = screen.querySelector('span');
  bar.hidden = true;
  status.textContent = 'Не удалось загрузить игру. Проверьте соединение и попробуйте снова.';
  var retry = document.createElement('button');
  retry.textContent = 'Повторить';
  retry.onclick = function () {
    return location.reload();
  };
  status.after(retry);
  retry.focus();
}

// Старые Safari не декодируют WebP. Подменяем встроенные ресурсы на PNG,
// только когда браузер действительно не поддерживает WebP.
function prepareImages() {
  var canvas = document.createElement('canvas');
  if (canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0) return Promise.resolve();
  return new Promise(function (resolve, reject) {
    var request = new XMLHttpRequest();
    request.open('GET', './legacy-images/map.json', true);
    request.timeout = 20000;
    request.ontimeout = function () {
      return reject(new Error('Истекло время загрузки изображений'));
    };
    request.onload = function () {
      try {
        var _replace = function replace(value) {
          if (typeof value === 'string' && value.indexOf('data:image/webp;base64,') === 0) {
            var name = map[value.slice('data:image/webp;base64,'.length, 'data:image/webp;base64,'.length + 32)];
            if (!name) throw new Error('Не найдено изображение');
            return './legacy-images/' + name;
          }
          if (value && _typeof(value) === 'object') Object.keys(value).forEach(function (key) {
            value[key] = _replace(value[key]);
          });
          return value;
        };
        if (request.status < 200 || request.status >= 300) throw new Error('Нет списка изображений');
        var map = JSON.parse(request.responseText);
        _replace(DATA);
        _replace(ART);
        resolve();
      } catch (error) {
        reject(error);
      }
    };
    request.onerror = reject;
    request.send();
  });
}
function toggleFullscreen() {
  if (document.fullscreenElement && document.exitFullscreen) return document.exitFullscreen();
  var root = document.documentElement;
  var request = root.requestFullscreen || root.webkitRequestFullscreen;
  if (request) return request.call(root);
}
