// Згенеровано Codex за даними Марії.
import { Text } from 'react-native';
import { Pressable } from '../ui/TapPressable';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAuth } from '../../auth/AuthProvider';
import { goBack } from '../../navigation/back';
import { useVisualTheme } from '../../constants/visualTheme';

export function BackButton() {
  const theme = useVisualTheme();
  const {user}=useAuth();
  return <SafeAreaView edges={['top']} style={{backgroundColor:theme.colors.background}}>
    <Pressable accessibilityRole="button" accessibilityLabel="Повернутися на попередню сторінку"
      onPress={()=>goBack(router,user?.role??'user')} style={{paddingHorizontal:24,paddingVertical:12,minHeight:48,alignSelf:'flex-start'}}>
      <Text style={{fontSize:16,fontWeight: '500',color: theme.colors.highlight}}>‹ Назад</Text>
    </Pressable>
  </SafeAreaView>;
}
