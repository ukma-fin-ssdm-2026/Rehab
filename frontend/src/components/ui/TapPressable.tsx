// Згенеровано Codex за даними Марії.
import type { ComponentPropsWithRef } from 'react';
import { Pressable as NativePressable } from 'react-native';
import { playTapSound } from '../../audio/tapSound';

type Props = ComponentPropsWithRef<typeof NativePressable>;

export function Pressable({ onPress, ...props }: Props) {
  if (!onPress || props.disabled || props.accessibilityState?.disabled) {
    return <NativePressable {...props} android_disableSound onPress={onPress} />;
  }

  return <NativePressable {...props} android_disableSound onPress={event => {
    playTapSound();
    onPress(event);
  }} />;
}
