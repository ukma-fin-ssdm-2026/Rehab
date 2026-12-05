// Згенеровано Codex за даними Марії.
import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';

export function createTapPlayback(source: number) {
  const player = createAudioPlayer(source);
  let disposed = false;
  void setAudioModeAsync({
    playsInSilentMode: false,
    interruptionMode: 'mixWithOthers',
  }).catch(() => {});

  return {
    play() {
      void player.seekTo(0).then(() => {
        if (!disposed) player.play();
      }).catch(() => {});
    },
    dispose() {
      disposed = true;
      player.remove();
    },
  };
}
