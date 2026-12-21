'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname,'..','cloud.js'),'utf8');
const story = data => JSON.stringify(data);
const snapshot = (data, endings = [1]) => ({version:1, story:story(data), endings:JSON.stringify(endings)});

function setup(initial = {}) {
  const values = {...initial}, timers = new Map(), events = {}, warnings = [];
  let id = 0, now = 1000000;
  const localStorage = {
    getItem(key) { return Object.hasOwn(values,key) ? values[key] : null; },
    setItem(key,value) { values[key] = String(value); },
    removeItem(key) { delete values[key]; }
  };
  const add = name => (type, fn) => { events[name+':'+type] = fn; };
  const window = {addEventListener: add('window')};
  const document = {addEventListener: add('document'),hidden:false};
  const fakeDate = {now: () => now};
  const ctx = {window,document,localStorage,Promise,Number,Array,JSON,Object,Error,Date:fakeDate,
    console:{warn(...args) {warnings.push(args);}},
    setTimeout(fn,ms) { let key=++id; timers.set(key,{fn,ms}); return key; },
    clearTimeout(key) { timers.delete(key); }};
  vm.runInNewContext(source,ctx);
  function runTimer(ms) { const found=[...timers].find(([,value]) => value.ms === ms); assert.ok(found,'timer '+ms); timers.delete(found[0]); now += ms; found[1].fn(); }
  return {cloud:window.YandexCloud,values,localStorage,timers,events,warnings,runTimer};
}
const settle = async () => { for(let i=0;i<10;i++) await Promise.resolve(); };

test('existing local game migrates to cloud, and writes latest local snapshot', async () => {
  const t=setup({'buro.story.3':story({mode:1}), 'buro.endings':'[1]'}); const sent=[];
  const player={getData:async()=>({}),setData:async(value,flush)=>{sent.push({value,flush});}};
  assert.equal(await t.cloud.prepare(()=>player,()=>{throw Error('no conflict');}), true);
  t.localStorage.setItem('buro.story.3',story({mode:1,at:3})); t.cloud.changed();
  t.runTimer(0); await settle();
  assert.equal(sent.length,1); assert.equal(sent[0].flush,true);
  assert.equal(sent[0].value.buroSave.story,story({mode:1,at:3}));
});

test('cloud-only game restores before engine reads local storage', async () => {
  const t=setup(), remote=snapshot({mode:2,at:5},[2,4]); let writes=0;
  const player={getData:async()=>({buroSave:remote}),setData:async()=>{writes++;}};
  assert.equal(await t.cloud.prepare(()=>player,()=>{throw Error('no conflict');}), true);
  assert.equal(t.values['buro.story.3'],remote.story); assert.equal(t.values['buro.endings'],remote.endings);
  assert.equal(writes,0);
});

test('conflicts require a choice: selecting cloud restores it without overwriting cloud', async () => {
  const local=snapshot({mode:1,at:1}), remote=snapshot({mode:2,at:5},[2]);
  const t=setup({'buro.story.3':local.story,'buro.endings':local.endings}); let choice=0,writes=0;
  const player={getData:async()=>({buroSave:remote}),setData:async()=>{writes++;}};
  assert.equal(await t.cloud.prepare(()=>player,(a,b)=>{choice++;assert.equal(a.story,local.story);assert.equal(b.story,remote.story);return 'cloud';}), true);
  assert.equal(choice,1); assert.equal(t.values['buro.story.3'],remote.story); assert.equal(writes,0); assert.equal(t.timers.size,0);
});

test('conflicts require a choice: selecting local uploads only after choosing', async () => {
  const local=snapshot({mode:1,at:1}), remote=snapshot({mode:2,at:5},[2]);
  const t=setup({'buro.story.3':local.story,'buro.endings':local.endings}); let sent=[];
  const player={getData:async()=>({buroSave:remote}),setData:async value=>{sent.push(value);}};
  assert.equal(await t.cloud.prepare(()=>player,()=>{assert.equal(sent.length,0);return 'local';}), true);
  assert.equal(t.values['buro.story.3'],local.story);t.runTimer(0);await settle();assert.equal(sent[0].buroSave.story,local.story);
});

test('failed or invalid cloud read never uploads or overwrites local progress', async () => {
  for(const getData of [async()=>{throw Error('offline');},async()=>null,async()=>({buroSave:{version:1,story:'{broken',endings:'[]'}})]) {
    const local=snapshot({mode:1,at:3}), t=setup({'buro.story.3':local.story,'buro.endings':local.endings});let writes=0;
    assert.equal(await t.cloud.prepare(()=>({getData,setData:()=>writes++}),()=>{throw Error('no conflict');}),false);
    t.cloud.changed();await settle();assert.equal(writes,0);assert.equal(t.values['buro.story.3'],local.story);
  }
});

test('late cloud response after startup timeout cannot overwrite local progress', async () => {
  const local=snapshot({mode:1,at:3}), remote=snapshot({mode:2,at:5});
  const t=setup({'buro.story.3':local.story,'buro.endings':local.endings});let resolveRead,writes=0;
  const pending=t.cloud.prepare(()=>({getData:()=>new Promise(resolve=>resolveRead=resolve),setData:()=>writes++}),()=>{throw Error('no conflict');});
  await settle();t.runTimer(6000);assert.equal(await pending,false);resolveRead({buroSave:remote});await settle();
  assert.equal(t.values['buro.story.3'],local.story);t.cloud.changed();assert.equal(writes,0);
});

test('pagehide flushes unsent progress and failed writes retry', async () => {
  const local=snapshot({mode:1}), t=setup({'buro.story.3':local.story,'buro.endings':local.endings}); let writes=0;
  const player={getData:async()=>({buroSave:local}),setData:async()=>{writes++;if(writes===1)throw Error('offline');}};
  await t.cloud.prepare(()=>player,()=>{});t.localStorage.setItem('buro.story.3',story({mode:1,at:7}));t.cloud.changed();
  t.events['window:pagehide']();await settle();assert.equal(writes,1);t.runTimer(15000);await settle();assert.equal(writes,2);
});

test('changes during an in-flight cloud write are sent afterwards in order', async () => {
  const local=snapshot({mode:1}), t=setup({'buro.story.3':local.story,'buro.endings':local.endings});
  const sent=[]; let finishFirst;
  const player={getData:async()=>({buroSave:local}),setData:value=>{
    sent.push(value.buroSave.story);
    return sent.length===1 ? new Promise(resolve=>{finishFirst=resolve;}) : Promise.resolve();
  }};
  await t.cloud.prepare(()=>player,()=>{});
  t.localStorage.setItem('buro.story.3',story({mode:1,at:1}));t.cloud.changed();t.runTimer(0);await settle();
  t.localStorage.setItem('buro.story.3',story({mode:1,at:2}));t.cloud.changed();assert.equal(sent.length,1);
  finishFirst();await settle();t.runTimer(4000);await settle();
  assert.deepEqual(sent,[story({mode:1,at:1}),story({mode:1,at:2})]);
});
