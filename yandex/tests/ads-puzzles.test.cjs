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
  const ctx = { s: { difficulty: level, notes: {} }, el, sfxPlay() {},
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
  return { ctx, button, status, get ad() { return rewardCall; }, get ads() { return ads; }, get saved() { return saved; } };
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
