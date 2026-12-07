// Згенеровано Codex за даними Марії.
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform, StyleSheet, View } from 'react-native';

const motionPreference = '(prefers-reduced-motion: reduce)';
const flakes = [
  [4, 5, 3, 0.70], [21, 16, 2, 0.52], [81, 6, 2, 0.60], [92, 12, 3, 0.76],
  [12, 27, 2, 0.70], [36, 23, 2, 0.46], [72, 31, 2, 0.45], [88, 29, 4, 0.68],
  [5, 49, 2, 0.60], [23, 42, 2, 0.42], [76, 47, 3, 0.56], [96, 51, 2, 0.63],
  [17, 62, 3, 0.66], [38, 58, 2, 0.43], [65, 69, 2, 0.50], [89, 63, 2, 0.61],
  [8, 81, 4, 0.70], [24, 90, 2, 0.44], [79, 85, 2, 0.52], [94, 94, 3, 0.74],
];

export function WinterSnow({ height, subtle = false }: { height: number; subtle?: boolean }) {
  const [reduceMotion, setReduceMotion] = useState(true);
  const [fall] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (Platform.OS === 'web') {
      const media = window.matchMedia(motionPreference);
      const sync = () => setReduceMotion(media.matches);
      sync();
      media.addEventListener('change', sync);
      return () => media.removeEventListener('change', sync);
    }

    let active = true;
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', enabled => {
      setReduceMotion(enabled);
    });
    void AccessibilityInfo.isReduceMotionEnabled().then(enabled => {
      if (active) setReduceMotion(enabled);
    }).catch(() => { /* Keep the decorative layer still if the preference is unavailable. */ });
    return () => {
      active = false;
      subscription.remove();
    };
  }, []);

  useFocusEffect(useCallback(() => {
    if (reduceMotion) return;

    const cycle = Animated.loop(Animated.timing(fall, {
      toValue: height,
      duration: subtle ? 30000 : 20000,
      easing: Easing.linear,
      isInteraction: false,
      useNativeDriver: Platform.OS !== 'web',
    }));
    cycle.start();
    return () => {
      cycle.stop();
      fall.setValue(0);
    };
  }, [fall, height, reduceMotion, subtle]));

  return (
    <Animated.View pointerEvents="none" testID="winter-snow"
      style={[StyleSheet.absoluteFill, subtle && styles.subtle, { transform: [{ translateY: fall }] }]}>
      {/* Repeating the tile above the visible one makes the loop continuous. */}
      {[-height, 0].map(top => (
        <View key={top} style={[styles.tile, { top, height }]}>
          {flakes.map(([x, y, size, opacity]) => (
            <View key={x} style={[styles.flake, {
              left: `${x}%`, top: `${y}%`, width: size, height: size, opacity,
            }]} />
          ))}
        </View>
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  subtle: { opacity: 0.58 },
  tile: { position: 'absolute', left: 0, right: 0 },
  flake: { position: 'absolute', borderRadius: 4, backgroundColor: '#FFF7EE' },
});
