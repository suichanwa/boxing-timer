import React, { useRef, useEffect } from 'react';
import {
  Text,
  StyleSheet,
  View,
  TouchableOpacity,
  Modal,
  Animated,
  Easing,
  Dimensions,
} from 'react-native';
import { FontFamily, FontSize } from '../styles/GlobalStyles';
import { AppColors } from '../src/context/ThemeContext';

interface AlertProps {
  onContinue: () => void;
  onQuit: () => void;
  colors: AppColors;
  title?: string;
  message?: string;
  continueLabel?: string;
  quitLabel?: string;
}

const Alert: React.FC<AlertProps> = ({
  onContinue,
  onQuit,
  colors,
  title = 'Are You Sure?',
  message = 'Do you really want to give up?',
  continueLabel = 'I can do it',
  quitLabel = 'Yes',
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.88)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 220,
        easing: Easing.out(Easing.back(1.2)),
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, scaleAnim]);

  const animateAndRun = (callback: () => void) => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(() => {
      callback();
    });
  };

  return (
    <Modal
      visible
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={() => animateAndRun(onContinue)}
    >
      <Animated.View
        style={[
          styles.overlay,
          {
            backgroundColor: colors.modalOverlay,
            opacity: fadeAnim,
          },
        ]}
      >
        <Animated.View
          style={[
            styles.alertContainer,
            {
              backgroundColor: colors.modalBg,
              borderColor: colors.border,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={styles.contentContainer}>
            <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
            <Text style={[styles.message, { color: colors.textSecondary }]}>{message}</Text>
          </View>

          <View style={[styles.buttonContainer, { borderTopColor: colors.border }]}>
            <TouchableOpacity
              style={[styles.button, { borderRightColor: colors.border, borderRightWidth: StyleSheet.hairlineWidth }]}
              onPress={() => animateAndRun(onContinue)}
              activeOpacity={0.75}
            >
              <Text style={[styles.continueText, { color: colors.active }]}>{continueLabel}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.button}
              onPress={() => animateAndRun(onQuit)}
              activeOpacity={0.75}
            >
              <Text style={[styles.quitText, { color: colors.error }]}>{quitLabel}</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
};

const { width } = Dimensions.get('window');
const alertWidth = Math.min(290, width - 48);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertContainer: {
    width: alertWidth,
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 10,
  },
  contentContainer: {
    paddingTop: 20,
    paddingBottom: 18,
    paddingHorizontal: 18,
    alignItems: 'center',
  },
  title: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.large,
    textAlign: 'center',
    marginBottom: 6,
  },
  message: {
    fontFamily: FontFamily.regular,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  button: {
    flex: 1,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  continueText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    textAlign: 'center',
  },
  quitText: {
    fontFamily: FontFamily.medium,
    fontSize: 16,
    textAlign: 'center',
  },
});

export default Alert;
