// Згенеровано Codex за даними Марії.
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, StyleSheet, useWindowDimensions } from 'react-native';
import type { ComponentProps } from 'react';

import { Tabs } from 'expo-router';
import { PlatformPressable } from 'expo-router/react-navigation';
import { getTapPressIn, tapPressOptions } from '../../components/ui/TapPressable';
import { createThemedStyles, useVisualTheme } from '../../constants/visualTheme';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  const theme = useVisualTheme();
  const insets = useSafeAreaInsets();
  const narrow = useWindowDimensions().width <= 375;
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: props => (
          <PlatformPressable {...props} {...tapPressOptions} onPressIn={getTapPressIn(props)} />
        ),
        tabBarActiveTintColor: theme.colors.navTint,
        tabBarInactiveTintColor: theme.colors.muted,
        tabBarLabelStyle: {
          fontSize: narrow ? 9 : 10, fontWeight: '400',
          ...(narrow ? { position: 'absolute', left: 1, right: 1, bottom: 5 } : {}),
        },
        tabBarIconStyle: { height: 36 },
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border, borderColor: theme.colors.border,
          borderWidth: 1, borderRadius: 28, height: 78 + insets.bottom,
          paddingTop: 8, paddingBottom: 8 + insets.bottom, marginHorizontal: narrow ? 6 : 10, marginBottom: 8,
          ...theme.effects.card,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Головна',
          tabBarIcon: ({ color, size, focused }) => (
            <NavIcon focused={focused} name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="calendar"
        options={{
          title: 'Календар',
          tabBarIcon: ({ color, size, focused }) => (
            <NavIcon focused={focused} name="calendar-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="goals"
        options={{
          title: 'Цілі',
          tabBarIcon: ({ color, size, focused }) => (
            <NavIcon focused={focused} name="flag-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="statistics"
        options={{
          title: 'Статистика',
          tabBarIcon: ({ color, size, focused }) => (
            <NavIcon focused={focused} name="stats-chart-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Профіль',
          tabBarIcon: ({ color, size, focused }) => (
            <NavIcon focused={focused} name="person-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="friends-support"
        options={{
          title: 'Підтримка',
          tabBarIcon: ({ color, size, focused }) => (
            <NavIcon focused={focused} name="people-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

function NavIcon({name, size, color, focused}: ComponentProps<typeof Ionicons> & {focused:boolean}) {
  const navStyles = useNavStyles();
  return <View style={[navStyles.icon, focused && navStyles.active]}>
    <Ionicons name={name} size={size} color={color} />
  </View>;
}
const useNavStyles = createThemedStyles(theme => StyleSheet.create({
  icon:{width:38,height:36,borderRadius:14,alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:'transparent'},
  active:{backgroundColor:theme.colors.navActive,borderColor:theme.colors.navBorder,...theme.effects.nav},
}));
