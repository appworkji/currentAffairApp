import { Tabs } from 'expo-router';

import { BottomNavigation } from '@/components';
import { useLanguage } from '@/hooks';

export default function TabsLayout() {
  const { t } = useLanguage();

  return (
    <Tabs
      backBehavior="history"
      tabBar={(props) => <BottomNavigation {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t.tabs.home,
        }}
      />
      <Tabs.Screen
        name="current-affairs"
        options={{
          title: t.tabs.currentAffairs,
        }}
      />
      <Tabs.Screen
        name="bookmarks"
        options={{
          title: t.tabs.bookmarks,
        }}
      />
      {/* Hidden route keeps the bottom bar visible when reading an article */}
      <Tabs.Screen
        name="article/[id]"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
