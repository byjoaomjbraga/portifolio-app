import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';

function TabIcon({ kind, active }: { kind: 'home' | 'projects' | 'about' | 'contact'; active: boolean }) {
  const iconName =
    kind === 'home'
      ? active
        ? 'home'
        : 'home-outline'
      : kind === 'projects'
        ? active
          ? 'albums'
          : 'albums-outline'
        : kind === 'about'
        ? active
          ? 'information-circle'
          : 'information-circle-outline'
        : active
          ? 'mail'
          : 'mail-outline';

  return (
    <Ionicons
      name={iconName}
      size={22}
      color={active ? colors.blue : colors.muted}
    />
  );
}

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = 67 + insets.bottom;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.blue,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: [
          styles.tabBar,
          {
            height: tabBarHeight,
            paddingBottom: Math.max(insets.bottom, 8),
          },
        ],
        tabBarLabelStyle: styles.tabLabel,
        tabBarItemStyle: styles.tabItem,
        sceneStyle: { backgroundColor: colors.background },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Início', tabBarIcon: ({ focused }) => <TabIcon kind="home" active={focused} /> }} />
      <Tabs.Screen name="projects" options={{ title: 'Projetos', tabBarIcon: ({ focused }) => <TabIcon kind="projects" active={focused} /> }} />
      <Tabs.Screen name="contact" options={{ title: 'Contato', tabBarIcon: ({ focused }) => <TabIcon kind="contact" active={focused} /> }} />
      <Tabs.Screen name="about" options={{ title: 'Sobre', tabBarIcon: ({ focused }) => <TabIcon kind="about" active={focused} /> }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: { paddingTop: 8, backgroundColor: colors.navigationBackground, borderTopWidth: 1, borderTopColor: colors.border },
  tabLabel: { fontSize: 10, fontWeight: '600' },
  tabItem: { paddingVertical: 2 },
});
