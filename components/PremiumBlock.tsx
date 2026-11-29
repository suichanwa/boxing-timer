import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { Image } from 'expo-image';
import { FontFamily, Color } from '../styles/GlobalStyles';
import { useTheme } from '../src/hooks/useTheme';

interface PremiumBlockProps {
  onPress?: () => void;
  price?: string;
  message?: string;
  style?: StyleProp<ViewStyle>;
  visible?: boolean;
  loading?: boolean;
}

const PremiumBlock: React.FC<PremiumBlockProps> = ({
  onPress = () => {},
  price = 'For 0.99 USD',
  message = 'Get rid of the annoying ads!',
  style,
  visible = true,
  loading = false,
}) => {
  const { colors } = useTheme();

  if (!visible) return null;

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      disabled={loading}
      style={[styles.premiumBlock, { backgroundColor: colors.bannerBg }, style]}
    >
      <View style={styles.backgroundContainer} pointerEvents="none">
        <Image
          style={styles.backgroundImage}
          contentFit="cover"
          source={require('../assets/premium-block.png')}
        />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.subText} numberOfLines={2}>
          {message}
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <View style={styles.primaryBtn}>
          {loading ? (
            <ActivityIndicator size="small" color={colors.primaryCta} />
          ) : (
            <Text style={[styles.buttonText, { color: colors.primaryCta }]} numberOfLines={1}>
              {price}
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  premiumBlock: {
    borderRadius: 10,
    width: '100%',
    height: 88,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
    paddingHorizontal: 20,
    position: 'relative',
  },
  backgroundContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    opacity: 0.4,
  },
  textContainer: {
    flex: 1,
    paddingRight: 12,
    zIndex: 1,
  },
  subText: {
    fontSize: 19,
    lineHeight: 24,
    fontFamily: FontFamily.bold,
    color: Color.white,
    textAlign: 'left',
  },
  buttonContainer: {
    zIndex: 1,
  },
  primaryBtn: {
    shadowColor: 'rgba(21, 16, 78, 0.23)',
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 11,
    elevation: 6,
    shadowOpacity: 1,
    borderRadius: 100,
    backgroundColor: Color.white,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    height: 36,
    minWidth: 108,
  },
  buttonText: {
    fontSize: 12,
    fontFamily: FontFamily.bold,
    textAlign: 'center',
  },
});

export default PremiumBlock;
