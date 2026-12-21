'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'game.js'), 'utf8');
const puzzleSource = source.slice(source.indexOf('const puzzles = (() => {'), source.indexOf('/* ── книга:'));
function setup(level = 0) {
  let shown, rewardCall, ads = 0, saved;
  const storage = {};
  function el(tag, text, cls) {
    return { tag, textContent: text ?? '', className: cls, children: [], dataset: {}, style: { setProperty() {} },
      classList: { add() {}, remove() {}, toggle() {} }, append(...x) { this.children.push(...x); },
      prepend(...x) { this.children.unshift(...x); }, replaceChildren(...x) { this.children = x; },
      setAttribute() {}, getContext() { return { fillRect() {}, clearRect() {} }; } };
  }
  const ctx = { s: { difficulty: level, notes: {} }, el, sfxOn: false, sfxPlay() {},
    save() { saved = JSON.parse(JSON.stringify(ctx.s)); },
    show(...args) { shown = args; },
    localStorage: { getItem(k) { return storage[k] ?? null; }, setItem(k,v) { storage[k] = String(v); } },
    d: { open: true, contains() { return true; }, classList: { add() {} } },
    window: { YandexBridge: { rewarded(reward, done) { ads++; rewardCall = { reward, done }; },
      interstitial(done) { done(); }, wait() { return Promise.resolve(); } } },
    console, Math, Map, Set, JSON };
  vm.createContext(ctx); vm.runInContext(puzzleSource + ';globalThis.api=puzzles;', ctx);
  function all(n) { return [n, ...(n.children || []).flatMap(all)]; }
  function button(label) { return all(shown[1][0]).find(n => n.tag === 'button' && n.textContent === label); }
  function status() { return all(shown[1][0]).find(n => n.className?.startsWith('pz-status')).textContent; }
  function buttons(cls) { return all(shown[1][0]).filter(n => n.tag === 'button' && n.className?.split(' ').includes(cls)); }
  return { ctx, button, buttons, status, get ad() { return rewardCall; }, get ads() { return ads; }, get saved() { return saved; } };
}

test('all puzzles preserve free hints and unlock saved details only after rewarded view', () => {
  for (const id of ['post', 'hand', 'refusal', 'talk']) {
    const t = setup(); t.ctx.api.open(id, () => {});
    assert.ok(t.button('Кубик · подсказка 1 из 3'), id);
    t.button('Решение за рекламу').onclick(); t.ad.done(false);
    assert.equal(!!t.ctx.s.puzzles[id].runs[0].solutionUnlocked, false, id);
    t.button('Решение за рекламу').onclick(); t.ad.reward(); t.ad.done(true);
    assert.equal(t.saved.puzzles[id].runs[0].solutionUnlocked, true, id);
    assert.ok(t.status().length > 20, id);
    const calls = t.ads;
    t.ctx.api.open(id, () => {}); t.button('Подробное решение').onclick();
    assert.equal(t.ads, calls, 'unlocked answer does not call ads again: ' + id);
  }
});

test('warehouse solution contains legal moves from the current position', () => {
  const t = setup(2);
  t.ctx.s.puzzles = { refusal: { runs: { 2: { hints: 0, solutionUnlocked: true,
    order: 4, stacks: [[5,4,3], [2], [1]], pick: 0 } } } };
  t.ctx.api.open('refusal', () => {}); t.button('Подробное решение').onclick();
  assert.match(t.status(), /отмените выбор ленты/);
  const moves = [...t.status().matchAll(/([123]) → ([123])/g)];
  const stacks = [[5,4,3], [2], [1]];
  for (const [, from, to] of moves) {
    const piece = stacks[+from-1].pop();
    assert.ok(piece);
    assert.ok(!stacks[+to-1].length || stacks[+to-1].at(-1) > piece);
    stacks[+to-1].push(piece);
  }
  assert.deepEqual(stacks, [[], [], [5,4,3,2,1]]);
});


async function settleMelody() { for (let i=0; i<50; i++) await Promise.resolve(); }

test('melody keeps a partially entered round after reopening at all difficulty levels', async () => {
  for (const level of [0, 1, 2]) {
    const t=setup(level); t.ctx.api.open('talk',()=>{});
    t.button('Начать').onclick(); await settleMelody();
    const q=t.ctx.s.puzzles.talk.runs[level];
    const lengths=[[2,3,4],[3,5,7],[4,6,8,10]][level];
    const order=()=>level===2 ? q.notes.slice(0,lengths[q.round]).reverse() : q.notes.slice(0,lengths[q.round]);
    t.buttons('pz-bell')[order()[0]].onclick();
    assert.equal(t.saved.puzzles.talk.runs[level].pos,1,`save position at difficulty ${level}`);
    t.ctx.s=JSON.parse(JSON.stringify(t.saved));
    t.ctx.api.open('talk',()=>{});
    assert.match(t.status(), /Продолжайте мелодию/);
    const restored=t.ctx.s.puzzles.talk.runs[level];
    const expected=level===2 ? restored.notes.slice(0,lengths[restored.round]).reverse() : restored.notes.slice(0,lengths[restored.round]);
    t.buttons('pz-bell')[expected[1]].onclick();
    if(level===0){
      assert.equal(t.saved.puzzles.talk.runs[level].round,1);
      assert.equal(t.saved.puzzles.talk.runs[level].pos,0,'new round starts at position zero');
    } else assert.equal(t.saved.puzzles.talk.runs[level].pos,2);
    await settleMelody();
  }
});

test('melody replay and a wrong note reset saved partial position', async () => {
  const t=setup(1); t.ctx.api.open('talk',()=>{}); t.button('Начать').onclick(); await settleMelody();
  const q=t.ctx.s.puzzles.talk.runs[1];
  t.buttons('pz-bell')[q.notes[0]].onclick(); assert.equal(t.saved.puzzles.talk.runs[1].pos,1);
  t.button('Показать ещё раз').onclick(); assert.equal(t.saved.puzzles.talk.runs[1].pos,0);
  await settleMelody();
  t.buttons('pz-bell')[q.notes[0]].onclick(); assert.equal(t.saved.puzzles.talk.runs[1].pos,1);
  t.buttons('pz-bell')[(q.notes[1]+1)%4].onclick(); assert.equal(t.saved.puzzles.talk.runs[1].pos,0);
  await settleMelody();
});
