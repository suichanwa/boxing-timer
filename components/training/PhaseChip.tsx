import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { MaterialIcons } from '@expo/vector-icons';
import { FontFamily } from '../../styles/GlobalStyles';
import { TimerPhase } from '../../src/hooks/useTimer';

interface PhaseChipProps {
  phase: TimerPhase;
  label: string;
  backgroundColor: string;
  textColor: string;
  compact?: boolean;
}

const PhaseChip: React.FC<PhaseChipProps> = ({
  phase,
  label,
  backgroundColor,
  textColor,
  compact = false,
}) => {
  const iconSize = compact ? 22 : 28;

  const renderIcon = () => {
    if (phase === 'fight') {
      return (
        <Image
          source={require('../../assets/fight.svg')}
          style={{ width: iconSize, height: iconSize, tintColor: textColor }}
          contentFit="contain"
        />
      );
    }
    if (phase === 'rest') {
      return (
        <Image
          source={require('../../assets/rest.svg')}
          style={{ width: iconSize, height: iconSize, tintColor: textColor }}
          contentFit="contain"
        />
      );
    }
    if (phase === 'completed') {
      return <MaterialIcons name="emoji-events" size={iconSize} color={textColor} />;
    }
    return <MaterialIcons name="timer" size={iconSize} color={textColor} />;
  };

  return (
    <View
      style={[
        styles.phaseChip,
        compact && styles.phaseChipCompact,
        { backgroundColor },
      ]}
    >
      {renderIcon()}
      <Text
        style={[
          styles.phaseText,
          compact && styles.phaseTextCompact,
          { color: textColor },
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  phaseChip: {
    borderRadius: 9999,
    paddingVertical: 8,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  phaseChipCompact: {
    paddingVertical: 6,
    paddingHorizontal: 18,
  },
  phaseText: {
    fontSize: 24,
    fontFamily: FontFamily.medium,
    textAlign: 'center',
  },
  phaseTextCompact: {
    fontSize: 20,
  },
});

export default PhaseChip;
