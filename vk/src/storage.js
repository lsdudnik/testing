/* VK Storage ограничивает размер значения. Двойной буфер: указатель меняется только после записи всех частей. */
(function () {
  'use strict';
  var PREFIX = 'buro_save_', HEAD = PREFIX + 'head', SIZE = 1800, MAX_PARTS = 40;
  var active = null, observedHead = null, interval = 4000;
  function send(name, params) { return window.VKGame.send(name, params); }
  async function get(keys) {
    var result = await send('VKWebAppStorageGet', {keys: keys});
    if (!result || !Array.isArray(result.keys)) throw new Error('Некорректный ответ VK Storage');
    var resultMap = {};
    result.keys.forEach(function (item) {
      if (!item || keys.indexOf(item.key) < 0 || typeof item.value !== 'string' || Object.prototype.hasOwnProperty.call(resultMap, item.key)) throw new Error('Некорректное значение VK Storage');
      resultMap[item.key] = item.value;
    });
    keys.forEach(function (key) { if (!Object.prototype.hasOwnProperty.call(resultMap, key)) throw new Error('Отсутствует ключ VK Storage'); });
    return resultMap;
  }
  async function set(key, value) {
    var result = await send('VKWebAppStorageSet', {key:key, value:value});
    if (!result || result.result !== true) throw new Error('Ошибка записи VK Storage');
  }
  function partKey(slot, i) { return PREFIX + slot + '_' + i; }
  async function getData() {
    var head = (await get([HEAD]))[HEAD];
    if (!head) { active = null; observedHead = ''; return {}; }
    var meta = JSON.parse(head);
    if (!meta || (meta.slot !== 'a' && meta.slot !== 'b') || !Number.isInteger(meta.parts) || meta.parts < 1 || meta.parts > MAX_PARTS || !Number.isInteger(meta.length) || meta.length < 1 || meta.length > MAX_PARTS * SIZE) throw new Error('Некорректный указатель сохранения VK');
    var keys = [];
    for (var i = 0; i < meta.parts; i++) keys.push(partKey(meta.slot, i));
    var parts = await get(keys);
    var text = keys.map(function (key) { return parts[key]; }).join('');
    if (text.length !== meta.length || !/^[A-Za-z0-9+/]*={0,2}$/.test(text)) throw new Error('Сохранение VK загружено не полностью');
    var value = JSON.parse(decodeURIComponent(escape(atob(text))));
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Некорректное сохранение VK');
    active = meta.slot; observedHead = head;
    return value;
  }
  async function setData(value) {
    var text = btoa(unescape(encodeURIComponent(JSON.stringify(value))));
    var count = Math.ceil(text.length / SIZE);
    if (!count || count > MAX_PARTS) throw new Error('Сохранение слишком велико для VK Storage');
    // Не затираем изменения другого устройства или неясный результат прошлой записи.
    var currentHead = (await get([HEAD]))[HEAD];
    if (observedHead === null || currentHead !== observedHead) throw new Error('Сохранение VK изменилось на другом устройстве: перезапустите игру');
    interval = Math.max(4000, (count + 2) * 8000);
    var slot = active === 'a' ? 'b' : 'a';
    for (var i = 0; i < count; i++) await set(partKey(slot, i), text.slice(i * SIZE, (i + 1) * SIZE));
    var newHead = JSON.stringify({slot:slot, parts:count, length:text.length, revision:Date.now() + '-' + Math.random().toString(36).slice(2)});
    await set(HEAD, newHead);
    active = slot; observedHead = newHead;
  }
  window.VKStorage = Object.freeze({getData:getData, setData:setData, minInterval:function () { return interval; }});
})();
