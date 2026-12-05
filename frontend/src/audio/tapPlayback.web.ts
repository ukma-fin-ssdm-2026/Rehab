// Згенеровано Codex за даними Марії.
import { Asset } from 'expo-asset';

export function createTapPlayback(source: number) {
  const player = new Audio(Asset.fromModule(source).uri);
  player.preload = 'auto';

  return {
    play() {
      player.currentTime = 0;
      void player.play().catch(() => {});
    },
    dispose() {
      player.pause();
      player.removeAttribute('src');
      player.load();
    },
  };
}
