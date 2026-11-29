import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ScreenOrientation from 'expo-screen-orientation';
import {
  LanguageCode,
  TranslationStrings,
  getTranslations,
} from '../i18n/translations';

export interface WorkoutConfig {
  roundDuration: number; // seconds (default 180 = 03:00)
  restDuration: number; // seconds (default 20 = 00:20, matching Figma)
  rounds: number; // count (default 8, matching Figma)
  warmupDuration: number; // seconds (default 5 = 00:05, matching Figma)
}

export interface SettingsState {
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  rotationEnabled: boolean;
  languageCode: LanguageCode;
  hasSeenIntro: boolean;
  isPremium: boolean;
  workoutConfig: WorkoutConfig;
}

export interface SettingsContextValue extends SettingsState {
  isLoaded: boolean;
  t: TranslationStrings;
  setSoundEnabled: (value: boolean) => void;
  setVibrationEnabled: (value: boolean) => void;
  setRotationEnabled: (value: boolean) => void;
  setLanguageCode: (code: LanguageCode) => void;
  setIsPremium: (value: boolean) => void;
  markIntroSeen: () => void;
  updateWorkoutConfig: (patch: Partial<WorkoutConfig>) => void;
}

const SETTINGS_STORAGE_KEY = 'BOXING_TIMER_SETTINGS_V1';

const DEFAULT_SETTINGS: SettingsState = {
  soundEnabled: true,
  vibrationEnabled: true,
  rotationEnabled: false,
  languageCode: 'en',
  hasSeenIntro: false,
  isPremium: false,
  workoutConfig: {
    roundDuration: 180,
    restDuration: 20,
    rounds: 8,
    warmupDuration: 5,
  },
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<SettingsState>(DEFAULT_SETTINGS);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load persisted settings on mount
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(SETTINGS_STORAGE_KEY);
        if (mounted && raw) {
          const parsed = JSON.parse(raw) as Partial<SettingsState>;
          setState((prev) => ({
            ...prev,
            ...parsed,
            workoutConfig: {
              ...prev.workoutConfig,
              ...(parsed.workoutConfig || {}),
            },
          }));
        }
      } catch (error) {
        console.warn('Failed to load settings:', error);
      } finally {
        if (mounted) {
          setIsLoaded(true);
        }
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // Apply screen orientation lock whenever rotationEnabled changes
  useEffect(() => {
    if (!isLoaded) return;
    (async () => {
      try {
        if (state.rotationEnabled) {
          await ScreenOrientation.unlockAsync();
        } else {
          await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
        }
      } catch (error) {
        console.warn('ScreenOrientation lock failed:', error);
      }
    })();
  }, [state.rotationEnabled, isLoaded]);

  const persist = useCallback((next: SettingsState) => {
    AsyncStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(next)).catch((error) => {
      console.warn('Failed to persist settings:', error);
    });
  }, []);

  const updateState = useCallback(
    (updater: (prev: SettingsState) => SettingsState) => {
      setState((prev) => {
        const next = updater(prev);
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const setSoundEnabled = useCallback(
    (value: boolean) => updateState((prev) => ({ ...prev, soundEnabled: value })),
    [updateState]
  );

  const setVibrationEnabled = useCallback(
    (value: boolean) => updateState((prev) => ({ ...prev, vibrationEnabled: value })),
    [updateState]
  );

  const setRotationEnabled = useCallback(
    (value: boolean) => updateState((prev) => ({ ...prev, rotationEnabled: value })),
    [updateState]
  );

  const setLanguageCode = useCallback(
    (code: LanguageCode) => updateState((prev) => ({ ...prev, languageCode: code })),
    [updateState]
  );

  const setIsPremium = useCallback(
    (value: boolean) => updateState((prev) => ({ ...prev, isPremium: value })),
    [updateState]
  );

  const markIntroSeen = useCallback(
    () => updateState((prev) => ({ ...prev, hasSeenIntro: true })),
    [updateState]
  );

  const updateWorkoutConfig = useCallback(
    (patch: Partial<WorkoutConfig>) =>
      updateState((prev) => ({
        ...prev,
        workoutConfig: {
          ...prev.workoutConfig,
          ...patch,
        },
      })),
    [updateState]
  );

  const t = useMemo(() => getTranslations(state.languageCode), [state.languageCode]);

  const value = useMemo<SettingsContextValue>(
    () => ({
      ...state,
      isLoaded,
      t,
      setSoundEnabled,
      setVibrationEnabled,
      setRotationEnabled,
      setLanguageCode,
      setIsPremium,
      markIntroSeen,
      updateWorkoutConfig,
    }),
    [
      state,
      isLoaded,
      t,
      setSoundEnabled,
      setVibrationEnabled,
      setRotationEnabled,
      setLanguageCode,
      setIsPremium,
      markIntroSeen,
      updateWorkoutConfig,
    ]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
};

export const useSettings = (): SettingsContextValue => {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return ctx;
};
