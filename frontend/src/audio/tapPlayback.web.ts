// Згенеровано Codex за даними Марії.
import { Asset } from 'expo-asset';

export function createTapPlayback(source: number) {
  const context = new AudioContext();
  const load = new AbortController();
  let buffer: AudioBuffer | undefined;
  let current: AudioBufferSourceNode | undefined;

  void fetch(Asset.fromModule(source).uri, { signal: load.signal })
    .then(response => response.arrayBuffer())
    .then(bytes => context.decodeAudioData(bytes))
    .then(decoded => { buffer = decoded; })
    .catch(() => {});

  function resume() {
    if (context.state !== 'running') void context.resume().catch(() => {});
  }

  // A fresh touchscreen session can unlock audio on touchend without playing a late tap.
  document.addEventListener('touchend', resume, { capture: true, passive: true });

  return {
    play() {
      if (!buffer) return;
      if (context.state !== 'running' && navigator.userActivation?.isActive === false) return;
      resume();

      const sound = context.createBufferSource();
      sound.buffer = buffer;
      sound.connect(context.destination);
      sound.onended = () => {
        sound.disconnect();
        if (current === sound) current = undefined;
      };
      current?.stop();
      current = sound;
      sound.start();
    },
    dispose() {
      document.removeEventListener('touchend', resume, true);
      load.abort();
      void context.close().catch(() => {});
    },
  };
}
