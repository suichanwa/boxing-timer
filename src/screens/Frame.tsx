import React, { useRef, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { FontFamily, FontSize, Gap, Padding } from '../../styles/GlobalStyles';
import { useTheme } from '../hooks/useTheme';
import { useSettings } from '../context/SettingsContext';
import { RootStackParamList } from '../types/navigation';

type FrameNavProp = StackNavigationProp<RootStackParamList, 'Frame'>;

const Frame: React.FC = () => {
  const navigation = useNavigation<FrameNavProp>();
  const { colors, isDark } = useTheme();
  const { t, markIntroSeen } = useSettings();

  const ctaTranslateY = useRef(new Animated.Value(120)).current;
  const ctaOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.88)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        tension: 45,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.spring(ctaTranslateY, {
        toValue: 0,
        tension: 45,
        friction: 8,
        delay: 180,
        useNativeDriver: true,
      }),
      Animated.timing(ctaOpacity, {
        toValue: 1,
        duration: 320,
        delay: 180,
        useNativeDriver: true,
      }),
    ]).start();
  }, [ctaOpacity, ctaTranslateY, logoScale]);

  const handleContinue = () => {
    markIntroSeen();
    navigation.replace('WorkoutSettings');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.logoContainer}>
        <Animated.View style={{ transform: [{ scale: logoScale }] }}>
          <Image
            style={styles.logoIcon}
            contentFit="contain"
            source={require('../../assets/logo.png')}
          />
        </Animated.View>
      </View>

      <Animated.View
        style={[
          styles.footer,
          {
            opacity: ctaOpacity,
            transform: [{ translateY: ctaTranslateY }],
          },
        ]}
      >
        <TouchableOpacity
          style={[styles.continueButton, { backgroundColor: colors.primary }]}
          onPress={handleContinue}
          activeOpacity={0.85}
        >
          <Text style={[styles.continueText, { color: colors.textInverted }]}>
            {t.continueBtn}
          </Text>
        </TouchableOpacity>

        <View style={styles.poweredByRow}>
          <Text style={[styles.poweredByText, { color: colors.textPrimary }]}>
            {t.poweredBy}
          </Text>
          <Image
            style={[styles.wwaLogo, isDark && { tintColor: '#FFFFFF' }]}
            contentFit="contain"
            source={require('../../assets/WWA logo.svg')}
          />
        </View>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 48,
  },
  logoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoIcon: {
    width: 132,
    height: 132,
  },
  footer: {
    width: '100%',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 24,
  },
  continueButton: {
    width: 255,
    paddingHorizontal: 24,
    paddingVertical: Padding.medium,
    borderRadius: 74,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: 'rgba(0, 0, 0, 0.14)',
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    shadowOpacity: 1,
    elevation: 6,
  },
  continueText: {
    fontSize: FontSize.large,
    fontFamily: FontFamily.medium,
    lineHeight: 23,
    textAlign: 'center',
  },
  poweredByRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Gap.small + 2,
  },
  poweredByText: {
    fontSize: FontSize.large,
    fontFamily: FontFamily.semiBold,
    letterSpacing: -0.4,
  },
  wwaLogo: {
    width: 40,
    height: 20,
  },
});

export default Frame;
