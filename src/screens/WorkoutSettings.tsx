import React, { useRef, useEffect } from 'react';
import {
  Text,
  StyleSheet,
  View,
  TouchableOpacity,
  ScrollView,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { FontFamily, FontSize } from '../../styles/GlobalStyles';
import PremiumBlock from '../../components/PremiumBlock';
import AdBanner from '../../components/AdBanner';
import { useTheme } from '../hooks/useTheme';
import { useSettings } from '../context/SettingsContext';
import { useMonetization } from '../context/MonetizationContext';
import { useButtonAnimation } from '../hooks/useButtonAnimation';
import { soundManager } from '../utils/sound';
import { RootStackParamList } from '../types/navigation';

type WorkoutNavProp = StackNavigationProp<RootStackParamList, 'WorkoutSettings'>;

function formatMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

interface SettingRowProps {
  icon: React.ReactNode;
  label: string;
  valueText: string;
  onDecrement: () => void;
  onIncrement: () => void;
  disableDecrement?: boolean;
  disableIncrement?: boolean;
  showDivider?: boolean;
}

const WorkoutSettingRow: React.FC<SettingRowProps> = ({
  icon,
  label,
  valueText,
  onDecrement,
  onIncrement,
  disableDecrement = false,
  disableIncrement = false,
  showDivider = true,
}) => {
  const { colors } = useTheme();
  const holdIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const holdTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stopHold = () => {
    if (holdTimeoutRef.current) {
      clearTimeout(holdTimeoutRef.current);
      holdTimeoutRef.current = null;
    }
    if (holdIntervalRef.current) {
      clearInterval(holdIntervalRef.current);
      holdIntervalRef.current = null;
    }
  };

  useEffect(() => stopHold, []);

  const startHold = (action: () => void, disabled: boolean) => {
    if (disabled) return;
    stopHold();
    holdTimeoutRef.current = setTimeout(() => {
      holdIntervalRef.current = setInterval(() => {
        action();
      }, 110);
    }, 350);
  };

  return (
    <View style={[styles.settingRow, { backgroundColor: colors.background }]}>
      <View style={styles.leftIconWrap}>{icon}</View>

      <View style={styles.rowCenter}>
        <View style={styles.rowLabels}>
          <Text style={[styles.rowTitle, { color: colors.textPrimary }]} numberOfLines={1}>
            {label}
          </Text>
          <Text style={[styles.rowValue, { color: colors.textSecondary }]} numberOfLines={1}>
            {valueText}
          </Text>
        </View>
        {showDivider && (
          <View style={[styles.rowDivider, { backgroundColor: colors.divider }]} />
        )}
      </View>

      <View style={styles.roundButtonsGroup}>
        <TouchableOpacity
          style={[
            styles.roundButton,
            { backgroundColor: colors.surfaceVariant },
            disableDecrement && styles.roundButtonDisabled,
          ]}
          onPress={onDecrement}
          onPressIn={() => startHold(onDecrement, disableDecrement)}
          onPressOut={stopHold}
          disabled={disableDecrement}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel={`Decrease ${label}`}
        >
          <MaterialIcons name="remove" size={22} color={colors.active} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.roundButton,
            { backgroundColor: colors.surfaceVariant },
            disableIncrement && styles.roundButtonDisabled,
          ]}
          onPress={onIncrement}
          onPressIn={() => startHold(onIncrement, disableIncrement)}
          onPressOut={stopHold}
          disabled={disableIncrement}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel={`Increase ${label}`}
        >
          <MaterialIcons name="add" size={22} color={colors.active} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const WorkoutSettings: React.FC = () => {
  const navigation = useNavigation<WorkoutNavProp>();
  const { colors } = useTheme();
  const { workoutConfig, updateWorkoutConfig, soundEnabled, t } = useSettings();
  const { isPremium, isPurchasing, priceLabel, buyRemoveAds } = useMonetization();
  const { scale, rotation, animateThenRun } = useButtonAnimation(180);

  const { roundDuration, restDuration, rounds, warmupDuration } = workoutConfig;

  // Preload audio assets cleanly
  useEffect(() => {
    soundManager.init();
  }, []);

  // Total training duration (warmup + N rounds + (N - 1) rests)
  const totalSeconds =
    warmupDuration + rounds * roundDuration + Math.max(0, rounds - 1) * restDuration;

  const formatTotalLength = (secs: number): string => {
    const hours = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const remSecs = secs % 60;

    if (hours > 0) {
      return remSecs > 0
        ? `${hours}${t.hourShort} ${mins}${t.minShort} ${remSecs}${t.secShort}`
        : `${hours}${t.hourShort} ${mins}${t.minShort}`;
    }
    if (mins > 0 && remSecs === 0) {
      return `${mins} ${mins === 1 ? t.minute : t.minutes}`;
    }
    if (mins > 0) {
      return `${mins}${t.minShort} ${remSecs}${t.secShort}`;
    }
    return `${remSecs} ${t.seconds}`;
  };

  const adjustRoundDuration = (direction: -1 | 1) => {
    const step = 15;
    const next = Math.max(15, Math.min(3600, roundDuration + direction * step));
    updateWorkoutConfig({ roundDuration: next });
  };

  const adjustRestDuration = (direction: -1 | 1) => {
    const step =
      direction > 0
        ? restDuration >= 60
          ? 15
          : 5
        : restDuration > 60
          ? 15
          : 5;
    const next = Math.max(0, Math.min(1800, restDuration + direction * step));
    updateWorkoutConfig({ restDuration: next });
  };

  const adjustRounds = (direction: -1 | 1) => {
    const next = Math.max(1, Math.min(99, rounds + direction));
    updateWorkoutConfig({ rounds: next });
  };

  const adjustWarmup = (direction: -1 | 1) => {
    const next = Math.max(0, Math.min(60, warmupDuration + direction * 5));
    updateWorkoutConfig({ warmupDuration: next });
  };

  const handleStartWorkout = () => {
    if (soundEnabled && warmupDuration === 0) {
      soundManager.playBell();
    }
    navigation.navigate('Training', {
      roundTime: roundDuration,
      restTime: restDuration,
      rounds,
      warmupTime: warmupDuration,
    });
  };

  const handleOpenSettings = () => {
    animateThenRun(() => {
      navigation.navigate('Settings');
    });
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['top', 'bottom']}
    >
      {/* Top Navigation Bar (Figma Frame 3 / 16) */}
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <Animated.View style={{ transform: [{ scale }, { rotate: rotation }] }}>
          <TouchableOpacity
            style={styles.settingsButton}
            onPress={handleOpenSettings}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            accessibilityRole="button"
            accessibilityLabel={t.settings}
          >
            <Image
              style={[styles.navIcon, { tintColor: colors.textPrimary }]}
              contentFit="contain"
              source={require('../../assets/settings.svg')}
            />
          </TouchableOpacity>
        </Animated.View>

        <Text style={[styles.headerTitle, { color: colors.textPrimary }]} numberOfLines={1}>
          {t.workoutSettings}
        </Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Total Training Length Banner (Figma Task Management Table Cell 04) */}
        <View style={[styles.totalCard, { backgroundColor: colors.surfaceVariant }]}>
          <Text style={[styles.totalTitle, { color: colors.textPrimary }]}>
            {t.totalTrainingLength}
          </Text>
          <Text style={[styles.totalSubtitle, { color: colors.textSecondary }]}>
            {formatTotalLength(totalSeconds)}
          </Text>
          <View style={[styles.totalDivider, { backgroundColor: colors.divider }]} />
        </View>

        {/* Workout Parameter Rows (Figma Frame 3 / 16) */}
        <View style={styles.rowsContainer}>
          <WorkoutSettingRow
            icon={
              <Image
                style={[styles.rowIcon, { tintColor: colors.textPrimary }]}
                contentFit="contain"
                source={require('../../assets/fight.svg')}
              />
            }
            label={t.roundDuration}
            valueText={formatMMSS(roundDuration)}
            onDecrement={() => adjustRoundDuration(-1)}
            onIncrement={() => adjustRoundDuration(1)}
            disableDecrement={roundDuration <= 15}
            disableIncrement={roundDuration >= 3600}
          />

          <WorkoutSettingRow
            icon={
              <Image
                style={[styles.rowIcon, { tintColor: colors.textPrimary }]}
                contentFit="contain"
                source={require('../../assets/rest.svg')}
              />
            }
            label={t.restDuration}
            valueText={formatMMSS(restDuration)}
            onDecrement={() => adjustRestDuration(-1)}
            onIncrement={() => adjustRestDuration(1)}
            disableDecrement={restDuration <= 0}
            disableIncrement={restDuration >= 1800}
          />

          <WorkoutSettingRow
            icon={
              <Image
                style={[styles.rowIcon, { tintColor: colors.textPrimary }]}
                contentFit="contain"
                source={require('../../assets/rounds.svg')}
              />
            }
            label={t.numberOfRounds}
            valueText={String(rounds)}
            onDecrement={() => adjustRounds(-1)}
            onIncrement={() => adjustRounds(1)}
            disableDecrement={rounds <= 1}
            disableIncrement={rounds >= 99}
          />

          <WorkoutSettingRow
            icon={<MaterialIcons name="timer" size={24} color={colors.textPrimary} />}
            label={t.warmupDuration}
            valueText={formatMMSS(warmupDuration)}
            onDecrement={() => adjustWarmup(-1)}
            onIncrement={() => adjustWarmup(1)}
            disableDecrement={warmupDuration <= 0}
            disableIncrement={warmupDuration >= 60}
            showDivider={false}
          />
        </View>

        {/* Primary Circular Play CTA (Figma Frame 3 / 16) */}
        <View style={styles.playSection}>
          <View
            style={[
              styles.playOuterRing,
              {
                borderColor: colors.playButtonRing,
                backgroundColor: colors.background,
              },
            ]}
          >
            <TouchableOpacity
              style={[
                styles.playInnerCircle,
                { backgroundColor: colors.playButtonBg },
              ]}
              onPress={handleStartWorkout}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel="Start training"
            >
              <MaterialIcons name="play-arrow" size={50} color={colors.playButtonIcon} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Bottom Premium Banner (hidden once isPremium is active) */}
        {!isPremium && (
          <View style={styles.premiumWrap}>
            <PremiumBlock
              onPress={buyRemoveAds}
              message={t.premiumMessage}
              price={priceLabel}
              loading={isPurchasing}
            />
          </View>
        )}
      </ScrollView>

      {/* Google AdMob Adaptive Banner (hidden once isPremium is active) */}
      <AdBanner />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  settingsButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  navIcon: {
    width: 24,
    height: 24,
  },
  headerTitle: {
    fontSize: FontSize.screenHeader_size,
    fontFamily: FontFamily.semiBold,
    letterSpacing: -0.4,
    textAlign: 'center',
    flex: 1,
  },
  headerSpacer: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingBottom: 16,
  },
  totalCard: {
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 4,
    position: 'relative',
  },
  totalTitle: {
    fontSize: FontSize.h3_size,
    lineHeight: 31,
    fontFamily: FontFamily.semiBold,
    letterSpacing: -0.4,
  },
  totalSubtitle: {
    fontSize: 17,
    lineHeight: 23,
    fontFamily: FontFamily.regular,
  },
  totalDivider: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 0,
    height: StyleSheet.hairlineWidth,
  },
  rowsContainer: {
    width: '100%',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    minHeight: 78,
    gap: 10,
  },
  leftIconWrap: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowIcon: {
    width: 24,
    height: 24,
  },
  rowCenter: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 16,
    position: 'relative',
  },
  rowLabels: {
    gap: 3,
  },
  rowTitle: {
    fontSize: 17,
    lineHeight: 22,
    fontFamily: FontFamily.regular,
    letterSpacing: -0.1,
  },
  rowValue: {
    fontSize: 17,
    lineHeight: 22,
    fontFamily: FontFamily.regular,
    fontVariant: ['tabular-nums'],
  },
  rowDivider: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: StyleSheet.hairlineWidth,
  },
  roundButtonsGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  roundButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  roundButtonDisabled: {
    opacity: 0.35,
  },
  playSection: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 28,
  },
  playOuterRing: {
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playInnerCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  premiumWrap: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
});

export default WorkoutSettings;
