'use strict';
// Генерируем платформенную копию из проверенной базы, не меняя другие версии.
const fs = require('node:fs');
const path = require('node:path');
const babel = require('@babel/core');
const acorn = require('acorn');
const root = __dirname, base = path.resolve(root, '../yandex'), dist = path.join(root, 'dist');
fs.rmSync(dist, {recursive:true, force:true});
fs.mkdirSync(path.join(dist,'compiled'), {recursive:true});
function copy(from,to) { fs.cpSync(from,to,{recursive:true}); }
for (const name of ['compat.js','legacy.css','vendor','legacy-images']) copy(path.join(base,name),path.join(dist,name));
copy(path.join(root,'node_modules/@vkontakte/vk-bridge/dist/browser.min.js'),path.join(dist,'vendor/vk-bridge.min.js'));
copy(path.join(root,'VK-BRIDGE-LICENSE.txt'),path.join(dist,'vendor/vk-bridge.LICENSE'));
copy(path.join(root,'src/ui.css'),path.join(dist,'ui.css'));
function replaceOnce(text, before, after, label) {
  if (text.split(before).length !== 2) throw new Error('Ожидалось ровно одно совпадение: ' + label);
  return text.replace(before,after);
}
function compile(name, source) {
  const output = babel.transformSync(source, {babelrc:false,configFile:false,sourceType:'script',comments:true,
    presets:[[require('@babel/preset-env'),{targets:{ios:'9',chrome:'40'},modules:false}]]}).code + '\n';
  acorn.parse(output,{ecmaVersion:5});
  fs.writeFileSync(path.join(dist,'compiled',name+'.js'),output);
}
const src = name => fs.readFileSync(path.join(root,'src',name+'.js'),'utf8');
compile('platform',src('platform'));
compile('ui',src('ui'));
compile('storage',src('storage'));
let cloud = fs.readFileSync(path.join(base,'cloud.js'),'utf8')
  .replaceAll('YandexCloud','VKCloud').replaceAll('buro.story.3','vk.buro.story.3').replaceAll('buro.endings','vk.buro.endings')
  .replace('const INTERVAL = 4000, START_TIMEOUT = 6000, RETRY = 15000;', 'const START_TIMEOUT = 12000, RETRY = 60000;\n  const interval = () => player && player.minInterval ? player.minInterval() : 4000;')
  .replaceAll('INTERVAL - (Date.now() - lastWrite)', 'interval() - (Date.now() - lastWrite)')
  .replace("if (!player || !dirty || writing) return;\n    if (timer !== null)", "if (!player || !dirty || writing || Date.now() - lastWrite < interval()) return;\n    if (timer !== null)");
compile('cloud',cloud);
let bootstrap = fs.readFileSync(path.join(base,'bootstrap.js'),'utf8')
  .replaceAll('YandexBridge','VKGame').replaceAll('YandexCloud','VKCloud');
bootstrap = replaceOnce(bootstrap,'window.VKCloud.prepare(window.VKGame.getPlayer,',
  'window.VKCloud.prepare(() => window.VKGame.isAvailable() ? window.VKStorage : null,','storage provider');
compile('bootstrap',bootstrap);
let game = fs.readFileSync(path.join(base,'game.js'),'utf8').replaceAll('YandexBridge','VKGame').replaceAll('YandexCloud','VKCloud')
  .replaceAll("'buro.","'vk.buro.").replaceAll("'buro3112.","'vk.buro3112.")
  .replaceAll('Яндекс Игры','VK').replaceAll('SDK Яндекс Игр','VK Bridge');
game = replaceOnce(game,"    solution.textContent=q.solutionUnlocked?'Подробное решение':'Решение за рекламу';",
  "    solution.textContent=q.solutionUnlocked?'Подробное решение':'Решение за рекламу';\n    solution.hidden=!q.solutionUnlocked && !window.VKGame.adsAvailable();",'ad availability');
game = replaceOnce(game,"  BuroFX.front(a, room, t, dt, RM);\n\n  a.font =",
  "  BuroFX.front(a, room, t, dt, RM);\n  window.VKUI.drawExitGuide(a,spots);\n\n  a.font =",'exit guide');
game = replaceOnce(game,"    if(talk) img.onload=()=>fitDialoguePortrait(img,src);",
  "    if(talk) window.VKUI.preparePortrait(frame,img,src,fitDialoguePortrait);",'portrait rendering');
game = replaceOnce(game,"  update();\n  show(titles[id],[wrap]);", "  update();\n  show(titles[id],[wrap]);\n  window.VKUI.refreshPuzzleAds(live,update);",'ad refresh');
compile('game',game);
let html = fs.readFileSync(path.join(base,'index.html'),'utf8');
html = replaceOnce(html,'<script src="./compiled/yandex.js"></script>',
  '<script src="./vendor/vk-bridge.min.js"></script>\n<script src="./compiled/platform.js"></script>\n<script src="./compiled/ui.js"></script>\n<script src="./compiled/storage.js"></script>','SDK script');
html = replaceOnce(html, '</head>', '<link rel="stylesheet" href="./ui.css">\n</head>', 'VK UI style');
fs.writeFileSync(path.join(dist,'index.html'),html);
// Контроль, что не попали вызовы SDK Яндекса и исполнение остаётся изолированным.
for(const name of ['platform','ui','storage','cloud','bootstrap','game']) {
  const text=fs.readFileSync(path.join(dist,'compiled',name+'.js'),'utf8');
  if (/YandexBridge|YandexCloud|YaGames|\/sdk\.js/.test(text)) throw Error('Обнаружен вызов Яндекс SDK: '+name);
}
console.log('VK-сборка создана в vk/dist. Опубликовать её можно только после реальной проверки.');
