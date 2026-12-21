'use strict';
const fs = require('node:fs'), path = require('node:path'), acorn = require('acorn');
const root = path.join(__dirname, '..');
const files = ['compat.js', 'vendor/core-js.js', 'vendor/dialog-polyfill.js', ...['bootstrap','cloud','game','yandex'].map(x => 'compiled/' + x + '.js')];
for (const file of files) acorn.parse(fs.readFileSync(path.join(root, file), 'utf8'), {ecmaVersion:5});
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let count = 0;
for (const match of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
  if (/\bsrc=|type="application\/json"/i.test(match[1])) continue;
  acorn.parse(match[2], {ecmaVersion:5}); count++;
}
console.log('ES5:', files.length, 'файлов,', count, 'встроенных скрипта');
