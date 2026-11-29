import React from 'react';
import { StyleSheet, Animated, Text, View, useWindowDimensions } from 'react-native';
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

  const fontSize = isLandscape
    ? Math.round(Math.min(width * 0.22, height * 0.5, 200))
    : Math.round(Math.min(width * 0.5, height * 0.22, 208));

  // Keep lineHeight strictly larger than fontSize so Android never clips ascenders/descenders
  const safeLineHeight = Math.round(fontSize * 1.12);
  const fontFamily = isRunning ? FontFamily.bold : FontFamily.regular;

  if (isLandscape) {
    return (
      <Animated.View
        style={[styles.landscapeWrap, { transform: [{ scale: timerScale }] }]}
      >
        <Text
          style={[
            styles.digitText,
            {
              fontSize,
              lineHeight: safeLineHeight,
              fontFamily,
              color,
            },
          ]}
          allowFontScaling={false}
          numberOfLines={1}
        >
          {`${mm}:${ss}`}
        </Text>
      </Animated.View>
    );
  }

  return (
    <Animated.View
      style={[styles.portraitWrap, { transform: [{ scale: timerScale }] }]}
    >
      <View style={styles.rowBox}>
        <Text
          style={[
            styles.digitText,
            {
              fontSize,
              lineHeight: safeLineHeight,
              fontFamily,
              color,
            },
          ]}
          allowFontScaling={false}
          numberOfLines={1}
        >
          {mm}
        </Text>
      </View>

      <View style={[styles.rowBox, { marginTop: -Math.round(fontSize * 0.16) }]}>
        <Text
          style={[
            styles.digitText,
            {
              fontSize,
              lineHeight: safeLineHeight,
              fontFamily,
              color,
            },
          ]}
          allowFontScaling={false}
          numberOfLines={1}
        >
          {ss}
        </Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  portraitWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  landscapeWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  rowBox: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  digitText: {
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
    includeFontPadding: true,
  },
});

export default TimerDisplay;
