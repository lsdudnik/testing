'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function setup(options = {}) {
  const listeners = new Map(), callbacks = {}, calls = [];
  const add = (where, type, fn) => {
    const key = where + ':' + type;
    if (!listeners.has(key)) listeners.set(key, []);
    listeners.get(key).push(fn);
  };
  const document = {
    hidden: false,
    documentElement: {},
    addEventListener(type, fn) { add('document', type, fn); },
    createElement() { return {}; },
    head: { append(script) { calls.push(['script', script.src]); queueMicrotask(() => options.fail ? script.onerror() : script.onload()); } }
  };
  let reads = 0;
  const sdk = {
    environment: { i18n: { get lang() { reads++; return options.lang || 'ru'; } } },
    features: { LoadingAPI: { ready() { calls.push(['ready']); } } },
    on(name, fn) { callbacks[name] = fn; }
  };
  const window = {
    YaGames: { init: () => Promise.resolve(sdk) },
    addEventListener(type, fn) { add('window', type, fn); }
  };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'yandex.js'), 'utf8'), {
    window, document, setTimeout: options.setTimeout || setTimeout, clearTimeout: options.clearTimeout || clearTimeout, performance: options.performance || performance, Promise, Set, Error, console
  });
  function dispatch(where, type) {
    const event = { cancelable: true, prevented: false, stopped: false,
      preventDefault() { this.prevented = true; }, stopImmediatePropagation() { this.stopped = true; } };
    for (const fn of listeners.get(where + ':' + type) || []) fn(event);
    return event;
  }
  return { bridge: window.YandexBridge, sdk, callbacks, calls, document, dispatch, reads: () => reads };
}
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

test('SDK and language initialize before a single explicit Game Ready', async () => {
  const t = setup({ lang: 'en' });
  assert.deepEqual(t.calls, [['script', '/sdk.js']]);
  await t.bridge.initialized;
  assert.equal(t.reads(), 1);
  assert.equal(t.document.documentElement.lang, 'ru');
  assert.equal(t.calls.filter(x => x[0] === 'ready').length, 0);
  t.bridge.ready(); t.bridge.ready();
  assert.equal(t.calls.filter(x => x[0] === 'ready').length, 1);
});

test('pause reasons compose and block input until all have ended', async () => {
  const t = setup(); await t.bridge.initialized;
  const states = [];
  const unsubscribe = t.bridge.onPauseChange(paused => states.push(paused));
  t.callbacks.game_api_pause();
  assert.equal(t.bridge.isPaused(), true);
  assert.equal(t.dispatch('document', 'click').prevented, true);
  t.dispatch('window', 'blur');
  t.callbacks.game_api_resume();
  assert.equal(t.bridge.isPaused(), true);
  t.dispatch('window', 'focus');
  assert.equal(t.bridge.isPaused(), false);
  t.document.hidden = true; t.dispatch('document', 'visibilitychange');
  t.document.hidden = false; t.dispatch('document', 'visibilitychange');
  unsubscribe();
  assert.deepEqual(states, [false, true, false, true, false]);
});

test('game timer does not complete during platform pause', async () => {
  const t = setup(); await t.bridge.initialized;
  let completed = false;
  t.callbacks.game_api_pause();
  const waiting = t.bridge.wait(35).then(() => { completed = true; });
  await sleep(70);
  assert.equal(completed, false);
  t.callbacks.game_api_resume();
  await waiting;
  assert.equal(completed, true);
});

test('SDK loading failure rejects instead of reporting a fake ready', async () => {
  const t = setup({ fail: true });
  await assert.rejects(t.bridge.initialized, /sdk\.js/);
  t.bridge.ready();
  assert.equal(t.calls.filter(x => x[0] === 'ready').length, 0);
});

test('rewarded ad pauses input, grants once, and composes with platform pause', async () => {
  const t = setup(); await t.bridge.initialized;
  let ad, rewards = 0, results = [];
  t.sdk.adv = { showRewardedVideo({ callbacks }) { ad = callbacks; } };
  t.bridge.rewarded(() => rewards++, result => results.push(result));
  assert.equal(t.bridge.isPaused(), true);
  assert.equal(t.dispatch('document', 'click').prevented, true);
  ad.onOpen();
  t.callbacks.game_api_pause();
  ad.onRewarded(); ad.onRewarded(); ad.onClose(); ad.onError();
  assert.equal(rewards, 1);
  assert.deepEqual(results, [true]);
  assert.equal(t.bridge.isPaused(), true);
  t.callbacks.game_api_resume();
  assert.equal(t.bridge.isPaused(), false);
});

test('ad failures and early close resume without reward and without blocking', async () => {
  const t = setup(); await t.bridge.initialized;
  let ad, count = 0, outcomes = [];
  t.sdk.adv = { showRewardedVideo({ callbacks }) { ad = callbacks; } };
  t.bridge.rewarded(() => count++, x => outcomes.push(x));
  ad.onOpen(); ad.onClose();
  assert.equal(count, 0);
  assert.deepEqual(outcomes, [false]);
  assert.equal(t.bridge.isPaused(), false);
  t.sdk.adv.showRewardedVideo = () => { throw Error('offline'); };
  t.bridge.rewarded(() => count++, x => outcomes.push(x));
  assert.deepEqual(outcomes, [false, false]);
  assert.equal(t.bridge.isPaused(), false);
  delete t.sdk.adv;
  t.bridge.rewarded(() => count++, x => outcomes.push(x));
  assert.deepEqual(outcomes, [false, false, false]);
});

test('interstitial uses natural action and a conservative shared ad interval', async () => {
  let now = 0;
  const t = setup({ performance: { now: () => now } }); await t.bridge.initialized;
  let interstitial, rewarded, calls = 0, continuations = 0;
  t.sdk.adv = {
    showFullscreenAdv({ callbacks }) { interstitial = callbacks; calls++; },
    showRewardedVideo({ callbacks }) { rewarded = callbacks; }
  };
  t.bridge.interstitial(() => continuations++);
  assert.equal(calls, 0); assert.equal(continuations, 1);
  now = 180000;
  t.bridge.interstitial(() => continuations++);
  assert.equal(calls, 1); assert.equal(t.bridge.isPaused(), true);
  interstitial.onOpen(); interstitial.onClose(false); interstitial.onError();
  assert.equal(continuations, 2); assert.equal(t.bridge.isPaused(), false);
  now += 180000;
  t.bridge.rewarded(() => {}, () => {}); rewarded.onOpen(); rewarded.onClose();
  t.bridge.interstitial(() => continuations++);
  assert.equal(calls, 1); assert.equal(continuations, 3);
});


test('a late SDK reward is honored once even after the ad has closed', async () => {
  const t = setup(); await t.bridge.initialized;
  let ad, rewards = 0, done = 0;
  t.sdk.adv = { showRewardedVideo({ callbacks }) { ad = callbacks; } };
  t.bridge.rewarded(() => rewards++, () => done++);
  ad.onOpen(); ad.onClose(); ad.onRewarded(); ad.onRewarded();
  assert.equal(done, 1); assert.equal(rewards, 1);
});


test('late opening after watchdog still pauses and honors the reward', async () => {
  const timers = new Map(); let id = 0;
  const t = setup({
    setTimeout(fn, ms) { const key = ++id; timers.set(key, { fn, ms }); return key; },
    clearTimeout(key) { timers.delete(key); }
  });
  await t.bridge.initialized;
  let ad, rewards = 0, outcomes = [];
  t.sdk.adv = { showRewardedVideo({ callbacks }) { ad = callbacks; } };
  t.bridge.rewarded(() => rewards++, value => outcomes.push(value));
  [...timers.values()].find(timer => timer.ms === 10000).fn();
  assert.deepEqual(outcomes, [false]); assert.equal(t.bridge.isPaused(), false);
  ad.onOpen(); assert.equal(t.bridge.isPaused(), true);
  ad.onRewarded(); ad.onClose();
  assert.equal(rewards, 1); assert.equal(t.bridge.isPaused(), false);
  assert.deepEqual(outcomes, [false]);
});


test('watchdog never allows a second request while an SDK ad is unresolved', async () => {
  const timers = new Map(); let id = 0;
  const t = setup({
    setTimeout(fn, ms) { const key = ++id; timers.set(key, { fn, ms }); return key; },
    clearTimeout(key) { timers.delete(key); }
  });
  await t.bridge.initialized;
  let ad, calls = 0, completed = 0;
  t.sdk.adv = { showRewardedVideo({ callbacks }) { ad = callbacks; calls++; } };
  t.bridge.rewarded(() => {}, () => completed++);
  [...timers.values()].find(timer => timer.ms === 10000).fn();
  t.bridge.rewarded(() => {}, () => completed++);
  assert.equal(calls, 1); assert.equal(completed, 2);
  const oldAd = ad; oldAd.onOpen(); oldAd.onClose();
  t.bridge.rewarded(() => {}, () => completed++);
  assert.equal(calls, 2);
  oldAd.onError();
  t.bridge.rewarded(() => {}, () => completed++);
  assert.equal(calls, 2, 'late old callbacks must not unlock the new request');
  ad.onError();
  assert.equal(completed, 4);
});
