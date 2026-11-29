import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Animated,
  Modal,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { FontFamily, FontSize } from '../../styles/GlobalStyles';
import PremiumBlock from '../../components/PremiumBlock';
import AdBanner from '../../components/AdBanner';
import Toggle from '../../components/Toggle';
import { useTheme } from '../hooks/useTheme';
import { ThemeMode } from '../context/ThemeContext';
import { useSettings } from '../context/SettingsContext';
import { useMonetization } from '../context/MonetizationContext';
import { useStaggeredItems } from '../hooks/useStaggeredItems';
import { getLanguageDisplayName } from '../i18n/translations';
import { RootStackParamList } from '../types/navigation';

type SettingsNavProp = StackNavigationProp<RootStackParamList, 'Settings'>;

const SettingsScreen: React.FC = () => {
  const navigation = useNavigation<SettingsNavProp>();
  const { colors, themeMode, setThemeMode } = useTheme();
  const {
    soundEnabled,
    vibrationEnabled,
    rotationEnabled,
    languageCode,
    setSoundEnabled,
    setVibrationEnabled,
    setRotationEnabled,
    t,
  } = useSettings();

  const {
    isPremium,
    isPurchasing,
    isRestoring,
    priceLabel,
    buyRemoveAds,
    restorePurchases,
  } = useMonetization();

  const [themeMenuVisible, setThemeMenuVisible] = useState(false);
  const { itemsAnimatedStyles } = useStaggeredItems(7, 45);

  const themeLabels: Record<ThemeMode, string> = {
    system: t.themeSystem,
    light: t.themeLight,
    dark: t.themeDark,
  };

  const handleSelectTheme = (mode: ThemeMode) => {
    setThemeMode(mode);
    setThemeMenuVisible(false);
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['top', 'bottom']}
    >
      {/* Header (Figma Frame 10 / 17) */}
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          accessibilityRole="button"
          accessibilityLabel="Back"
        >
          <MaterialIcons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]} numberOfLines={1}>
          {t.settings}
        </Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.settingsList}>
          {/* 1. Sound (Figma volume_up) */}
          <Animated.View
            style={[
              styles.settingRow,
              itemsAnimatedStyles[0],
              { borderBottomColor: colors.divider },
            ]}
          >
            <View style={styles.rowLeft}>
              <View style={styles.iconBox}>
                <MaterialIcons name="volume-up" size={24} color={colors.textPrimary} />
              </View>
              <View style={styles.textGroup}>
                <Text style={[styles.rowLabel, { color: colors.textPrimary }]}>{t.sound}</Text>
                <Text style={[styles.rowDesc, { color: colors.textSecondary }]}>
                  {t.soundDesc}
                </Text>
              </View>
            </View>
            <Toggle value={soundEnabled} onValueChange={setSoundEnabled} />
          </Animated.View>

          {/* 2. Vibration (Figma vibration) */}
          <Animated.View
            style={[
              styles.settingRow,
              itemsAnimatedStyles[1],
              { borderBottomColor: colors.divider },
            ]}
          >
            <View style={styles.rowLeft}>
              <View style={styles.iconBox}>
                <MaterialIcons name="vibration" size={24} color={colors.textPrimary} />
              </View>
              <View style={styles.textGroup}>
                <Text style={[styles.rowLabel, { color: colors.textPrimary }]}>
                  {t.vibration}
                </Text>
                <Text style={[styles.rowDesc, { color: colors.textSecondary }]}>
                  {t.vibrationDesc}
                </Text>
              </View>
            </View>
            <Toggle value={vibrationEnabled} onValueChange={setVibrationEnabled} />
          </Animated.View>

          {/* 3. Screen Rotation (Figma screen_rotation) */}
          <Animated.View
            style={[
              styles.settingRow,
              itemsAnimatedStyles[2],
              { borderBottomColor: colors.divider },
            ]}
          >
            <View style={styles.rowLeft}>
              <View style={styles.iconBox}>
                <MaterialIcons name="screen-rotation" size={24} color={colors.textPrimary} />
              </View>
              <View style={styles.textGroup}>
                <Text style={[styles.rowLabel, { color: colors.textPrimary }]}>
                  {t.screenRotation}
                </Text>
                <Text style={[styles.rowDesc, { color: colors.textSecondary }]}>
                  {t.screenRotationDesc}
                </Text>
              </View>
            </View>
            <Toggle value={rotationEnabled} onValueChange={setRotationEnabled} />
          </Animated.View>

          {/* 4. Language (Figma language) */}
          <Animated.View
            style={[
              styles.settingRow,
              itemsAnimatedStyles[3],
              { borderBottomColor: colors.divider },
            ]}
          >
            <TouchableOpacity
              style={styles.fullRowPress}
              onPress={() => navigation.navigate('Language')}
              activeOpacity={0.7}
            >
              <View style={styles.rowLeft}>
                <View style={styles.iconBox}>
                  <MaterialIcons name="language" size={24} color={colors.textPrimary} />
                </View>
                <View style={styles.textGroup}>
                  <Text style={[styles.rowLabel, { color: colors.textPrimary }]}>
                    {t.language}
                  </Text>
                  <Text style={[styles.rowDesc, { color: colors.textSecondary }]}>
                    {t.languageDesc}
                  </Text>
                </View>
              </View>

              <View style={styles.selectorRight}>
                <Text style={[styles.selectorValue, { color: colors.textSecondary }]}>
                  {getLanguageDisplayName(languageCode)}
                </Text>
                <MaterialIcons
                  name="chevron-right"
                  size={20}
                  color={colors.textSecondary}
                />
              </View>
            </TouchableOpacity>
          </Animated.View>

          {/* 5. Theme (Figma color_lens + Frame 23 dropdown menu) */}
          <Animated.View
            style={[
              styles.settingRow,
              itemsAnimatedStyles[4],
              { borderBottomColor: colors.divider },
            ]}
          >
            <TouchableOpacity
              style={styles.fullRowPress}
              onPress={() => setThemeMenuVisible(true)}
              activeOpacity={0.7}
            >
              <View style={styles.rowLeft}>
                <View style={styles.iconBox}>
                  <MaterialIcons name="color-lens" size={24} color={colors.textPrimary} />
                </View>
                <View style={styles.textGroup}>
                  <Text style={[styles.rowLabel, { color: colors.textPrimary }]}>
                    {t.theme}
                  </Text>
                  <Text style={[styles.rowDesc, { color: colors.textSecondary }]}>
                    {t.themeDesc}
                  </Text>
                </View>
              </View>

              <View style={styles.selectorRight}>
                <Text style={[styles.selectorValue, { color: colors.textSecondary }]}>
                  {themeLabels[themeMode]}
                </Text>
                <MaterialIcons
                  name="chevron-right"
                  size={20}
                  color={colors.textSecondary}
                />
              </View>
            </TouchableOpacity>
          </Animated.View>
          {/* 6. Restore Purchases (Google Play Billing) */}
          <Animated.View
            style={[
              styles.settingRow,
              itemsAnimatedStyles[5],
              { borderBottomColor: colors.divider },
            ]}
          >
            <TouchableOpacity
              style={styles.fullRowPress}
              onPress={restorePurchases}
              disabled={isRestoring}
              activeOpacity={0.7}
            >
              <View style={styles.rowLeft}>
                <View style={styles.iconBox}>
                  <MaterialIcons
                    name={isPremium ? 'verified' : 'restore'}
                    size={24}
                    color={isPremium ? colors.active : colors.textPrimary}
                  />
                </View>
                <View style={styles.textGroup}>
                  <Text style={[styles.rowLabel, { color: colors.textPrimary }]}>
                    {isPremium ? t.premiumActive : t.restorePurchases}
                  </Text>
                  <Text style={[styles.rowDesc, { color: colors.textSecondary }]}>
                    {isPremium ? t.premiumActiveDesc : t.restorePurchasesDesc}
                  </Text>
                </View>
              </View>

              {isRestoring ? (
                <ActivityIndicator size="small" color={colors.active} />
              ) : (
                !isPremium && (
                  <MaterialIcons
                    name="chevron-right"
                    size={20}
                    color={colors.textSecondary}
                  />
                )
              )}
            </TouchableOpacity>
          </Animated.View>
        </View>

        {/* Premium Banner (hidden once isPremium is active) */}
        {!isPremium && (
          <Animated.View style={[styles.premiumWrap, itemsAnimatedStyles[6]]}>
            <PremiumBlock
              onPress={buyRemoveAds}
              message={t.premiumMessage}
              price={priceLabel}
              loading={isPurchasing}
            />
          </Animated.View>
        )}
      </ScrollView>

      {/* Google AdMob Adaptive Banner (hidden once isPremium is active) */}
      <AdBanner />

      {/* Theme Picker Menu Modal (Figma Frame 23 #825:906) */}
      <Modal
        visible={themeMenuVisible}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setThemeMenuVisible(false)}
      >
        <Pressable
          style={[styles.menuBackdrop, { backgroundColor: colors.modalOverlay }]}
          onPress={() => setThemeMenuVisible(false)}
        >
          <View
            style={[
              styles.themeMenuCard,
              {
                backgroundColor: colors.modalBg,
                borderColor: colors.border,
              },
            ]}
          >
            <Text style={[styles.themeMenuTitle, { color: colors.textPrimary }]}>
              {t.theme}
            </Text>

            {(['system', 'light', 'dark'] as ThemeMode[]).map((mode) => {
              const selected = themeMode === mode;
              const iconName: keyof typeof MaterialIcons.glyphMap =
                mode === 'system'
                  ? 'brightness-auto'
                  : mode === 'light'
                    ? 'light-mode'
                    : 'dark-mode';

              return (
                <TouchableOpacity
                  key={mode}
                  style={[
                    styles.themeMenuItem,
                    selected && { backgroundColor: colors.surfaceVariant },
                  ]}
                  onPress={() => handleSelectTheme(mode)}
                  activeOpacity={0.75}
                >
                  <View style={styles.themeMenuItemLeft}>
                    <MaterialIcons
                      name={iconName}
                      size={20}
                      color={selected ? colors.active : colors.textPrimary}
                    />
                    <Text
                      style={[
                        styles.themeMenuItemText,
                        { color: selected ? colors.active : colors.textPrimary },
                        selected && { fontFamily: FontFamily.semiBold },
                      ]}
                    >
                      {themeLabels[mode]}
                    </Text>
                  </View>
                  {selected && (
                    <MaterialIcons name="check" size={20} color={colors.active} />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontSize: FontSize.screenHeader_size,
    fontFamily: FontFamily.semiBold,
    letterSpacing: -0.4,
    textAlign: 'center',
    flex: 1,
  },
  headerSpacer: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  settingsList: {
    paddingHorizontal: 16,
    marginTop: 4,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  fullRowPress: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 12,
  },
  iconBox: {
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  textGroup: {
    flex: 1,
  },
  rowLabel: {
    fontSize: 17,
    fontFamily: FontFamily.regular,
    marginBottom: 2,
  },
  rowDesc: {
    fontSize: 13,
    fontFamily: FontFamily.regular,
  },
  selectorRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  selectorValue: {
    fontSize: 15,
    fontFamily: FontFamily.regular,
  },
  premiumWrap: {
    paddingHorizontal: 16,
    paddingTop: 28,
  },
  menuBackdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  themeMenuCard: {
    width: '100%',
    maxWidth: 280,
    borderRadius: 14,
    borderWidth: 1,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  themeMenuTitle: {
    fontSize: 16,
    fontFamily: FontFamily.semiBold,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  themeMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 10,
  },
  themeMenuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  themeMenuItemText: {
    fontSize: 16,
    fontFamily: FontFamily.regular,
  },
});

export default SettingsScreen;
