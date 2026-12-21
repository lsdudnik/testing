'use strict';
// npm ci && npm run build — обновляет исполняемые ES5-файлы после изменений исходников.
const fs = require('node:fs');
const path = require('node:path');
const babel = require('@babel/core');
const root = path.join(__dirname, '..');
for (const name of ['yandex', 'cloud', 'bootstrap', 'game']) {
  const filename = path.join(root, name + '.js');
  const result = babel.transformFileSync(filename, {
    babelrc: false, configFile: false, sourceType: 'script', comments: true,
    presets: [[require('@babel/preset-env'), {targets: {ios: '9', chrome: '40'}, modules: false}]]
  });
  fs.mkdirSync(path.join(root, 'compiled'), {recursive: true});
  fs.writeFileSync(path.join(root, 'compiled', name + '.js'), result.code + '\n');
}
