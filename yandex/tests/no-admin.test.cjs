'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const game = fs.readFileSync(path.join(root, 'game.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

test('release contains no admin entry, preview screens or debug shortcuts', () => {
  for (const [name, source] of [['game.js', game], ['index.html', html]]) {
    assert.doesNotMatch(source, /adminPreview|adminPuzzles|adminEndings|adminViewEnding|previewRoom|leavePreview|pz-admin|#admin|__buroDebug|__sfx/i, name);
  }
  assert.doesNotMatch(game, /\btrial\b/, 'no isolated puzzle preview');
});

test('player map, difficulty and saved-game paths remain present', () => {
  assert.match(game, /function mapView\(\)/);
  assert.match(game, /function gate\(i\)/);
  assert.match(game, /puzzles\.settings\(displayHelp\)/);
  assert.match(game, /localStorage\.getItem\(KEY\)/);
  assert.match(game, /localStorage\.setItem\(KEY, JSON\.stringify\(s\)\)/);
  assert.match(game, /return \{open,settings,selectLevel,completed\}/);
});
