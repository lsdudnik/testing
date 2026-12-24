'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const src = fs.readFileSync(require('node:path').join(__dirname,'../src/storage.js'),'utf8');
function make(state={}, opts={}) {
  const calls=[];
  const window={VKGame:{send: async (name, params) => {
    calls.push([name,params]);
    if (opts.fail && opts.fail(name,params)) throw Error('network');
    if (name==='VKWebAppStorageGet') return {keys:params.keys.map(key=>({key,value:state[key] || ''}))};
    if (name==='VKWebAppStorageSet') { state[params.key]=params.value; return {result:true}; }
    throw Error('unexpected');
  }}};
  const ctx={window,Promise,JSON,Array,Object,Number,Math,Date,Error,encodeURIComponent,decodeURIComponent,escape,unescape,
    btoa:v=>Buffer.from(v,'binary').toString('base64'),atob:v=>Buffer.from(v,'base64').toString('binary')};
  vm.runInNewContext(src,ctx);
  return {store:window.VKStorage,state,calls};
}
const snapshot = text=>({buroSave:{version:1,story:JSON.stringify({text}),endings:'[1,2]'}});
test('UTF-8, multi-part save survives a fresh session',async()=>{
  const t=make(); assert.equal(JSON.stringify(await t.store.getData()),'{}');
  const value=snapshot('детектив 🔍'.repeat(1000)); await t.store.setData(value);
  assert.ok(t.calls.filter(([e])=>e==='VKWebAppStorageSet').length>2);
  assert.ok(Object.values(t.state).every(x=>x.length<=1800));
  const other=make(t.state); assert.deepEqual(JSON.parse(JSON.stringify(await other.store.getData())),value);
});
test('partial write never replaces committed previous save',async()=>{
  const state={}, first=make(state); await first.store.getData(); await first.store.setData(snapshot('first'));
  const before=state.buro_save_head;
  const fail=make(state,{fail:(_e,p)=>p.key==='buro_save_head'});
  await fail.store.getData(); await assert.rejects(fail.store.setData(snapshot('новый'.repeat(1000))));
  assert.equal(state.buro_save_head,before);
  assert.deepEqual(JSON.parse(JSON.stringify(await make(state).store.getData())),snapshot('first'));
});
test('other device changes do not get silently overwritten',async()=>{
  const state={}, a=make(state), b=make(state); await a.store.getData(); await b.store.getData();
  await a.store.setData(snapshot('first')); await assert.rejects(b.store.setData(snapshot('second')),/другом устройстве/);
  assert.deepEqual(JSON.parse(JSON.stringify(await make(state).store.getData())),snapshot('first'));
});
test('damaged or truncated data is not accepted',async()=>{
  const state={}, a=make(state); await a.store.getData(); await a.store.setData(snapshot('текст'));
  state.buro_save_a_0='bad'; await assert.rejects(make(state).store.getData());
});
test('oversized data never writes a partial snapshot',async()=>{
  const t=make(); await t.store.getData(); await assert.rejects(t.store.setData(snapshot('ж'.repeat(100000))),/слишком велико/);
  assert.equal(t.calls.filter(([e])=>e==='VKWebAppStorageSet').length,0);
});
