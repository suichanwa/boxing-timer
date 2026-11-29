import { Platform } from 'react-native';
import { TestIds } from 'react-native-google-mobile-ads';

/**
 * Set USE_TEST_ADS to false and replace the production Ad Unit IDs below
 * (and android_app_id in app.json) before uploading to Google Play Production.
 */
export const USE_TEST_ADS = true;

/**
 * One-time non-consumable In-App Product ID created in Google Play Console
 * (Monetize -> Products -> In-app products -> Create product).
 */
export const REMOVE_ADS_PRODUCT_ID = 'remove_ads';

const PROD_ANDROID_BANNER_ID = 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY';
const PROD_IOS_BANNER_ID = 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY';

const PROD_ANDROID_INTERSTITIAL_ID = 'ca-app-pub-XXXXXXXXXXXXXXXX/ZZZZZZZZZZ';
const PROD_IOS_INTERSTITIAL_ID = 'ca-app-pub-XXXXXXXXXXXXXXXX/ZZZZZZZZZZ';

export const ADMOB_BANNER_UNIT_ID =
  __DEV__ || USE_TEST_ADS
    ? TestIds.ADAPTIVE_BANNER
    : Platform.select({
        android: PROD_ANDROID_BANNER_ID,
        ios: PROD_IOS_BANNER_ID,
        default: TestIds.ADAPTIVE_BANNER,
      })!;

export const ADMOB_INTERSTITIAL_UNIT_ID =
  __DEV__ || USE_TEST_ADS
    ? TestIds.INTERSTITIAL
    : Platform.select({
        android: PROD_ANDROID_INTERSTITIAL_ID,
        ios: PROD_IOS_INTERSTITIAL_ID,
        default: TestIds.INTERSTITIAL,
      })!;
