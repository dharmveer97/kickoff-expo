import { colorScheme, useColorScheme } from "nativewind";
import AsyncStorage from "@react-native-async-storage/async-storage";

const THEME_KEY = "@app_theme";

export type ThemeMode = "light" | "dark" | "system";

export const themeManager = {
  // Get current theme
  get: () => {
    const { colorScheme: current } = useColorScheme();
    return current;
  },

  // Set theme
  set: (mode: ThemeMode) => {
    colorScheme.set(mode === "system" ? undefined : mode);
  },

  // Save theme preference
  save: async (mode: ThemeMode) => {
    try {
      await AsyncStorage.setItem(THEME_KEY, mode);
      themeManager.set(mode);
    } catch (error) {
      console.error("Failed to save theme:", error);
    }
  },

  // Load saved theme preference
  load: async () => {
    try {
      const saved = await AsyncStorage.getItem(THEME_KEY);
      if (saved) {
        themeManager.set(saved as ThemeMode);
        return saved as ThemeMode;
      }
    } catch (error) {
      console.error("Failed to load theme:", error);
    }
    return "system";
  },
};
