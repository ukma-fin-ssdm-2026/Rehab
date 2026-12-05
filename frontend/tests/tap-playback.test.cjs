// Згенеровано Codex за даними Марії.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const ts = require('typescript');
const vm = require('node:vm');

function loadTapPlayback(player) {
  const file = path.join(__dirname, '../src/audio/tapPlayback.ts');
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText;
  const exports = {};
  vm.runInNewContext(code, {
    exports,
    require(name) {
      assert.equal(name, 'expo-audio');
      return { createAudioPlayer: () => player, setAudioModeAsync: async () => {} };
    },
  });
  return exports.createTapPlayback;
}

test('native tap plays immediately and rewinds between presses', () => {
  const calls = [];
  let updateStatus;
  const player = {
    currentTime: 0,
    playing: false,
    seekTo: () => {
      calls.push('rewind');
      return new Promise(() => {});
    },
    play: () => calls.push('play'),
    remove: () => calls.push('remove player'),
    addListener(event, listener) {
      assert.equal(event, 'playbackStatusUpdate');
      updateStatus = listener;
      return { remove: () => calls.push('remove listener') };
    },
  };
  const playback = loadTapPlayback(player)(1);
  playback.play();
  assert.deepEqual(calls, ['play']);

  updateStatus({ didJustFinish: false });
  assert.deepEqual(calls, ['play']);
  updateStatus({ didJustFinish: true });
  assert.deepEqual(calls, ['play', 'rewind']);

  player.currentTime = 0.03;
  playback.play();
  assert.deepEqual(calls, ['play', 'rewind', 'rewind', 'play']);

  playback.dispose();
  assert.deepEqual(calls.slice(-2), ['remove listener', 'remove player']);
});
