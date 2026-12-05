// Згенеровано Codex за даними Марії.
import { StyleSheet } from 'react-native';
import { useProfileStyles } from '../profile/styles';
import { createThemedStyles } from '../constants/visualTheme';
const useMessageOverrides = createThemedStyles(theme => StyleSheet.create({
  input: { ...theme.effects.input,borderWidth:1,borderColor:theme.colors.border,borderRadius:12,padding:14,color:theme.colors.text,minHeight:100,textAlignVertical:'top'},
  button: {backgroundColor:theme.colors.primary,borderRadius:12,padding:16,alignItems:'center'},
  buttonText: {color:theme.colors.onPrimary,fontWeight: '500'},
}));

export function useMessageStyles() {
  return { ...useProfileStyles(), ...useMessageOverrides() };
}
