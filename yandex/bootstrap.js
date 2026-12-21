// SDK загружается до движка: платформа должна успеть подготовить хранилище.
window.YandexBridge.initialized.then(async () => {
  const status = bootScreen.querySelector('span');
  status.textContent = 'Подготавливаем изображения…';
  await prepareImages();
  status.textContent = 'Проверяем сохранения…';
  await window.YandexCloud.prepare(window.YandexBridge.getPlayer, (local, cloud) => new Promise(resolve => {
    status.textContent = 'На устройстве и в облаке разные прохождения. Какое продолжить? Выбранное сохранение заменит другое.';
    const choices = document.createElement('div');
    choices.className = 'cloud-choice';
    function option(title, value, data) {
      const button = document.createElement('button');
      const details = document.createElement('small');
      const state = data.story ? JSON.parse(data.story) : {};
      const endings = data.endings ? JSON.parse(data.endings) : [];
      const count = DATA.scenes.filter(scene => state[scene.id]).length;
      button.textContent = title;
      details.textContent = 'Сцен: ' + count + ' из ' + DATA.scenes.length + ' · концовок: ' + endings.length + ' · подсказок: ' + (state.hints || 0);
      button.append(details);
      button.onclick = () => { choices.remove(); resolve(value); };
      return button;
    }
    const localButton = option('На этом устройстве', 'local', local);
    choices.append(localButton, option('В облаке', 'cloud', cloud));
    status.after(choices);
    localButton.focus();
  }));
  status.textContent = 'Загружаем материалы дела…';
  const script = document.createElement('script');
  script.src = './compiled/game.js';
  script.onerror = () => showStartupError();
  document.body.append(script);
}).catch(showStartupError);
function showStartupError() {
  const screen = document.getElementById('boot');
  const bar = screen.querySelector('progress');
  const status = screen.querySelector('span');
  bar.hidden = true;
  status.textContent = 'Не удалось загрузить игру. Проверьте соединение и попробуйте снова.';
  const retry = document.createElement('button');
  retry.textContent = 'Повторить';
  retry.onclick = () => location.reload();
  status.after(retry);
  retry.focus();
}

// Старые Safari не декодируют WebP. Подменяем встроенные ресурсы на PNG,
// только когда браузер действительно не поддерживает WebP.
function prepareImages() {
  const canvas = document.createElement('canvas');
  if (canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open('GET', './legacy-images/map.json', true);
    request.timeout = 20000;
    request.ontimeout = () => reject(new Error('Истекло время загрузки изображений'));
    request.onload = () => {
      try {
        if (request.status < 200 || request.status >= 300) throw new Error('Нет списка изображений');
        const map = JSON.parse(request.responseText);
        function replace(value) {
          if (typeof value === 'string' && value.indexOf('data:image/webp;base64,') === 0) {
            const name = map[value.slice('data:image/webp;base64,'.length, 'data:image/webp;base64,'.length + 32)];
            if (!name) throw new Error('Не найдено изображение');
            return './legacy-images/' + name;
          }
          if (value && typeof value === 'object') Object.keys(value).forEach(key => { value[key] = replace(value[key]); });
          return value;
        }
        replace(DATA); replace(ART); resolve();
      } catch (error) { reject(error); }
    };
    request.onerror = reject;
    request.send();
  });
}
function toggleFullscreen() {
  if (document.fullscreenElement && document.exitFullscreen) return document.exitFullscreen();
  const root = document.documentElement;
  const request = root.requestFullscreen || root.webkitRequestFullscreen;
  if (request) return request.call(root);
}
