import 'react-native-gesture-handler';

import React, { useEffect } from 'react';
import { LogBox, StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

import { ThemeProvider } from './src/context/ThemeContext';
import { SettingsProvider, useSettings } from './src/context/SettingsContext';
import { MonetizationProvider } from './src/context/MonetizationContext';
import { useTheme } from './src/hooks/useTheme';
import { RootStackParamList } from './src/types/navigation';

import Frame from './src/screens/Frame';
import WorkoutSettings from './src/screens/WorkoutSettings';
import TrainingScreen from './src/screens/TrainingScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import LanguageScreen from './src/screens/LanguageScreen';

const Stack = createStackNavigator<RootStackParamList>();

LogBox.ignoreLogs([
  'Non-serializable values were found in the navigation state',
]);

SplashScreen.preventAutoHideAsync().catch(() => {});

const AppNavigator: React.FC<{ fontsLoaded: boolean }> = ({ fontsLoaded }) => {
  const { colors, isDark } = useTheme();
  const { isLoaded, hasSeenIntro } = useSettings();

  const appReady = fontsLoaded && isLoaded;

  useEffect(() => {
    if (appReady) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [appReady]);

  if (!appReady) {
    return null;
  }

  return (
    <>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName={hasSeenIntro ? 'WorkoutSettings' : 'Frame'}
          screenOptions={{
            headerShown: false,
            cardStyle: { backgroundColor: colors.background },
            gestureEnabled: true,
          }}
        >
          <Stack.Screen name="Frame" component={Frame} options={{ gestureEnabled: false }} />
          <Stack.Screen
            name="WorkoutSettings"
            component={WorkoutSettings}
            options={{ gestureEnabled: false }}
          />
          <Stack.Screen
            name="Training"
            component={TrainingScreen}
            options={{ gestureEnabled: false }}
          />
          <Stack.Screen name="Settings" component={SettingsScreen} />
          <Stack.Screen name="Language" component={LanguageScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
};

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    'PublicSans-Regular': require('./assets/fonts/PublicSans-Regular.ttf'),
    'PublicSans-Medium': require('./assets/fonts/PublicSans-Medium.ttf'),
    'PublicSans-SemiBold': require('./assets/fonts/PublicSans-SemiBold.ttf'),
    'PublicSans-Bold': require('./assets/fonts/PublicSans-Bold.ttf'),
    'PublicSans-Black': require('./assets/fonts/PublicSans-Black.ttf'),
    'Inter-Regular': require('./assets/fonts/Inter_18pt-Regular.ttf'),
    'Inter-Medium': require('./assets/fonts/Inter_18pt-Medium.ttf'),
    'Inter-SemiBold': require('./assets/fonts/InterSemiBold.ttf'),
    'Inter-Bold': require('./assets/fonts/Inter_18pt-Bold.ttf'),
  });

  const readyForFonts = fontsLoaded || Boolean(fontError);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <SettingsProvider>
            <MonetizationProvider>
              <AppNavigator fontsLoaded={readyForFonts} />
            </MonetizationProvider>
          </SettingsProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
