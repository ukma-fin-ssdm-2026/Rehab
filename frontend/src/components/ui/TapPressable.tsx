// Згенеровано Codex за даними Марії.
import type { ComponentPropsWithRef } from 'react';
import { Platform, Pressable as NativePressable } from 'react-native';
import { playTapSound } from '../../audio/tapSound';

type Props = ComponentPropsWithRef<typeof NativePressable>;

export const tapPressOptions = {
  android_disableSound: true,
  // React Native Web waits 50 ms by default before calling onPressIn.
  ...(Platform.OS === 'web' ? { delayPressIn: 0 } : {}),
};

export function getTapPressIn({
  onPress, onPressIn, disabled, accessibilityState,
}: Pick<Props, 'onPress' | 'onPressIn' | 'disabled' | 'accessibilityState'>): Props['onPressIn'] {
  if (!onPress || disabled || accessibilityState?.disabled) return onPressIn;

  return event => {
    playTapSound();
    onPressIn?.(event);
  };
}

export function Pressable(props: Props) {
  return <NativePressable {...props} {...tapPressOptions} onPressIn={getTapPressIn(props)} />;
}
