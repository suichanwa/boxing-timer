import { useRef, useEffect } from 'react';
import { Animated } from 'react-native';

export const useScreenAnimation = (initialDelay = 0) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    const animationSequence = Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 240,
        delay: initialDelay,
        useNativeDriver: true,
      }),
      Animated.timing(translateAnim, {
        toValue: 0,
        duration: 240,
        delay: initialDelay,
        useNativeDriver: true,
      }),
    ]);

    animationSequence.start();

    return () => {
      animationSequence.stop();
    };
  }, [fadeAnim, translateAnim, initialDelay]);

  const animateOut = (onComplete?: () => void) => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 160,
        useNativeDriver: true,
      }),
      Animated.timing(translateAnim, {
        toValue: 20,
        duration: 160,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onComplete?.();
    });
  };

  return {
    opacity: fadeAnim,
    translateY: translateAnim,
    animateOut,
  };
};
