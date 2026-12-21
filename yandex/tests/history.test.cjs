'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const code = fs.readFileSync(path.join(__dirname, '..', 'game.js'), 'utf8');
const history = code.slice(code.indexOf('function bookHistory() {'), code.indexOf('function bookCover() {'));

test('history page reads current progress and unlocked endings', () => {
  let rendered, discarded = 0;
  function el(tag, text, cls) {
    return { tag, textContent: text || '', className: cls || '', children: [], attributes: {},
      append(...nodes) { this.children.push(...nodes); }, setAttribute(k,v) { this.attributes[k] = v; } };
  }
  const ctx = { el, s: { first: true, hints: 3 }, DATA: { scenes: [{id:'first'}, {id:'second'}], ends: [{key:1}, {key:2}, {key:3}] },
    unlocked: new Set([1,3]), itemProgress() { return {count:2,total:5}; },
    discardIntro() { discarded++; }, bookCover() {},
    bkRender(...args) { rendered=args; } };
  vm.createContext(ctx); vm.runInContext(history+';bookHistory();', ctx);
  const nodes = n => typeof n === 'string' ? [n] : [n, ...n.children.flatMap(nodes)];
  const all = [...nodes(rendered[0][0]), ...nodes(rendered[1][0])];
  assert.equal(discarded, 1); assert.equal(ctx.bkState, 'history');
  assert.ok(all.some(n => n.textContent === 'Подсказки'));
  assert.ok(all.some(n => n.textContent === '3'));
  assert.deepEqual(all.filter(n => n.className === 'case-stat').map(n => n.children[1].textContent), ['2','1','3','2']);
  assert.deepEqual(all.filter(n => n.attributes?.['aria-label']).map(n => n.attributes['aria-label']),
    ['Концовка 1 открыта','Концовка 2 закрыта','Концовка 3 открыта']);
  assert.equal(rendered[2][0][0], 'Назад');
});
