import { useState, useEffect } from "react";
import { View, Text, Pressable } from "react-native";
import { useColorScheme } from "nativewind";
import { themeManager, type ThemeMode } from "@/utils/theme-manager";

export default function ThemeToggle() {
  const { colorScheme } = useColorScheme();
  const [theme, setTheme] = useState<ThemeMode>("system");

  useEffect(() => {
    themeManager.load().then(setTheme);
  }, []);

  const toggleTheme = async () => {
    const next: ThemeMode = theme === "light" ? "dark" : theme === "dark" ? "system" : "light";
    setTheme(next);
    await themeManager.save(next);
  };

  return (
    <Pressable onPress={toggleTheme} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg">
      <Text className="text-gray-900 dark:text-gray-100 font-semibold">
        {theme === "light" ? "☀️ Light" : theme === "dark" ? "🌙 Dark" : "⚙️ System"}
      </Text>
    </Pressable>
  );
}
