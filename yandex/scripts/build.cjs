'use strict';
// npm ci && npm run build — обновляет исполняемые ES5-файлы после изменений исходников.
const fs = require('node:fs');
const path = require('node:path');
const babel = require('@babel/core');
const root = path.join(__dirname, '..');
const check = process.argv.slice(2).includes('--check');
let stale = false;
for (const name of ['yandex', 'cloud', 'bootstrap', 'game']) {
  const filename = path.join(root, name + '.js');
  const result = babel.transformFileSync(filename, {
    babelrc: false, configFile: false, sourceType: 'script', comments: true,
    presets: [[require('@babel/preset-env'), {targets: {ios: '9', chrome: '40'}, modules: false}]]
  });
  const target = path.join(root, 'compiled', name + '.js');
  const output = result.code + '\n';
  if (check) {
    if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== output) {
      console.error('Устаревший или отсутствующий файл:', target);
      stale = true;
    }
  } else {
    fs.mkdirSync(path.dirname(target), {recursive: true});
    fs.writeFileSync(target, output);
  }
}
if (stale) process.exitCode = 1;
else if (check) console.log('ES5-файлы соответствуют исходникам');
