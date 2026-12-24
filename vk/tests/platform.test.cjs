'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(require('node:path').join(__dirname,'../src/platform.js'),'utf8');
function setup({ready=true,shown=true,confirm=true,init=true,showPromise=null}={}) {
  const calls=[], events={};
  const window={confirm:()=>confirm, addEventListener:(name,fn)=>events[name]=fn,
    vkBridge:{send:(name,params)=>{calls.push([name,params]); if(name==='VKWebAppInit')return Promise.resolve({result:init});
      if(name==='VKWebAppCheckNativeAds')return Promise.resolve({result:ready});
      if(name==='VKWebAppShowNativeAds')return showPromise || Promise.resolve({result:shown});
      throw Error('unknown');}}};
  let lastDialog;
  function element(tag) {
    const el={tag,children:[],listeners:{},open:false, textContent:'',
      setAttribute(){}, appendChild(child){this.children.push(child);child.parentNode=this;},
      removeChild(child){this.children=this.children.filter(x=>x!==child);child.parentNode=null;},
      addEventListener(type,fn){this.listeners[type]=fn;},focus(){},
      showModal(){this.open=true;},close(){this.open=false;}};
    if(tag==='dialog')lastDialog=el;
    return el;
  }
  const document={hidden:false,addEventListener:()=>{},createElement:element,body:element('body')};
  function respond() { const btn=lastDialog.children[confirm ? 1 : 2]; btn.listeners.click(); }
  const timers=new Map();let nextTimer=0;
  const fakeSet=(fn,ms)=>{const id=++nextTimer;timers.set(id,{fn,ms});return id;};
  const fakeClear=id=>timers.delete(id);
  vm.runInNewContext(src,{window,document,Promise,Object,performance:{now:()=>0},setTimeout:fakeSet,clearTimeout:fakeClear,Error});
  function fire(ms){const [id,timer]=[...timers].find(([,t])=>t.ms===ms);timers.delete(id);timer.fn();}
  return {game:window.VKGame,calls,respond,fire,description:()=>lastDialog.children[0].textContent};
}
test('init first, verified ads, and only a confirmed rewarded request',async()=>{
  const t=setup(); await t.game.initialized; await t.game.refreshAds(); let earned=0,done;
  t.game.rewarded(()=>earned++,v=>done=v); t.respond(); await new Promise(r=>setImmediate(r));
  assert.equal(t.calls[0][0],'VKWebAppInit');assert.equal(earned,1);assert.equal(done,true);
  assert.deepEqual(JSON.parse(JSON.stringify(t.calls.find(([n])=>n==='VKWebAppShowNativeAds')[1])),{ad_format:'reward',use_waterfall:false});
});
test('no reward on failure, decline or unavailable ads; no interstitial',async()=>{
  for(const opts of [{shown:false},{confirm:false},{ready:false}]) {
    const t=setup(opts);await t.game.initialized;await t.game.refreshAds();let earned=0,done;
    t.game.rewarded(()=>earned++,v=>done=v);if(opts.ready!==false)t.respond();await new Promise(r=>setImmediate(r));
    assert.equal(earned,0);assert.equal(done,false);
    let next=0;t.game.interstitial(()=>next++);assert.equal(next,1);
    assert.equal(t.calls.filter(([name,p])=>name==='VKWebAppShowNativeAds' && p.ad_format==='interstitial').length,0);
  }
});

test('failed initialization leaves VK advertising unavailable',async()=>{
  const t=setup({init:false});await t.game.initialized;
  assert.equal(t.game.isAvailable(),false);assert.equal(await t.game.refreshAds(),false);
  assert.equal(t.calls.length,1);
});
test('late ad response after timeout never grants a reward or starts a second request',async()=>{
  let resolve;const showPromise=new Promise(r=>resolve=r);
  const t=setup({showPromise});await t.game.initialized;await t.game.refreshAds();
  let earned=0,done=[];t.game.rewarded(()=>earned++,v=>done.push(v));t.respond();
  t.fire(90000);t.game.rewarded(()=>earned++,v=>done.push(v));
  assert.deepEqual(done,[false,false]);
  assert.equal(t.calls.filter(([name])=>name==='VKWebAppShowNativeAds').length,1);
  resolve({result:true});await new Promise(r=>setImmediate(r));
  assert.equal(earned,0);assert.deepEqual(done,[false,false]);
});

test('consent text names the specific benefit',async()=>{
  const t=setup();await t.game.initialized;await t.game.refreshAds();
  t.game.rewarded(()=>{},()=>{},'пропустить эту головоломку');
  assert.equal(t.description(),'Посмотреть рекламу, чтобы пропустить эту головоломку?');
  t.respond();await new Promise(r=>setImmediate(r));
});
