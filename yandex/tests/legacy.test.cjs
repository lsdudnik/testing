'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const bootstrap = fs.readFileSync(path.join(root, 'bootstrap.js'), 'utf8');
const prepareCode = bootstrap.slice(bootstrap.indexOf('function prepareImages() {'), bootstrap.indexOf('function toggleFullscreen() {'));

function mockBrowser(webp, mapping) {
  let requests = 0;
  const ctx = {Promise, Object, Error, JSON,
    DATA: {picture: 'data:image/webp;base64,12345678901234567890123456789012aaa', nested: ['other']},
    ART: ['data:image/webp;base64,abcdefghijklmnopqrstuvwxyzABCDEFbbb'],
    document: {createElement() { return {toDataURL() { return webp ? 'data:image/webp;base64,AA' : 'data:image/png;base64,AA'; }}; }},
    XMLHttpRequest: function () {
      requests++;
      this.open = () => {};
      this.send = () => { this.status = 200; this.responseText = JSON.stringify(mapping); this.onload(); };
    }
  };
  vm.createContext(ctx); vm.runInContext(prepareCode, ctx);
  return {ctx, requests: () => requests};
}

test('WebP-capable browsers keep embedded images and make no fallback request', async () => {
  const t=mockBrowser(true,{}); await t.ctx.prepareImages();
  assert.equal(t.requests(),0); assert.match(t.ctx.DATA.picture, /^data:image\/webp/);
});

test('browsers without WebP receive PNG resources for data and scene art', async () => {
  const t=mockBrowser(false,{'12345678901234567890123456789012':'000.png','abcdefghijklmnopqrstuvwxyzABCDEF':'001.png'});
  await t.ctx.prepareImages();
  assert.equal(t.requests(),1); assert.equal(t.ctx.DATA.picture,'./legacy-images/000.png');
  assert.equal(t.ctx.ART[0],'./legacy-images/001.png'); assert.equal(t.ctx.DATA.nested[0],'other');
});

test('missing legacy image stops startup instead of silently losing art', async () => {
  const t=mockBrowser(false,{}); await assert.rejects(t.ctx.prepareImages(),/Не найдено изображение/);
});

test('all WebP images have a lossless PNG fallback and the release fits 100 MB', () => {
  const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
  const images = [...new Set([...html.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g)].map(m => m[1]))];
  const map = JSON.parse(fs.readFileSync(path.join(root,'legacy-images/map.json'),'utf8'));
  assert.equal(Object.keys(map).length, images.length);
  const pngHeader = '89504e470d0a1a0a';
  for (const img of images) {
    const name = map[img.slice(0,32)]; assert.match(name,/^\d{3}\.png$/);
    const fd = fs.openSync(path.join(root,'legacy-images',name),'r');
    const buf = Buffer.alloc(8); fs.readSync(fd,buf,0,8,0);fs.closeSync(fd);
    assert.equal(buf.toString('hex'),pngHeader);
  }
  const release = ['index.html','compat.js','legacy.css'];
  for (const dir of ['vendor','compiled','legacy-images']) {
    for (const name of fs.readdirSync(path.join(root,dir))) release.push(dir+'/'+name);
  }
  const bytes = release.reduce((sum,file)=>sum+fs.statSync(path.join(root,file)).size,0);
  assert.ok(bytes < 100000000, `uncompressed release ${bytes} bytes`);
});
