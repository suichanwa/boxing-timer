import { useRef } from 'react';
import { Animated } from 'react-native';

export const useButtonAnimation = (rotationDegrees = 180) => {
  const buttonScale = useRef(new Animated.Value(1)).current;
  const buttonRotate = useRef(new Animated.Value(0)).current;

  const rotation = buttonRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', `${rotationDegrees}deg`],
  });

  const animateThenRun = (callback?: () => void) => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(buttonScale, {
          toValue: 0.85,
          duration: 80,
          useNativeDriver: true,
        }),
        Animated.timing(buttonRotate, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(buttonScale, {
        toValue: 1,
        duration: 80,
        useNativeDriver: true,
      }),
    ]).start(() => {
      if (callback) {
        callback();
      }
      buttonRotate.setValue(0);
    });
  };

  return {
    scale: buttonScale,
    rotation,
    animateThenRun,
  };
};
