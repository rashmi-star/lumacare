import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View, useWindowDimensions, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import {
  Lexend_300Light,
  Lexend_400Regular,
  Lexend_500Medium,
  Lexend_600SemiBold,
  Lexend_700Bold,
} from '@expo-google-fonts/lexend';
import { Sora_700Bold, Sora_800ExtraBold } from '@expo-google-fonts/sora';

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
import SplashScreen from './src/screens/SplashScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';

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
              position: 'absolute',
              left: 16,
              right: 16,
              bottom: 16,
              height: 72,
              paddingTop: 8,
              paddingBottom: 8,
              backgroundColor: 'rgba(255,255,255,0.98)',
              borderTopWidth: 1,
              borderWidth: 1,
              borderColor: colors.border,
              borderRadius: 18,
              boxShadow: '0 8px 24px rgba(15,23,42,0.10)',
              overflow: 'hidden',
            },
        tabBarItemStyle: {
          borderRadius: 22,
          marginHorizontal: 2,
        },
        tabBarLabelStyle: { fontSize: 10, fontWeight: '700', marginTop: 1 },
        tabBarIcon: ({ color, size, focused }) => {
          const isEmergency = route.name === 'Emergency';
          const iconColor = isEmergency ? colors.emergency : color;
          return (
            <View
              style={{
                width: 38,
                height: 38,
                borderRadius: 19,
                backgroundColor: focused
                  ? isEmergency
                    ? colors.emergencySoft
                    : colors.primarySoft
                  : 'transparent',
                alignItems: 'center',
                justifyContent: 'center',
                transform: [{ translateY: focused ? -2 : 0 }],
              }}
            >
              <Ionicons name={tabIcons[route.name]} size={focused ? 22 : Math.min(size, 20)} color={iconColor} />
            </View>
          );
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
  const [showSplash, setShowSplash] = React.useState(true);
  const [showOnboarding, setShowOnboarding] = React.useState(true);
  const isMobileCapture =
    process.env.EXPO_OS === 'web' &&
    typeof window !== 'undefined' &&
    window.location.search.includes('capture=mobile');
  const [fontsLoaded] = useFonts({
    Lexend_300Light,
    Lexend_400Regular,
    Lexend_500Medium,
    Lexend_600SemiBold,
    Lexend_700Bold,
    Sora_700Bold,
    Sora_800ExtraBold,
  });

  React.useEffect(() => {
    if (!fontsLoaded) return;
    const timer = setTimeout(() => setShowSplash(false), 2400);
    return () => clearTimeout(timer);
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg }}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (showSplash) {
    return (
      <CaptureSurface mobile={isMobileCapture}>
        <SplashScreen />
      </CaptureSurface>
    );
  }

  if (showOnboarding) {
    return (
      <CaptureSurface mobile={isMobileCapture}>
        <SafeAreaProvider>
          <StatusBar style="light" />
          <OnboardingScreen forceMobile={isMobileCapture} onComplete={() => setShowOnboarding(false)} />
        </SafeAreaProvider>
      </CaptureSurface>
    );
  }

  return (
    <CaptureSurface mobile={isMobileCapture}>
      <SafeAreaProvider>
        <NavigationContainer ref={navigationRef} theme={navTheme}>
          <StatusBar style="dark" />
          <Root />
        </NavigationContainer>
      </SafeAreaProvider>
    </CaptureSurface>
  );
}

function CaptureSurface({ children, mobile }: { children: React.ReactNode; mobile: boolean }) {
  if (!mobile) return <>{children}</>;
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E5E7EB' }}>
      <View style={{ width: 390, height: 844, overflow: 'hidden', backgroundColor: colors.bg }}>
        {children}
      </View>
    </View>
  );
}
