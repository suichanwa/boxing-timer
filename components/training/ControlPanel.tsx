import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { AppColors } from '../../src/context/ThemeContext';

interface ControlPanelProps {
  isRunning: boolean;
  onPauseResume: () => void;
  onStop: () => void;
  onSkip: () => void;
  colors: AppColors;
  compact?: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  isRunning,
  onPauseResume,
  onStop,
  onSkip,
  colors,
  compact = false,
}) => {
  const sideSize = compact ? 64 : 80;
  const sideRadius = compact ? 20 : 24;
  const mainWidth = compact ? 104 : 128;
  const mainHeight = compact ? 74 : 96;
  const mainRadius = compact ? 26 : 32;
  const sideIconSize = compact ? 30 : 36;
  const mainIconSize = compact ? 40 : 48;

  return (
    <View style={styles.controlsContainer}>
      {/* Stop button */}
      <TouchableOpacity
        style={[
          styles.controlButton,
          {
            width: sideSize,
            height: sideSize,
            borderRadius: sideRadius,
            backgroundColor: colors.surfaceVariant,
          },
        ]}
        onPress={onStop}
        activeOpacity={0.75}
        accessibilityRole="button"
        accessibilityLabel="Stop workout"
      >
        <MaterialIcons name="stop" size={sideIconSize} color={colors.active} />
      </TouchableOpacity>

      {/* Play/Pause primary button */}
      <TouchableOpacity
        style={[
          styles.playPauseButton,
          {
            width: mainWidth,
            height: mainHeight,
            borderRadius: mainRadius,
            backgroundColor: isRunning ? colors.error : colors.primary,
          },
        ]}
        onPress={onPauseResume}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel={isRunning ? 'Pause timer' : 'Resume timer'}
      >
        <MaterialIcons
          name={isRunning ? 'pause' : 'play-arrow'}
          size={mainIconSize}
          color="#FFFFFF"
        />
      </TouchableOpacity>

      {/* Skip next phase button */}
      <TouchableOpacity
        style={[
          styles.controlButton,
          {
            width: sideSize,
            height: sideSize,
            borderRadius: sideRadius,
            backgroundColor: colors.surfaceVariant,
          },
        ]}
        onPress={onSkip}
        activeOpacity={0.75}
        accessibilityRole="button"
        accessibilityLabel="Skip to next phase"
      >
        <MaterialIcons name="skip-next" size={sideIconSize} color={colors.active} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  controlsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  controlButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  playPauseButton: {
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 8,
    elevation: 4,
  },
});

export default ControlPanel;
