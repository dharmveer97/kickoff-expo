import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Heading } from "@/components/ui/heading";
import { Button, ButtonText } from "@/components/ui/button";
import { Input, InputField } from "@/components/ui/input";
import { FormControl, FormControlLabel, FormControlLabelText, FormControlHelper, FormControlHelperText } from "@/components/ui/form-control";
import { Radio, RadioGroup, RadioIndicator, RadioLabel, RadioIcon } from "@/components/ui/radio";
import { Switch } from "@/components/ui/switch";
import { Textarea, TextareaInput } from "@/components/ui/textarea";
import { Badge, BadgeText } from "@/components/ui/badge";
import { Avatar, AvatarFallbackText } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { useState } from "react";
import { CircleIcon } from "@/components/ui/icon";
import ThemeToggle from "@/components/theme-toggle";

export default function GluestackShowcase() {
  const [radioValue, setRadioValue] = useState("option1");
  const [switchValue, setSwitchValue] = useState(false);

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1">
        <VStack className="px-4 pt-safe pb-8" space="xl">
          {/* Header */}
          <VStack space="sm">
            <Heading size="3xl" className="text-typography-900 dark:text-typography-50">
              Gluestack UI
            </Heading>
            <Text className="text-typography-600 dark:text-typography-400">
              Universal components for React Native & Web
            </Text>
            <ThemeToggle />
          </VStack>

          {/* Typography Section */}
          <Card className="p-4">
            <VStack space="md">
              <Heading size="xl">Typography</Heading>
              <Heading size="2xl">Heading 2XL</Heading>
              <Heading size="xl">Heading XL</Heading>
              <Heading size="lg">Heading LG</Heading>
              <Text size="lg">Large text with Gluestack</Text>
              <Text size="md">Medium text for body content</Text>
              <Text size="sm" className="text-typography-500">
                Small text for captions
              </Text>
            </VStack>
          </Card>

          {/* Buttons Section */}
          <Card className="p-4">
            <VStack space="md">
              <Heading size="xl">Buttons</Heading>
              <HStack space="md" className="flex-wrap">
                <Button size="md">
                  <ButtonText>Primary</ButtonText>
                </Button>
                <Button variant="outline" size="md">
                  <ButtonText>Outline</ButtonText>
                </Button>
                <Button variant="solid" size="sm">
                  <ButtonText>Small</ButtonText>
                </Button>
                <Button variant="solid" size="lg">
                  <ButtonText>Large</ButtonText>
                </Button>
              </HStack>
            </VStack>
          </Card>

          {/* Form Controls */}
          <Card className="p-4">
            <VStack space="md">
              <Heading size="xl">Form Controls</Heading>
              
              <FormControl>
                <FormControlLabel>
                  <FormControlLabelText>Email</FormControlLabelText>
                </FormControlLabel>
                <Input>
                  <InputField placeholder="Enter your email" />
                </Input>
                <FormControlHelper>
                  <FormControlHelperText>
                    We'll never share your email
                  </FormControlHelperText>
                </FormControlHelper>
              </FormControl>

              <FormControl>
                <FormControlLabel>
                  <FormControlLabelText>Message</FormControlLabelText>
                </FormControlLabel>
                <Textarea>
                  <TextareaInput placeholder="Type your message..." />
                </Textarea>
              </FormControl>

              <FormControl>
                <FormControlLabel>
                  <FormControlLabelText>Choose Option</FormControlLabelText>
                </FormControlLabel>
                <RadioGroup value={radioValue} onChange={setRadioValue}>
                  <VStack space="sm">
                    <Radio value="option1">
                      <RadioIndicator>
                        <RadioIcon as={CircleIcon} />
                      </RadioIndicator>
                      <RadioLabel>Option 1</RadioLabel>
                    </Radio>
                    <Radio value="option2">
                      <RadioIndicator>
                        <RadioIcon as={CircleIcon} />
                      </RadioIndicator>
                      <RadioLabel>Option 2</RadioLabel>
                    </Radio>
                  </VStack>
                </RadioGroup>
              </FormControl>

              <HStack space="md" className="items-center">
                <Switch value={switchValue} onValueChange={setSwitchValue} />
                <Text>Enable notifications</Text>
              </HStack>
            </VStack>
          </Card>

          {/* Badges & Avatars */}
          <Card className="p-4">
            <VStack space="md">
              <Heading size="xl">Badges & Avatars</Heading>
              
              <HStack space="md" className="flex-wrap">
                <Badge size="md" variant="solid" action="success">
                  <BadgeText>Success</BadgeText>
                </Badge>
                <Badge size="md" variant="solid" action="error">
                  <BadgeText>Error</BadgeText>
                </Badge>
                <Badge size="md" variant="solid" action="warning">
                  <BadgeText>Warning</BadgeText>
                </Badge>
                <Badge size="md" variant="solid" action="info">
                  <BadgeText>Info</BadgeText>
                </Badge>
              </HStack>

              <HStack space="md">
                <Avatar size="md">
                  <AvatarFallbackText>John Doe</AvatarFallbackText>
                </Avatar>
                <Avatar size="md">
                  <AvatarFallbackText>Jane Smith</AvatarFallbackText>
                </Avatar>
                <Avatar size="md">
                  <AvatarFallbackText>Bob Wilson</AvatarFallbackText>
                </Avatar>
              </HStack>
            </VStack>
          </Card>

          {/* Layout Examples */}
          <Card className="p-4">
            <VStack space="md">
              <Heading size="xl">Layouts</Heading>
              
              <VStack space="sm">
                <Text className="font-semibold">VStack (Vertical)</Text>
                <Box className="p-3 bg-primary/20 rounded">
                  <Text>Item 1</Text>
                </Box>
                <Box className="p-3 bg-primary/20 rounded">
                  <Text>Item 2</Text>
                </Box>
                <Box className="p-3 bg-primary/20 rounded">
                  <Text>Item 3</Text>
                </Box>
              </VStack>

              <VStack space="sm">
                <Text className="font-semibold">HStack (Horizontal)</Text>
                <HStack space="sm">
                  <Box className="flex-1 p-3 bg-secondary/20 rounded">
                    <Text>A</Text>
                  </Box>
                  <Box className="flex-1 p-3 bg-secondary/20 rounded">
                    <Text>B</Text>
                  </Box>
                  <Box className="flex-1 p-3 bg-secondary/20 rounded">
                    <Text>C</Text>
                  </Box>
                </HStack>
              </VStack>
            </VStack>
          </Card>

          {/* Feature Cards */}
          <VStack space="md">
            <Heading size="xl">Feature Cards</Heading>
            
            <Card className="p-4 bg-blue-50 dark:bg-blue-900/20">
              <VStack space="sm">
                <Heading size="lg" className="text-blue-900 dark:text-blue-100">
                  Universal Design
                </Heading>
                <Text className="text-blue-700 dark:text-blue-300">
                  One codebase for React Native and Web
                </Text>
              </VStack>
            </Card>

            <Card className="p-4 bg-green-50 dark:bg-green-900/20">
              <VStack space="sm">
                <Heading size="lg" className="text-green-900 dark:text-green-100">
                  Fully Customizable
                </Heading>
                <Text className="text-green-700 dark:text-green-300">
                  Copy-paste components you own completely
                </Text>
              </VStack>
            </Card>

            <Card className="p-4 bg-purple-50 dark:bg-purple-900/20">
              <VStack space="sm">
                <Heading size="lg" className="text-purple-900 dark:text-purple-100">
                  Accessible by Default
                </Heading>
                <Text className="text-purple-700 dark:text-purple-300">
                  ARIA support and keyboard navigation built-in
                </Text>
              </VStack>
            </Card>
          </VStack>
        </VStack>
      </ScrollView>
    </SafeAreaView>
  );
}
