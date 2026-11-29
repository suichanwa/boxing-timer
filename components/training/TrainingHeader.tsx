import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { FontFamily, FontSize } from '../../styles/GlobalStyles';
import { AppColors } from '../../src/context/ThemeContext';

interface TrainingHeaderProps {
  onBackPress: () => void;
  title?: string;
  colors: AppColors;
}

const TrainingHeader: React.FC<TrainingHeaderProps> = ({
  onBackPress,
  title = 'Training',
  colors,
}) => {
  return (
    <View style={[styles.navigationBar, { backgroundColor: colors.background }]}>
      <TouchableOpacity
        style={styles.leadingButton}
        onPress={onBackPress}
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        accessibilityRole="button"
        accessibilityLabel="Back"
      >
        <MaterialIcons name="arrow-back" size={24} color={colors.textPrimary} />
      </TouchableOpacity>
      <Text style={[styles.titleText, { color: colors.textPrimary }]} numberOfLines={1}>
        {title}
      </Text>
      <View style={styles.trailingSpacer} />
    </View>
  );
};

const styles = StyleSheet.create({
  navigationBar: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  leadingButton: {
    width: 48,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  titleText: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.screenHeader_size,
    letterSpacing: -0.4,
    textAlign: 'center',
    flex: 1,
  },
  trailingSpacer: {
    width: 48,
  },
});

export default TrainingHeader;
