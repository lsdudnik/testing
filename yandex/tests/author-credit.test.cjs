'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const game = fs.readFileSync(path.join(__dirname, '..', 'game.js'), 'utf8');
const start = game.indexOf('function bookEnding() {');
const end = game.indexOf('/* ── запуск', start);
assert.ok(start >= 0 && end > start, 'ending renderer exists');
const renderer = game.slice(start, end);

for (let ending = 1; ending <= 10; ending++) {
  test(`ending ${ending} displays the author's name without a link`, () => {
    let rendered;
    function el(tag, text, cls) {
      return {tag, textContent: text || '', className: cls || '', children: [],
        append(...nodes) { this.children.push(...nodes); }};
    }
    const data = {key: ending, title: 'Конец', text: 'История', year: 'Продолжение'};
    const ctx = {el, s: {end: ending, early: ending === 10}, DATA: {ends: [data], finals: {}},
      endingByKey() { return data; }, protocolVerdict() { return ''; }, protocolRows() { return []; },
      protoList() { return el('ul'); }, progressText() { return ''; }, endingHints() { return null; },
      bookCover() {}, bkRender(...args) { rendered = args; }};
    vm.createContext(ctx);
    vm.runInContext(renderer + ';bookEnding();', ctx);
    assert.equal(ctx.bkState, 'ending');
    const credits = rendered[1].filter(node => node.textContent === 'Автор игры: Леся Дудник');
    assert.equal(credits.length, 1);
    assert.equal(credits[0].tag, 'p');
    assert.ok(rendered[2].some(button => button[0] === 'Новое прохождение'));
    assert.ok(rendered[2].some(button => button[0] === 'Открыть книгу'));
  });
}
