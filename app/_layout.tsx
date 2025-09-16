import { Stack, Tabs } from "expo-router";
import './global.css'

export default function RootLayout() {
  return (
    <Tabs screenOptions={{ tabBarStyle: {display: "none"}}} >
      <Tabs.Screen name="index" options={{ headerShown: false }} />
    </Tabs>
  );
}
