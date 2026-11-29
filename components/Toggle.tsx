import React, { useEffect, useRef } from 'react';
import { StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { Border, Padding } from '../styles/GlobalStyles';
import { useTheme } from '../src/hooks/useTheme';

interface ToggleProps {
  value?: boolean;
  onValueChange?: (value: boolean) => void;
  disabled?: boolean;
}

const Toggle: React.FC<ToggleProps> = ({
  value = false,
  onValueChange = () => {},
  disabled = false,
}) => {
  const { colors } = useTheme();
  const slideAnimation = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(slideAnimation, {
      toValue: value ? 1 : 0,
      duration: 180,
      useNativeDriver: false,
    }).start();
  }, [value, slideAnimation]);

  const handleToggle = () => {
    if (disabled) return;
    onValueChange(!value);
  };

  const knobPosition = slideAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 22],
  });

  const backgroundColor = slideAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.toggleOffBg, colors.toggleOnBg],
  });

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handleToggle}
      disabled={disabled}
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled }}
    >
      <Animated.View style={[styles.toggle, styles.knobLayout, { backgroundColor }]}>
        <Animated.View style={[styles.knob, styles.knobLayout, { left: knobPosition }]} />
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  knobLayout: {
    overflow: 'hidden',
    borderRadius: Border.br_341xl,
  },
  knob: {
    shadowColor: 'rgba(0, 0, 0, 0.14)',
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 4,
    shadowOpacity: 1,
    backgroundColor: '#FFFFFF',
    width: 28,
    height: 28,
    position: 'absolute',
    top: 2,
  },
  toggle: {
    width: 52,
    height: 32,
    paddingVertical: Padding.p_11xs,
  },
});

export default Toggle;
