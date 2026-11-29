import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';
import { useMonetization } from '../src/context/MonetizationContext';
import { ADMOB_BANNER_UNIT_ID } from '../src/config/monetization';

const AdBanner: React.FC = () => {
  const { isPremium } = useMonetization();
  const [failed, setFailed] = useState(false);

  if (isPremium || failed) {
    return null;
  }

  return (
    <View style={styles.container}>
      <BannerAd
        unitId={ADMOB_BANNER_UNIT_ID}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{
          requestNonPersonalizedAdsOnly: true,
        }}
        onAdFailedToLoad={(error) => {
          console.warn('Banner ad failed to load:', error?.message || error);
          setFailed(true);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 6,
  },
});

export default AdBanner;
