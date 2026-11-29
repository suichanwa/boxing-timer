import { useRef, useEffect } from 'react';
import { Animated } from 'react-native';

export const useTimerAnimation = (
  isRunning: boolean,
  timeLeft: number,
  phaseKey: string
): Animated.Value => {
  const timerScale = useRef(new Animated.Value(1)).current;

  // Stronger pulse on phase changes or final 3 seconds
  useEffect(() => {
    if (!isRunning) {
      timerScale.setValue(1);
      return;
    }

    const isWarning = timeLeft > 0 && timeLeft <= 3;
    const targetScale = isWarning ? 1.06 : 1.015;

    const anim = Animated.sequence([
      Animated.timing(timerScale, {
        toValue: targetScale,
        duration: 90,
        useNativeDriver: true,
      }),
      Animated.timing(timerScale, {
        toValue: 1,
        duration: 140,
        useNativeDriver: true,
      }),
    ]);

    anim.start();

    return () => {
      anim.stop();
    };
  }, [isRunning, timeLeft, phaseKey, timerScale]);

  return timerScale;
};
