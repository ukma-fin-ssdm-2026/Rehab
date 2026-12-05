// Згенеровано Codex за даними Марії.
import { useEffect } from 'react';
import { createTapPlayback } from './tapPlayback';

let feedback: ReturnType<typeof createTapPlayback> | null = null;

export function useTapAudio() {
  useEffect(() => {
    let player: ReturnType<typeof createTapPlayback>;
    try {
      player = createTapPlayback(require('../../assets/sounds/tap.wav'));
    } catch {
      return;
    }

    feedback = player;
    return () => {
      if (feedback === player) feedback = null;
      player.dispose();
    };
  }, []);
}

export function playTapSound() {
  try {
    feedback?.play();
  } catch {
    // Audio feedback is optional, so the caller still receives the tap.
  }
}
