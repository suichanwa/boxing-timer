import React, { createContext, useState, useEffect, useMemo, useCallback } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { darkTheme, lightTheme } from '../../styles/themes';

export type ThemeMode = 'system' | 'light' | 'dark';
export type AppColors = typeof lightTheme;

export interface ThemeContextValue {
  isDark: boolean;
  themeMode: ThemeMode;
  colors: AppColors;
  setThemeMode: (mode: ThemeMode) => void;
  setIsDark: (dark: boolean) => void;
  toggleTheme: () => void;
}

const STORAGE_KEY = 'APP_THEME_MODE';

export const ThemeContext = createContext<ThemeContextValue>({
  isDark: false,
  themeMode: 'system',
  colors: lightTheme,
  setThemeMode: () => {},
  setIsDark: () => {},
  toggleTheme: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const deviceTheme = useColorScheme();
  const [themeMode, setThemeModeState] = useState<ThemeMode>('light');

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (mounted && (saved === 'system' || saved === 'light' || saved === 'dark')) {
          setThemeModeState(saved);
        } else {
          const legacy = await AsyncStorage.getItem('APP_THEME');
          if (mounted && (legacy === 'light' || legacy === 'dark')) {
            setThemeModeState(legacy);
          }
        }
      } catch (error) {
        console.warn('Failed to load theme preference:', error);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const setThemeMode = useCallback((mode: ThemeMode) => {
    setThemeModeState(mode);
    AsyncStorage.setItem(STORAGE_KEY, mode).catch((error) => {
      console.warn('Failed to save theme preference:', error);
    });
  }, []);

  const isDark = useMemo(() => {
    if (themeMode === 'system') {
      return deviceTheme === 'dark';
    }
    return themeMode === 'dark';
  }, [themeMode, deviceTheme]);

  const setIsDark = useCallback(
    (dark: boolean) => {
      setThemeMode(dark ? 'dark' : 'light');
    },
    [setThemeMode]
  );

  const toggleTheme = useCallback(() => {
    setThemeMode(isDark ? 'light' : 'dark');
  }, [isDark, setThemeMode]);

  const colors = isDark ? darkTheme : lightTheme;

  const value = useMemo<ThemeContextValue>(
    () => ({
      isDark,
      themeMode,
      colors,
      setThemeMode,
      setIsDark,
      toggleTheme,
    }),
    [isDark, themeMode, colors, setThemeMode, setIsDark, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
