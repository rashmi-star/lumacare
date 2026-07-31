import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View, useWindowDimensions, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  useFonts,
  PlusJakartaSans_300Light,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';

import { colors, WIDE_BREAKPOINT } from './src/theme/theme';
import { navigationRef } from './src/navigation/navRef';
import SideMenu from './src/components/SideMenu';
import HomeScreen from './src/screens/HomeScreen';
import CoordinatorScreen from './src/screens/CoordinatorScreen';
import EmergencyScreen from './src/screens/EmergencyScreen';
import WellnessScreen from './src/screens/WellnessScreen';
import NutritionScreen from './src/screens/NutritionScreen';
import CoachScreen from './src/screens/CoachScreen';
import TransportationScreen from './src/screens/TransportationScreen';
import RespiteScreen from './src/screens/RespiteScreen';
import BenefitsScreen from './src/screens/BenefitsScreen';
import PeerScreen from './src/screens/PeerScreen';
import { CareProfileScreen, ContactsScreen, HelpScreen, SettingsScreen } from './src/screens/AccountScreens';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const tabIcons: Record<string, keyof typeof Ionicons.glyphMap> = {
  Home: 'home',
  Coordinator: 'calendar',
  Emergency: 'medkit',
  Wellness: 'heart-circle',
  Transportation: 'car',
};

function Tabs() {
  const { width } = useWindowDimensions();
  const isWide = width >= WIDE_BREAKPOINT;
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textFaint,
        // The docked sidebar replaces the tab bar on wide screens.
        tabBarStyle: isWide
          ? { display: 'none' }
          : {
              backgroundColor: colors.card,
              borderTopColor: colors.border,
              height: 86,
              paddingTop: 8,
              paddingBottom: 28,
            },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
        tabBarIcon: ({ color, size, focused }) => {
          if (route.name === 'Emergency') {
            return (
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  backgroundColor: focused ? colors.emergency : colors.emergencySoft,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: -4,
                }}
              >
                <Ionicons name="medkit" size={22} color={focused ? '#fff' : colors.emergency} />
              </View>
            );
          }
          return <Ionicons name={tabIcons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Coordinator" component={CoordinatorScreen} options={{ title: 'Care Plan' }} />
      <Tab.Screen name="Emergency" component={EmergencyScreen} options={{ title: 'SOS' }} />
      <Tab.Screen name="Wellness" component={WellnessScreen} />
      <Tab.Screen name="Transportation" component={TransportationScreen} options={{ title: 'Rides' }} />
    </Tab.Navigator>
  );
}

const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: colors.bg, primary: colors.primary },
};

function Root() {
  return (
    <View style={{ flex: 1 }}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.bg },
        }}
      >
        <Stack.Screen name="Tabs" component={Tabs} />
        <Stack.Screen name="Nutrition" component={NutritionScreen} />
        <Stack.Screen name="Coach" component={CoachScreen} />
        <Stack.Screen name="Respite" component={RespiteScreen} />
        <Stack.Screen name="Benefits" component={BenefitsScreen} />
        <Stack.Screen name="Peer" component={PeerScreen} />
        <Stack.Screen name="CareProfile" component={CareProfileScreen} />
        <Stack.Screen name="Contacts" component={ContactsScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="Help" component={HelpScreen} />
      </Stack.Navigator>
      <SideMenu />
    </View>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    PlusJakartaSans_300Light,
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg }}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer ref={navigationRef} theme={navTheme}>
        <StatusBar style="dark" />
        <Root />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
