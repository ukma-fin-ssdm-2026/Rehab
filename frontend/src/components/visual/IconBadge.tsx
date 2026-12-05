// Згенеровано Codex за даними Марії.
import { createThemedStyles, useVisualTheme } from '../../constants/visualTheme';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { StyleSheet } from 'react-native';

export function IconBadge({name}: {name:ComponentProps<typeof Ionicons>['name']}) {
  const theme = useVisualTheme();
  const styles = useStyles();
  return <LinearGradient accessible={false} colors={theme.gradients.icon}
    start={{x:0,y:0}} end={{x:1,y:1}} style={styles.badge}>
    <Ionicons name={name} size={23} color={theme.colors.icon} accessible={false} />
  </LinearGradient>;
}
const useStyles = createThemedStyles(theme => StyleSheet.create({
  badge:{width:42,height:42,borderRadius:15,alignItems:'center',justifyContent:'center',
    borderWidth:1,borderColor:theme.colors.iconBorder,...theme.effects.icon},
}));
