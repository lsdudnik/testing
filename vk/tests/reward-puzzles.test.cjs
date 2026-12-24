'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {transformGame}=require('../src/transform.cjs');
const source=transformGame(fs.readFileSync(path.join(__dirname,'../../yandex/game.js'),'utf8'));
const puzzles=source.slice(source.indexOf('const puzzles = (() => {'),source.indexOf('/* ── книга:'));
function setup(level=1) {
  let shown,ad, saved, count=0, isLive=true;
  const storage={};
  function el(tag,text,cls) {
    return {tag,textContent:text??'',className:cls,children:[],dataset:{},style:{setProperty(){}},
      classList:{add(){},remove(){},toggle(){}},append(...items){this.children.push(...items)},
      prepend(...items){this.children.unshift(...items)},replaceChildren(...items){this.children=items},
      setAttribute(){},getContext(){return {fillRect(){},clearRect(){}}}};
  }
  const ctx={s:{difficulty:level,notes:{}},el,sfxOn:false,sfxPlay(){},
    save(){saved=JSON.parse(JSON.stringify(ctx.s))},show(...args){shown=args},
    localStorage:{getItem:k=>storage[k]??null,setItem:(k,v)=>{storage[k]=String(v)}},
    d:{open:true,contains(){return isLive},classList:{add(){}},querySelector(){return {disabled:false}}},
    window:{VKGame:{interstitial(done){done()},wait(){return Promise.resolve()}},VKUI:{
      refreshPuzzleAds(){},requestAdReward(description,reward,fail){count++;ad={description,reward,fail}}
    }},console,Math,Map,Set,JSON};
  vm.createContext(ctx);vm.runInContext(puzzles+';globalThis.api=puzzles;',ctx);
  const all=node=>[node,...(node.children||[]).flatMap(all)];
  function button(label){return (shown[1]||[]).flatMap(all).find(n=>n.tag==='button'&&n.textContent===label)}
  function status(){return all(shown[1][0]).find(n=>n.className?.startsWith('pz-status')).textContent}
  return {ctx,button,status,get ad(){return ad},get adCount(){return count},get saved(){return saved},get shown(){return shown},setLive(v){isLive=v}};
}
test('each puzzle offers exactly two free hints and saves the rewarded third',()=>{
  for(const id of ['post','hand','refusal','talk']) {
    const t=setup();t.ctx.api.open(id,()=>{});
    t.button('Кубик · подсказка 1 из 2').onclick();
    t.button('Кубик · подсказка 2 из 2').onclick();
    assert.equal(t.adCount,0,id);assert.equal(t.ctx.s.puzzles[id].runs[1].hints,2,id);
    if(id==='talk')t.ctx.s.puzzles[id].runs[1].notes=[0,1,2,3,4,0,1];
    t.button('Третья подсказка за рекламу').onclick();assert.equal(t.ad.description,'получить третью подсказку');
    t.ad.fail();assert.notEqual(t.ctx.s.puzzles[id].runs[1].thirdHintUnlocked,true,id);
    t.button('Третья подсказка за рекламу').onclick();t.ad.reward();
    assert.equal(t.saved.puzzles[id].runs[1].thirdHintUnlocked,true,id);assert.ok(t.status().length>10,id);
    t.ctx.api.open(id,()=>{});const count=t.adCount;t.button('Третья подсказка').onclick();
    assert.equal(t.adCount,count,'already granted hint stays free: '+id);
  }
});
test('third hint reward survives closing and reopening the puzzle',()=>{
  const t=setup();t.ctx.api.open('post',()=>{});t.button('Кубик · подсказка 1 из 2').onclick();t.button('Кубик · подсказка 2 из 2').onclick();
  t.button('Третья подсказка за рекламу').onclick();t.setLive(false);t.ad.reward();
  assert.equal(t.saved.puzzles.post.runs[1].thirdHintUnlocked,true);
  t.setLive(true);t.ctx.api.open('post',()=>{});t.button('Третья подсказка').onclick();assert.equal(t.adCount,1);assert.match(t.status(),/Начните сначала/);
});
test('unstarted melody cannot spend a reward on a non-answer',()=>{
  const t=setup();t.ctx.api.open('talk',()=>{});t.button('Кубик · подсказка 1 из 2').onclick();t.button('Кубик · подсказка 2 из 2').onclick();
  t.button('Третья подсказка за рекламу').onclick();assert.equal(t.adCount,0);assert.match(t.status(),/Сначала нажмите/);
});
test('skip is never granted after failure and is applied only after reward',()=>{
  const t=setup();t.ctx.api.open('post',()=>{});t.button('Пропустить за рекламу').onclick();
  assert.equal(t.ad.description,'пропустить эту головоломку');t.ad.fail();assert.equal(t.ctx.s.puzzles.post.done,undefined);
  t.button('Пропустить за рекламу').onclick();t.ad.reward();assert.equal(t.saved.puzzles.post.done,'skipped');
});
test('skip reward survives closing the puzzle until reopening',()=>{
  const t=setup();t.ctx.api.open('post',()=>{});t.button('Пропустить за рекламу').onclick();
  t.setLive(false);t.ad.reward();assert.equal(t.saved.puzzles.post.rewardedSkip,true);assert.equal(t.ctx.s.puzzles.post.done,undefined);
  t.setLive(true);t.ctx.api.open('post',()=>{});assert.equal(t.saved.puzzles.post.done,'skipped');assert.equal(t.saved.puzzles.post.rewardedSkip,undefined);
});
test('earlier rewarded solutions remain available and old free hints do not grant a new reward',()=>{
  const t=setup();t.ctx.s.puzzles={post:{runs:{1:{hints:3}}}};t.ctx.api.open('post',()=>{});
  assert.ok(t.button('Третья подсказка за рекламу'));assert.equal(t.ctx.s.puzzles.post.runs[1].hints,2);
  const v=setup();v.ctx.s.puzzles={post:{runs:{1:{hints:3,solutionUnlocked:true}}}};v.ctx.api.open('post',()=>{});
  assert.ok(v.button('Третья подсказка'));v.button('Третья подсказка').onclick();assert.equal(v.adCount,0);
  assert.equal(v.button('Подробное решение').hidden,false);
});
test('initial difficulty and raising difficulty remain free; all reductions need a reward',()=>{
  const t=setup(1);let chosen=null;
  t.ctx.api.selectLevel(null,n=>{chosen=n},()=>{});t.button('Лёгкий').onclick();t.shown[2][1][1]();
  assert.equal(chosen,0);assert.equal(t.adCount,0);
  t.ctx.api.selectLevel(1,n=>{chosen=n},()=>{});t.button('Сложный').onclick();t.shown[2][1][1]();
  assert.equal(chosen,2);assert.equal(t.adCount,0);
  t.ctx.api.settings(()=>{});t.button('Лёгкий').onclick();t.shown[2][1][1]();
  assert.equal(t.ad.description,'понизить сложность до «Лёгкий»');assert.equal(t.ctx.s.difficulty,1);
  t.ad.fail();assert.equal(t.ctx.s.difficulty,1);assert.equal(t.shown[0],'Реклама недоступна');
  t.ctx.api.settings(()=>{});t.button('Лёгкий').onclick();t.shown[2][1][1]();t.ad.reward();assert.equal(t.saved.difficulty,0);
  const p=setup(2);p.ctx.api.open('post',()=>{});p.button('Сложность · Сложный').onclick();
  p.button('Лёгкий').onclick();p.shown[2][1][1]();assert.match(p.ad.description,/понизить сложность/);
  p.ad.reward();assert.equal(p.saved.difficulty,0);
});
