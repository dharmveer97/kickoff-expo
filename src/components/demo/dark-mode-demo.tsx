import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ThemeToggle from "@/components/theme-toggle";

export default function DarkModeDemo() {
  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-gray-900">
      <ScrollView className="flex-1 px-4">
        <View className="py-safe">
          <Text className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            NativeWind Demo
          </Text>
          
          <ThemeToggle />
          
          <View className="mt-8 space-y-4">
            <View className="p-4 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <Text className="text-blue-900 dark:text-blue-100">
                Dark mode support with Tailwind classes
              </Text>
            </View>
            
            <View className="p-safe bg-green-100 dark:bg-green-900 rounded-lg">
              <Text className="text-green-900 dark:text-green-100">
                Safe area insets applied
              </Text>
            </View>
            
            <View className="p-4 border-hairline border-gray-300 dark:border-gray-700 rounded-lg">
              <Text className="text-gray-900 dark:text-gray-100">
                Hairline border width
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
