'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../src/ui.js'),'utf8');
function setup(ready=true) {
  const timers=[], errors=[], calls=[];
  const window={VKGame:{refreshAds(){calls.push('check');return Promise.resolve(ready);}}};
  vm.runInNewContext(src,{window,Object,setTimeout:(fn,ms)=>timers.push({fn,ms}),console:{warn:(...args)=>errors.push(args)}});
  return {ui:window.VKUI,timers,errors,calls};
}
test('portrait is revealed only after cropping and works if cropping fails',()=>{
  const t=setup(), frame={style:{}}, img={}, order=[];
  t.ui.preparePortrait(frame,img,'portrait',(image,src)=>{assert.equal(frame.style.visibility,'hidden');assert.equal(image,img);assert.equal(src,'portrait');order.push('fit');});
  assert.equal(frame.style.visibility,'hidden');img.onload();
  assert.deepEqual(order,['fit']);assert.equal(frame.style.visibility,'');
  t.ui.preparePortrait(frame,img,'portrait',()=>{throw Error('crop error');});img.onload();
  assert.equal(frame.style.visibility,'');assert.equal(t.errors.length,1);
  t.ui.preparePortrait(frame,img,'portrait',()=>{});img.onerror();assert.equal(frame.style.visibility,'');
});
test('ads are rechecked while puzzle remains open, and stop after it closes',async()=>{
  const t=setup(false);let live=true, updates=0;
  t.ui.refreshPuzzleAds(()=>live,()=>updates++);
  await new Promise(r=>setImmediate(r));
  assert.equal(updates,1);assert.equal(t.calls.length,1);assert.equal(t.timers[0].ms,30000);
  t.timers.shift().fn();await new Promise(r=>setImmediate(r));
  assert.equal(updates,2);assert.equal(t.calls.length,2);
  live=false;t.timers.shift().fn();await new Promise(r=>setImmediate(r));
  assert.equal(updates,2);assert.equal(t.calls.length,2);assert.equal(t.timers.length,0);
});
test('closing the puzzle during an ad check prevents updates and retries',async()=>{
  let finish;const pending=new Promise(r=>finish=r),timers=[];
  const window={VKGame:{refreshAds:()=>pending}};
  vm.runInNewContext(src,{window,Object,setTimeout:(fn,ms)=>timers.push({fn,ms}),console});
  let live=true,updates=0;window.VKUI.refreshPuzzleAds(()=>live,()=>updates++);
  live=false;finish(false);await new Promise(r=>setImmediate(r));
  assert.equal(updates,0);assert.equal(timers.length,0);
});
test('exit guide is drawn at the actual exit, and absent on the square',()=>{
  const t=setup(), operations=[];
  const ctx=new Proxy({}, {set(obj,key,value){obj[key]=value;return true;},get(obj,key){if(key in obj)return obj[key];return (...args)=>operations.push([key,...args]);}});
  t.ui.drawExitGuide(ctx,[{a:20,b:30}]);assert.equal(operations.length,0);
  t.ui.drawExitGuide(ctx,[{a:20,b:30},{exit:true,a:80,b:84}]);
  assert.ok(operations.some(item=>item[0]==='moveTo' && item[1]===791 && item[2]===820));
  assert.equal(operations.some(item=>item[0]==='fillText'),false,'the arrow has no caption');
  assert.equal(operations[0][0],'save');assert.equal(operations.at(-1)[0],'restore');
});
test('requestAdReward handles unavailable ads, retries and explicit benefit',async()=>{
  const timers=[], ad=[], window={VKGame:{adsAvailable:()=>false,refreshAds:()=>Promise.resolve(false),rewarded:(ok,done,text)=>ad.push({ok,done,text})}};
  vm.runInNewContext(src,{window,Object,setTimeout:(fn,ms)=>timers.push({fn,ms}),console});
  let success=0,failure=0;window.VKUI.requestAdReward('получить третью подсказку',()=>success++,()=>failure++);
  await new Promise(r=>setImmediate(r));assert.equal(failure,1);assert.equal(success,0);assert.equal(ad.length,0);
  window.VKGame.refreshAds=()=>Promise.resolve(true);
  window.VKUI.requestAdReward('пропустить головоломку',()=>success++,()=>failure++);
  window.VKUI.requestAdReward('повтор',()=>success++,()=>failure++);
  await new Promise(r=>setImmediate(r));assert.equal(ad.length,1);assert.equal(ad[0].text,'пропустить головоломку');
  ad[0].done(false);assert.equal(failure,2);assert.equal(success,0);
  window.VKGame.adsAvailable=()=>true;
  window.VKUI.requestAdReward('понизить сложность',()=>success++,()=>failure++);
  assert.equal(ad.length,2);ad[1].ok();ad[1].done(true);assert.equal(success,1);assert.equal(failure,2);
});
