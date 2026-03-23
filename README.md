# 🚀 Kickoff

A modern, production-ready React Native starter with **Expo 55**, **NativeWind v5**, and **Gluestack UI v5**.

## ✨ Features

- 🎨 **NativeWind v5** - Tailwind CSS for React Native
- 🧩 **Gluestack UI v5** - 20+ universal components
- 🌓 **Dark Mode** - System + manual toggle with persistence
- 📱 **Safe Areas** - Automatic notch/home indicator handling
- 🎯 **TypeScript** - Full type safety
- 🗂️ **Expo Router** - File-based routing
- ♿ **Accessible** - ARIA support built-in

## 🏃 Quick Start

```bash
# Install
npm install

# Run
npx expo start

# Platform
# i - iOS | a - Android | w - Web
```

## 📦 Components

### Layout

`Box` `VStack` `HStack` `Card`

### Typography

`Text` `Heading`

### Forms

`Button` `Input` `Textarea` `FormControl` `Radio` `Select` `Slider` `Switch` `Calendar`

### UI

`Badge` `Avatar` `Icon` `Link` `Pressable`

## 💻 Usage

```tsx
import { VStack } from '@/components/ui/vstack';
import { Button, ButtonText } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

export default function Screen() {
  return (
    <VStack className="flex-1 p-4 bg-background" space="md">
      <Text className="text-2xl font-bold">Hello World</Text>
      <Button>
        <ButtonText>Click Me</ButtonText>
      </Button>
    </VStack>
  );
}
```

## 🎨 Styling

### Tailwind Classes

```tsx
<Box className="p-4 bg-white dark:bg-gray-900 rounded-lg">
  <Text className="text-xl font-bold">Styled with Tailwind</Text>
</Box>
```

### Dark Mode

```tsx
// Auto dark mode
<View className="bg-white dark:bg-gray-900">
  <Text className="text-black dark:text-white">Text</Text>
</View>;

// Manual toggle
import ThemeToggle from '@/components/theme-toggle';
<ThemeToggle />;
```

### Safe Areas

```tsx
import { SafeAreaView } from 'react-native-safe-area-context';

<SafeAreaView className="flex-1">
  <VStack className="pt-safe px-4">{/* Safe from notch */}</VStack>
</SafeAreaView>;
```

## 📁 Structure

```
src/
├── app/              # Screens
├── components/
│   ├── ui/          # Gluestack components
│   ├── examples/    # Demos
│   └── ...
├── utils/           # Utilities
└── global.css       # Styles
```

## 🔧 Add Components

```bash
npx gluestack-ui@alpha add modal toast alert-dialog
```

## 📚 Resources

- [Gluestack UI](https://gluestack.io/ui/docs)
- [NativeWind](https://www.nativewind.dev/)
- [Expo](https://docs.expo.dev/)
- [Tailwind CSS](https://tailwindcss.com/)

## 📄 License

MIT
