'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..','dist');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
test('generated build initializes VK early and avoids Yandex SDK',()=>{
  const html=read('index.html');
  assert.ok(html.indexOf('vendor/vk-bridge.min.js') < html.indexOf('compiled/platform.js'));
  assert.ok(html.indexOf('compiled/platform.js') < html.indexOf('compiled/storage.js'));
  for(const file of ['index.html','compiled/platform.js','compiled/ui.js','compiled/storage.js','compiled/cloud.js','compiled/bootstrap.js','compiled/game.js']) {
    assert.doesNotMatch(read(file),/YandexBridge|YandexCloud|YaGames|\/sdk\.js/);
  }
});
test('game keeps attribution, free hint and separate storage keys',()=>{
  const game=read('compiled/game.js');
  for(const text of ['Автор игры: Леся Дудник','Пропустить за рекламу','Третья подсказка за рекламу','vk.buro.story.3','vk.buro.endings'])assert.ok(game.includes(text),text);
  assert.match(game,/thirdHintUnlocked/);
  assert.match(game,/requestAdReward/);
  assert.match(game,/VKUI\.preparePortrait/);
  assert.match(game,/VKUI\.refreshPuzzleAds/);
  assert.match(game,/VKUI\.drawExitGuide/);
  assert.match(read('ui.css'),/grid-template-columns:\s*repeat\(var\(--n\),\s*minmax\(0,\s*1fr\)\)/);
  assert.match(read('ui.css'),/min-width:\s*0/);
  assert.ok(read('index.html').includes('href="./ui.css"'));
  assert.ok(read('index.html').includes('compiled/ui.js'));
});
test('hosting configuration targets the registered game and existing entry point',()=>{
  const cfg=JSON.parse(fs.readFileSync(path.join(__dirname,'..','vk-hosting-config.json'),'utf8'));
  assert.equal(cfg.app_id,54994231);
  assert.equal(cfg.static_path,'dist');
  for(const platform of ['mobile','web','mvk']) {
    assert.equal(cfg.endpoints[platform],'index.html');
    assert.ok(fs.existsSync(path.join(root,cfg.endpoints[platform])));
  }
  assert.equal(cfg.noprompt,undefined);
});
