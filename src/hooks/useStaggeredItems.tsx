import { useRef, useEffect } from 'react';
import { Animated } from 'react-native';

export const useStaggeredItems = (itemCount: number, staggerDelay = 60) => {
  const opacityAnimations = useRef(
    Array.from({ length: itemCount }, () => new Animated.Value(0))
  ).current;

  const translateAnimations = useRef(
    Array.from({ length: itemCount }, () => new Animated.Value(14))
  ).current;

  const itemsAnimatedStyles = opacityAnimations.map((opacity, index) => ({
    opacity,
    transform: [{ translateY: translateAnimations[index] }],
  }));

  useEffect(() => {
    const animations = opacityAnimations.map((opacity, index) =>
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 260,
          useNativeDriver: true,
        }),
        Animated.timing(translateAnimations[index], {
          toValue: 0,
          duration: 260,
          useNativeDriver: true,
        }),
      ])
    );

    const sequence = Animated.stagger(staggerDelay, animations);
    sequence.start();

    return () => {
      sequence.stop();
    };
  }, [opacityAnimations, translateAnimations, staggerDelay]);

  return {
    itemsAnimatedStyles,
  };
};
