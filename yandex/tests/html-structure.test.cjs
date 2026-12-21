'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('release HTML has explicit and correctly ordered document elements', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.match(html, /^<!doctype html>\s*<html\s+lang="ru">/i);
  const documentTags = [...html.matchAll(/<\/?(?:html|head|body)(?=[\s>])[^>]*>/gi)].map(match => match[0].toLowerCase());
  assert.deepEqual(documentTags, ['<html lang="ru">', '<head>', '</head>', '<body>', '</body>', '</html>']);
  const head = html.slice(html.indexOf('<head>'), html.indexOf('</head>'));
  const body = html.slice(html.indexOf('<body>'), html.indexOf('</body>'));
  assert.match(head, /<meta charset="utf-8">/i);
  assert.match(head, /<title>[^<]+<\/title>/i);
  assert.match(head, /<link rel="stylesheet" href="\.\/legacy\.css">/);
  assert.match(body, /<dialog id="boot"/);
  assert.match(body, /<main>/);
  assert.match(body, /<script src="\.\/compiled\/bootstrap\.js"><\/script>/);
});
