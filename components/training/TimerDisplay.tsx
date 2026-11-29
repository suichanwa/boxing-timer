import React from 'react';
import { StyleSheet, Animated, useWindowDimensions } from 'react-native';
import { FontFamily } from '../../styles/GlobalStyles';

interface TimerDisplayProps {
  minutes: number;
  seconds: number;
  timerScale: Animated.Value;
  color: string;
  isRunning: boolean;
  isLandscape?: boolean;
}

const TimerDisplay: React.FC<TimerDisplayProps> = ({
  minutes,
  seconds,
  timerScale,
  color,
  isRunning,
  isLandscape = false,
}) => {
  const { width, height } = useWindowDimensions();

  const mm = minutes.toString().padStart(2, '0');
  const ss = seconds.toString().padStart(2, '0');

  // Figma uses 256px / 0.85em on 393x852 portrait, and horizontal 02:59 in landscape (Frame 20)
  const fontSize = isLandscape
    ? Math.round(Math.min(width * 0.24, height * 0.56, 220))
    : Math.round(Math.min(width * 0.56, height * 0.245, 224));

  const lineHeight = isLandscape ? Math.round(fontSize * 1.05) : Math.round(fontSize * 0.88);

  return (
    <Animated.Text
      style={[
        styles.timerText,
        {
          fontSize,
          lineHeight,
          fontFamily: isRunning ? FontFamily.bold : FontFamily.regular,
          color,
          transform: [{ scale: timerScale }],
        },
      ]}
      adjustsFontSizeToFit
      numberOfLines={isLandscape ? 1 : 2}
    >
      {isLandscape ? `${mm}:${ss}` : `${mm}\n${ss}`}
    </Animated.Text>
  );
};

const styles = StyleSheet.create({
  timerText: {
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
    includeFontPadding: false,
  },
});

export default TimerDisplay;
