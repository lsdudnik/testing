/* Облако Яндекс Игр: локальная копия остаётся основной и доступна без сети. */
(function () {
  'use strict';
  const STORY = 'buro.story.3', ENDINGS = 'buro.endings', CLOUD_KEY = 'buroSave';
  const INTERVAL = 4000, START_TIMEOUT = 6000, RETRY = 15000;
  let player = null, timer = null, writing = false, dirty = false, lastWrite = 0;
  let writeTimes = [];
  let syncStatus = 'local';

  function readLocal() {
    const story = localStorage.getItem(STORY), endings = localStorage.getItem(ENDINGS);
    if (story === null && endings === null) return null;
    const value = { version: 1, story, endings };
    if (!valid(value)) throw new Error('Некорректное локальное сохранение');
    return value;
  }
  function utf8Size(text) {
    let size = 0;
    for (let i = 0; i < text.length; i++) {
      const c = text.charCodeAt(i);
      if (c < 0x80) size++;
      else if (c < 0x800) size += 2;
      else if (c >= 0xd800 && c <= 0xdbff && i + 1 < text.length &&
               text.charCodeAt(i + 1) >= 0xdc00 && text.charCodeAt(i + 1) <= 0xdfff) { size += 4; i++; }
      else size += 3;
    }
    return size;
  }
  function valid(value) {
    if (!value || value.version !== 1 || (value.story !== null && typeof value.story !== 'string') ||
        (value.endings !== null && typeof value.endings !== 'string')) return false;
    if ((value.story || '').length + (value.endings || '').length > 150000 ||
        utf8Size(JSON.stringify({ [CLOUD_KEY]: value })) > 190000) return false;
    try {
      if (value.story !== null) {
        const parsed = JSON.parse(value.story);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return false;
      }
      if (value.endings !== null) {
        const parsed = JSON.parse(value.endings);
        if (!Array.isArray(parsed) || !parsed.every(x => Number.isInteger(x))) return false;
      }
      return true;
    } catch (_) { return false; }
  }
  function same(a, b) {
    return a.story === b.story && a.endings === b.endings;
  }
  function install(value) {
    const beforeStory = localStorage.getItem(STORY), beforeEndings = localStorage.getItem(ENDINGS);
    function put(key, data) { if (data === null) localStorage.removeItem(key); else localStorage.setItem(key, data); }
    try { put(STORY, value.story); put(ENDINGS, value.endings); }
    catch (error) {
      try { put(STORY, beforeStory); put(ENDINGS, beforeEndings); } catch (_) {}
      throw error;
    }
  }
  function schedule(delay) {
    if (!player || timer !== null || writing || !dirty) return;
    timer = setTimeout(() => { timer = null; write(); }, delay);
  }
  function changed() {
    if (!player) return;
    dirty = true;
    schedule(Math.max(0, INTERVAL - (Date.now() - lastWrite)));
  }
  function write() {
    if (!player || writing || !dirty) return;
    const now = Date.now();
    writeTimes = writeTimes.filter(time => now - time < 300000);
    if (writeTimes.length >= 90) { schedule(Math.max(1, 300001 - (now - writeTimes[0]))); return; }
    let value;
    try { value = readLocal(); } catch (_) { syncStatus = 'retry'; schedule(RETRY); return; }
    if (!value) { dirty = false; return; }
    writing = true; dirty = false; lastWrite = Date.now(); writeTimes.push(lastWrite);
    Promise.resolve().then(() => player.setData({ [CLOUD_KEY]: value }, true)).then(() => {
      writing = false; syncStatus = 'ready';
      if (dirty) schedule(Math.max(0, INTERVAL - (Date.now() - lastWrite)));
    }, () => {
      writing = false; dirty = true; syncStatus = 'retry'; schedule(RETRY);
    });
  }
  function timeout(promise) {
    return new Promise((resolve, reject) => {
      const id = setTimeout(() => reject(new Error('Истекло время подключения облака')), START_TIMEOUT);
      Promise.resolve(promise).then(value => { clearTimeout(id); resolve(value); }, error => { clearTimeout(id); reject(error); });
    });
  }
  // choose(local, remote) возвращает 'local' или 'cloud'; при ошибке работа только локально.
  async function prepare(getPlayer, choose) {
    try {
      if (typeof getPlayer !== 'function') return false;
      const result = await timeout(Promise.resolve().then(getPlayer).then(async candidate => {
        if (!candidate || typeof candidate.getData !== 'function' || typeof candidate.setData !== 'function') throw new Error('Облако недоступно');
        return { candidate, data: await candidate.getData([CLOUD_KEY]) };
      }));
      const local = readLocal();
      if (!result.data || typeof result.data !== 'object' || Array.isArray(result.data)) throw new Error('Некорректный ответ облака');
      const remote = result.data[CLOUD_KEY] !== undefined ? result.data[CLOUD_KEY] : null;
      if (remote !== null && !valid(remote)) throw new Error('Некорректное облачное сохранение');
      if (local && remote && !same(local, remote)) {
        const choice = await choose(local, remote);
        if (choice === 'cloud') install(remote);
        else if (choice !== 'local') throw new Error('Выбор сохранения отменён');
      } else if (!local && remote) install(remote);
      player = result.candidate; syncStatus = 'ready';
      if (local && (!remote || !same(local, remote)) && (!remote || same(readLocal(), local))) changed();
      return true;
    } catch (error) {
      console.warn('Облачное сохранение недоступно в этой сессии:', error);
      return false;
    }
  }
  function flush() {
    if (!player || !dirty || writing) return;
    if (timer !== null) { clearTimeout(timer); timer = null; }
    write();
  }
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
  window.YandexCloud = Object.freeze({ prepare, changed, status: () => syncStatus });
})();
