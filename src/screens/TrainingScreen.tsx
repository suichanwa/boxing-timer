import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Vibration,
  BackHandler,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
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

  const timerScale = useTimerAnimation(isRunning, timeLeft, `${phase}-${currentRound}`);

  const handleStopPress = useCallback(() => {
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
    setShowAlert(false);
    navigation.goBack();
  };

  const handleContinueWorkout = () => {
    setShowAlert(false);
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

        <View style={styles.completedContainer}>
          <PhaseChip
            phase="completed"
            label={t.workoutComplete}
            backgroundColor={chipColors.bg}
            textColor={chipColors.fg}
          />

          <Text style={[styles.completedSummary, { color: colors.textSecondary }]}>
            {totalRounds} {t.roundsCompleted}
          </Text>

          <View style={styles.completedActions}>
            <TouchableOpacity
              style={[styles.completedPrimaryBtn, { backgroundColor: colors.primary }]}
              onPress={restart}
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
              <Text style={[styles.completedSecondaryText, { color: colors.active }]}>
                {t.done}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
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
                onPauseResume={toggleRunning}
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
            onPauseResume={toggleRunning}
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
  completedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 20,
  },
  completedSummary: {
    fontSize: 18,
    fontFamily: FontFamily.medium,
  },
  completedActions: {
    marginTop: 16,
    width: '100%',
    maxWidth: 280,
    gap: 12,
  },
  completedPrimaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 54,
    borderRadius: 74,
  },
  completedPrimaryText: {
    color: '#FFFFFF',
    fontSize: FontSize.large,
    fontFamily: FontFamily.semiBold,
  },
  completedSecondaryBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    borderRadius: 74,
  },
  completedSecondaryText: {
    fontSize: FontSize.large,
    fontFamily: FontFamily.medium,
  },
});

export default TrainingScreen;
