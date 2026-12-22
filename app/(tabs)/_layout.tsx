import { Tabs } from "expo-router";
import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useLanguage } from "../../src/context/LanguageContext";
import { useTheme } from "../../src/context/ThemeContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabLayout() {
  const { colors, theme } = useTheme();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
// lklk
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.icon,
        tabBarStyle: {
          backgroundColor: theme === "dark" ? "#000000" : "#FFFFFF",
          borderTopColor: theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
          height: 60 + insets.bottom,
          paddingBottom: 10 + insets.bottom,
        },
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen name="index" options={{ title: t.tabs.home, tabBarIcon: ({ color, focused }) => <IconSymbol size={24} name={focused ? "house.fill" : "house"} color={color} /> }} />
      <Tabs.Screen name="transView" options={{ title: t.tabs.trans, tabBarIcon: ({ color }) => <IconSymbol size={24} name="brain" color={color} /> }} />
      <Tabs.Screen name="goalView" options={{ title: t.tabs.goals, tabBarIcon: ({ color, focused }) => <IconSymbol size={24} name={focused ? "star.fill" : "star"} color={color} /> }} />
      <Tabs.Screen name="wisdomView" options={{ title: t.tabs.wisdom, tabBarIcon: ({ color, focused }) => <IconSymbol size={24} name={focused ? "lightbulb.fill" : "lightbulb"} color={color} /> }} />
      <Tabs.Screen name="systemView" options={{ title: t.tabs.system, tabBarIcon: ({ color, focused }) => <IconSymbol size={24} name={focused ? "gearshape.fill" : "gearshape"} color={color} /> }} />
    </Tabs>
  );
}