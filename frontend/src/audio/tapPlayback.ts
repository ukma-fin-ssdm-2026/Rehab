// Згенеровано Codex за даними Марії.
import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';

export function createTapPlayback(source: number) {
  const player = createAudioPlayer(source);
  void setAudioModeAsync({
    playsInSilentMode: false,
    interruptionMode: 'mixWithOthers',
  }).catch(() => {});

  function rewind() {
    void player.seekTo(0).catch(() => {});
  }

  const statusListener = player.addListener('playbackStatusUpdate', ({ didJustFinish }) => {
    if (didJustFinish && !player.playing) rewind();
  });

  return {
    play() {
      if (player.currentTime > 0) rewind();
      player.play();
    },
    dispose() {
      statusListener.remove();
      player.remove();
    },
  };
}
