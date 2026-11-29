import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { FontFamily, FontSize, Padding } from '../../styles/GlobalStyles';
import { useTheme } from '../hooks/useTheme';
import { useSettings } from '../context/SettingsContext';
import { LANGUAGES, LanguageCode } from '../i18n/translations';

const LanguageScreen: React.FC = () => {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { languageCode, setLanguageCode, t } = useSettings();

  const handleSelectLanguage = (code: LanguageCode) => {
    setLanguageCode(code);
    navigation.goBack();
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['top', 'bottom']}
    >
      {/* Header (Figma Frame 22 #807:3883) */}
      <View style={[styles.header, { borderBottomColor: colors.divider }]}>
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
          {t.chooseLanguage}
        </Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {LANGUAGES.map((language) => {
          const isSelected = language.code === languageCode;
          return (
            <TouchableOpacity
              key={language.code}
              style={[
                styles.languageItem,
                { borderBottomColor: colors.divider },
                isSelected && { backgroundColor: colors.surfaceVariant },
              ]}
              onPress={() => handleSelectLanguage(language.code)}
              activeOpacity={0.75}
            >
              <View style={styles.languageInfo}>
                <Text
                  style={[
                    styles.nativeName,
                    { color: isSelected ? colors.active : colors.textPrimary },
                    isSelected && { fontFamily: FontFamily.semiBold },
                  ]}
                >
                  {language.nativeName}
                </Text>
                <Text style={[styles.englishName, { color: colors.textSecondary }]}>
                  {language.englishName}
                </Text>
              </View>

              {isSelected && (
                <MaterialIcons name="check" size={22} color={colors.active} />
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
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
    borderBottomWidth: StyleSheet.hairlineWidth,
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
  languageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: Padding.medium,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  languageInfo: {
    flex: 1,
  },
  nativeName: {
    fontSize: 17,
    fontFamily: FontFamily.regular,
    marginBottom: 2,
  },
  englishName: {
    fontSize: 13,
    fontFamily: FontFamily.regular,
  },
});

export default LanguageScreen;
