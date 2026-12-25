import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { colors } from '@/constants';
import { AppProvider } from '@/context';
import { useLanguage } from '@/hooks';

function RootNavigator() {
  const { t } = useLanguage();

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.accentYellow,
          headerTitleStyle: {
            color: colors.textPrimary,
            fontWeight: '700',
          },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="profile"
          options={{ title: t.profile.title }}
        />
        <Stack.Screen
          name="settings"
          options={{ title: t.settings.title }}
        />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <AppProvider>
      <RootNavigator />
    </AppProvider>
  );
}
