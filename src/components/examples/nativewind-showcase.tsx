import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ThemeToggle from "@/components/theme-toggle";

export default function NativeWindExample() {
  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-gray-900">
      <ScrollView className="flex-1">
        <View className="px-4 pt-safe pb-8">
          {/* Header */}
          <Text className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            NativeWind
          </Text>
          <Text className="text-lg text-gray-600 dark:text-gray-400 mb-6">
            Tailwind CSS for React Native
          </Text>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Examples */}
          <View className="mt-8 space-y-4">
            {/* Card 1 */}
            <View className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
              <Text className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-1">
                Dark Mode
              </Text>
              <Text className="text-blue-700 dark:text-blue-300">
                Automatic system theme detection with manual override
              </Text>
            </View>

            {/* Card 2 */}
            <View className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800">
              <Text className="text-lg font-semibold text-green-900 dark:text-green-100 mb-1">
                Safe Areas
              </Text>
              <Text className="text-green-700 dark:text-green-300">
                Handles notches and rounded corners automatically
              </Text>
            </View>

            {/* Card 3 */}
            <View className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl border border-purple-200 dark:border-purple-800">
              <Text className="text-lg font-semibold text-purple-900 dark:text-purple-100 mb-1">
                Platform Colors
              </Text>
              <Text className="text-purple-700 dark:text-purple-300">
                Native system colors for authentic feel
              </Text>
            </View>

            {/* Gradient Example */}
            <View className="p-6 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl">
              <Text className="text-xl font-bold text-white mb-1">
                Beautiful UI
              </Text>
              <Text className="text-white/90">
                Build stunning interfaces with Tailwind
              </Text>
            </View>

            {/* Stats Grid */}
            <View className="flex-row gap-4">
              <View className="flex-1 p-4 bg-gray-100 dark:bg-gray-800 rounded-xl">
                <Text className="text-3xl font-bold text-gray-900 dark:text-white">
                  100%
                </Text>
                <Text className="text-sm text-gray-600 dark:text-gray-400">
                  Native
                </Text>
              </View>
              <View className="flex-1 p-4 bg-gray-100 dark:bg-gray-800 rounded-xl">
                <Text className="text-3xl font-bold text-gray-900 dark:text-white">
                  Fast
                </Text>
                <Text className="text-sm text-gray-600 dark:text-gray-400">
                  Performance
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
