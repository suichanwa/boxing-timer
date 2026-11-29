import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Vibration,
  BackHandler,
  Animated,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useKeepAwake } from 'expo-keep-awake';
import { FontFamily, FontSize, Padding } from '../../styles/GlobalStyles';
import Alert from '../../components/Alert';
import TrainingHeader from '../../components/training/TrainingHeader';
import PhaseChip from '../../components/training/PhaseChip';
import TimerDisplay from '../../components/training/TimerDisplay';
import ControlPanel from '../../components/training/ControlPanel';
import { useTimer, TimerPhase } from '../hooks/useTimer';
import { useTimerAnimation } from '../hooks/useTimerAnimation';
import { useTheme } from '../hooks/useTheme';
import { useSettings } from '../context/SettingsContext';
import { useMonetization } from '../context/MonetizationContext';
import { soundManager } from '../utils/sound';
import { RootStackParamList } from '../types/navigation';

type TrainingRouteProp = RouteProp<RootStackParamList, 'Training'>;
type TrainingNavProp = StackNavigationProp<RootStackParamList, 'Training'>;

function formatCompactDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hours > 0) {
    return `${hours}:${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  }
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

const TrainingScreen: React.FC = () => {
  useKeepAwake();

  const navigation = useNavigation<TrainingNavProp>();
  const route = useRoute<TrainingRouteProp>();
  const { colors } = useTheme();
  const { soundEnabled, vibrationEnabled, t } = useSettings();
  const { showWorkoutCompleteInterstitial } = useMonetization();
  const { width, height } = useWindowDimensions();

  const isLandscape = width > height;

  const {
    roundTime = 180,
    restTime = 20,
    rounds = 8,
    warmupTime = 5,
  } = route.params || {};

  const [showAlert, setShowAlert] = useState(false);

  const badgeScale = useRef(new Animated.Value(0.75)).current;
  const contentOpacity = useRef(new Animated.Value(0)).current;

  // Stop any playing audio when leaving the screen
  useEffect(() => {
    soundManager.init();
    return () => {
      soundManager.stopAll();
    };
  }, []);

  const handlePhaseChange = useCallback(
    (nextPhase: TimerPhase) => {
      if (nextPhase === 'fight' || nextPhase === 'rest') {
        if (soundEnabled) {
          soundManager.playBell();
        }
        if (vibrationEnabled) {
          Vibration.vibrate([0, 220, 100, 220]);
        }
      }
    },
    [soundEnabled, vibrationEnabled]
  );

  const handleWarningCountdown = useCallback(() => {
    if (soundEnabled) {
      soundManager.playLast3Seconds();
    }
    if (vibrationEnabled) {
      Vibration.vibrate(120);
    }
  }, [soundEnabled, vibrationEnabled]);

  const handleComplete = useCallback(() => {
    if (soundEnabled) {
      soundManager.playBell();
    }
    if (vibrationEnabled) {
      Vibration.vibrate([0, 300, 120, 300, 120, 400]);
    }
    setTimeout(() => {
      showWorkoutCompleteInterstitial();
    }, 900);
  }, [soundEnabled, vibrationEnabled, showWorkoutCompleteInterstitial]);

  const {
    phase,
    isRunning,
    isCompleted,
    currentRound,
    totalRounds,
    timeLeft,
    setIsRunning,
    toggleRunning,
    skipToNext,
    restart,
    formatTime,
  } = useTimer({
    roundTime,
    restTime,
    rounds,
    warmupTime,
    onPhaseChange: handlePhaseChange,
    onWarningCountdown: handleWarningCountdown,
    onComplete: handleComplete,
  });

  // Celebratory entrance animation on Workout Complete
  useEffect(() => {
    if (isCompleted) {
      badgeScale.setValue(0.72);
      contentOpacity.setValue(0);
      Animated.parallel([
        Animated.spring(badgeScale, {
          toValue: 1,
          tension: 55,
          friction: 7,
          useNativeDriver: true,
        }),
        Animated.timing(contentOpacity, {
          toValue: 1,
          duration: 280,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isCompleted, badgeScale, contentOpacity]);

  const timerScale = useTimerAnimation(isRunning, timeLeft, `${phase}-${currentRound}`);

  const handleTogglePauseResume = useCallback(() => {
    if (isRunning) {
      soundManager.stopAll();
    }
    toggleRunning();
  }, [isRunning, toggleRunning]);

  const handleStopPress = useCallback(() => {
    soundManager.stopAll();
    if (isCompleted) {
      navigation.goBack();
      return;
    }
    if (isRunning) {
      setIsRunning(false);
    }
    setShowAlert(true);
  }, [isCompleted, isRunning, navigation, setIsRunning]);

  // Intercept Android hardware back button while training
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (showAlert) {
        setShowAlert(false);
        return true;
      }
      if (!isCompleted) {
        handleStopPress();
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [handleStopPress, isCompleted, showAlert]);

  const handleQuitConfirmed = () => {
    soundManager.stopAll();
    setShowAlert(false);
    navigation.goBack();
  };

  const handleContinueWorkout = () => {
    setShowAlert(false);
  };

  const handleRestart = () => {
    soundManager.stopAll();
    restart();
  };

  const getPhaseColors = (): { bg: string; fg: string } => {
    if (phase === 'warmup') {
      return { bg: colors.warningBg, fg: colors.warning };
    }
    if (phase === 'rest') {
      return { bg: colors.restBg, fg: colors.rest };
    }
    if (phase === 'completed') {
      return { bg: colors.restBg, fg: colors.rest };
    }
    return { bg: colors.roundBg, fg: colors.round };
  };

  const getPhaseLabel = (): string => {
    if (phase === 'warmup') return t.getReady;
    if (phase === 'rest') return t.rest;
    if (phase === 'completed') return t.workoutComplete;
    return `${t.fight} ${currentRound}/${totalRounds}`;
  };

  const { minutes, seconds } = formatTime(timeLeft);
  const chipColors = getPhaseColors();
  const phaseLabel = getPhaseLabel();

  const totalFightSeconds = totalRounds * roundTime;
  const totalWorkoutSeconds =
    warmupTime + totalFightSeconds + Math.max(0, totalRounds - 1) * restTime;

  if (isCompleted) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background }]}
        edges={['top', 'bottom', 'left', 'right']}
      >
        <TrainingHeader
          onBackPress={() => navigation.goBack()}
          title={t.training}
          colors={colors}
        />

        <ScrollView
          contentContainerStyle={styles.completedScrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View
            style={[
              styles.completedInner,
              { opacity: contentOpacity },
            ]}
          >
            {/* Concentric Trophy Hero Badge (mirrors Figma circular play ring) */}
            <Animated.View
              style={[
                styles.trophyOuterRing,
                {
                  borderColor: colors.restBg,
                  backgroundColor: colors.background,
                  transform: [{ scale: badgeScale }],
                },
              ]}
            >
              <View
                style={[
                  styles.trophyInnerCircle,
                  { backgroundColor: colors.restBg },
                ]}
              >
                <MaterialIcons name="emoji-events" size={50} color={colors.rest} />
              </View>
            </Animated.View>

            {/* Title & Completed Pill */}
            <View style={styles.completedTextBlock}>
              <Text style={[styles.completedTitle, { color: colors.textPrimary }]}>
                {t.workoutComplete}
              </Text>
              <View
                style={[
                  styles.completedPill,
                  { backgroundColor: colors.restBg },
                ]}
              >
                <MaterialIcons name="check-circle" size={16} color={colors.rest} />
                <Text style={[styles.completedPillText, { color: colors.rest }]}>
                  {totalRounds} {t.roundsCompleted}
                </Text>
              </View>
            </View>

            {/* 3-Column Workout Summary Card */}
            <View
              style={[
                styles.statsCard,
                {
                  backgroundColor: colors.surfaceVariant,
                  borderColor: colors.divider,
                },
              ]}
            >
              <View style={styles.statItem}>
                <Image
                  source={require('../../assets/rounds.svg')}
                  style={[styles.statIcon, { tintColor: colors.active }]}
                  contentFit="contain"
                />
                <Text style={[styles.statValue, { color: colors.textPrimary }]}>
                  {totalRounds}
                </Text>
                <Text
                  style={[styles.statLabel, { color: colors.textSecondary }]}
                  numberOfLines={1}
                >
                  {t.numberOfRounds}
                </Text>
              </View>

              <View style={[styles.statDivider, { backgroundColor: colors.divider }]} />

              <View style={styles.statItem}>
                <Image
                  source={require('../../assets/fight.svg')}
                  style={[styles.statIcon, { tintColor: colors.active }]}
                  contentFit="contain"
                />
                <Text style={[styles.statValue, { color: colors.textPrimary }]}>
                  {formatCompactDuration(totalFightSeconds)}
                </Text>
                <Text
                  style={[styles.statLabel, { color: colors.textSecondary }]}
                  numberOfLines={1}
                >
                  {t.fight}
                </Text>
              </View>

              <View style={[styles.statDivider, { backgroundColor: colors.divider }]} />

              <View style={styles.statItem}>
                <MaterialIcons name="timer" size={20} color={colors.active} />
                <Text style={[styles.statValue, { color: colors.textPrimary }]}>
                  {formatCompactDuration(totalWorkoutSeconds)}
                </Text>
                <Text
                  style={[styles.statLabel, { color: colors.textSecondary }]}
                  numberOfLines={1}
                >
                  {t.totalTrainingLength}
                </Text>
              </View>
            </View>

            {/* Action Pills */}
            <View style={styles.completedActions}>
              <TouchableOpacity
                style={[styles.completedPrimaryBtn, { backgroundColor: colors.primary }]}
                onPress={handleRestart}
                activeOpacity={0.85}
              >
                <MaterialIcons name="replay" size={22} color="#FFFFFF" />
                <Text style={styles.completedPrimaryText}>{t.trainAgain}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.completedSecondaryBtn,
                  { backgroundColor: colors.surfaceVariant },
                ]}
                onPress={() => navigation.goBack()}
                activeOpacity={0.8}
              >
                <MaterialIcons name="check" size={20} color={colors.active} />
                <Text style={[styles.completedSecondaryText, { color: colors.active }]}>
                  {t.done}
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['top', 'bottom', 'left', 'right']}
    >
      {/* Portrait Header */}
      {!isLandscape && (
        <TrainingHeader
          onBackPress={handleStopPress}
          title={t.training}
          colors={colors}
        />
      )}

      {isLandscape ? (
        /* Landscape Full-Screen Layout (Figma Frame 20 #806:510) */
        <View style={styles.landscapeContainer}>
          <TouchableOpacity
            style={styles.landscapeBack}
            onPress={handleStopPress}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            <MaterialIcons name="arrow-back" size={26} color={colors.textPrimary} />
          </TouchableOpacity>

          <View style={styles.landscapeMain}>
            <TimerDisplay
              minutes={minutes}
              seconds={seconds}
              timerScale={timerScale}
              color={colors.timerText}
              isRunning={isRunning}
              isLandscape
            />

            <View style={styles.landscapeRight}>
              <PhaseChip
                phase={phase}
                label={phaseLabel}
                backgroundColor={chipColors.bg}
                textColor={chipColors.fg}
                compact
              />

              <ControlPanel
                isRunning={isRunning}
                onPauseResume={handleTogglePauseResume}
                onStop={handleStopPress}
                onSkip={skipToNext}
                colors={colors}
                compact
              />
            </View>
          </View>
        </View>
      ) : (
        /* Portrait Layout (Figma Frames 4, 5, 6, 8, 13, 14, 15, 18, 19) */
        <View style={styles.timerContainer}>
          <PhaseChip
            phase={phase}
            label={phaseLabel}
            backgroundColor={chipColors.bg}
            textColor={chipColors.fg}
          />

          <View style={styles.displayWrap}>
            <TimerDisplay
              minutes={minutes}
              seconds={seconds}
              timerScale={timerScale}
              color={colors.timerText}
              isRunning={isRunning}
            />
          </View>

          <ControlPanel
            isRunning={isRunning}
            onPauseResume={handleTogglePauseResume}
            onStop={handleStopPress}
            onSkip={skipToNext}
            colors={colors}
          />
        </View>
      )}

      {/* Quit Confirmation Alert Modal (Figma #783:11206 / #783:16684) */}
      {showAlert && (
        <Alert
          onContinue={handleContinueWorkout}
          onQuit={handleQuitConfirmed}
          colors={colors}
          title={t.quitTitle}
          message={t.quitMessage}
          continueLabel={t.quitContinue}
          quitLabel={t.quitConfirm}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  timerContainer: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Padding.large,
    paddingTop: 16,
    paddingBottom: 36,
  },
  displayWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  landscapeContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 12,
    justifyContent: 'center',
  },
  landscapeBack: {
    position: 'absolute',
    top: 12,
    left: 20,
    zIndex: 10,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  landscapeMain: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 32,
  },
  landscapeRight: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  completedScrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  completedInner: {
    width: '100%',
    maxWidth: 360,
    alignSelf: 'center',
    alignItems: 'center',
    gap: 24,
  },
  trophyOuterRing: {
    width: 124,
    height: 124,
    borderRadius: 62,
    borderWidth: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trophyInnerCircle: {
    width: 102,
    height: 102,
    borderRadius: 51,
    justifyContent: 'center',
    alignItems: 'center',
  },
  completedTextBlock: {
    alignItems: 'center',
    gap: 10,
  },
  completedTitle: {
    fontSize: 28,
    lineHeight: 34,
    fontFamily: FontFamily.bold,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  completedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 9999,
  },
  completedPillText: {
    fontSize: 15,
    fontFamily: FontFamily.semiBold,
  },
  statsCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    paddingVertical: 18,
    paddingHorizontal: 8,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 4,
  },
  statIcon: {
    width: 20,
    height: 20,
  },
  statValue: {
    fontSize: 20,
    fontFamily: FontFamily.bold,
    fontVariant: ['tabular-nums'],
  },
  statLabel: {
    fontSize: 12,
    fontFamily: FontFamily.regular,
    textAlign: 'center',
  },
  statDivider: {
    width: StyleSheet.hairlineWidth,
    height: 44,
  },
  completedActions: {
    width: '100%',
    gap: 12,
    marginTop: 4,
  },
  completedPrimaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 56,
    borderRadius: 74,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 8,
    elevation: 4,
  },
  completedPrimaryText: {
    color: '#FFFFFF',
    fontSize: FontSize.large,
    fontFamily: FontFamily.semiBold,
  },
  completedSecondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 52,
    borderRadius: 74,
  },
  completedSecondaryText: {
    fontSize: FontSize.large,
    fontFamily: FontFamily.medium,
  },
});

export default TrainingScreen;
