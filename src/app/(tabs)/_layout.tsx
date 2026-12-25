import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router/js-tabs';

import { colors } from '../../theme';

const TABS = [
  { name: 'index', title: 'Hoy', icon: 'flame-outline' },
  { name: 'diario', title: 'Diario', icon: 'images-outline' },
  { name: 'circulo', title: 'Círculo', icon: 'people-outline' },
] as const;

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
      }}>
      {TABS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ focused, size }) => (
              <Ionicons name={tab.icon} color={focused ? colors.accent : colors.muted} size={size} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
