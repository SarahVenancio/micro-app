// app/layout.tsx - CORRIGIDO
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="karaoke" options={{ headerShown: false }} />
        <Stack.Screen name="songs" options={{ title: 'Escolher Música' }} />
      </Stack>
    </>
  );
}