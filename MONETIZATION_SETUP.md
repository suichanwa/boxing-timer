# Google Play Billing & AdMob Setup (`with-ads` branch)

This branch integrates:
- **`react-native-iap`** — One-time non-consumable `remove_ads` ($0.99) Google Play Billing product + **Restore Purchases** in Settings.
- **`react-native-google-mobile-ads`** — Anchored adaptive Banner ads on `WorkoutSettings` / `Settings` and a post-workout Interstitial ad, all automatically disabled once `isPremium` is unlocked.
- **Persisted state** — `isPremium` is saved in `AsyncStorage` via `SettingsContext` and reconciled with Google Play on launch / restore.

## Before Publishing to Google Play

1. **Create the In-App Product in Google Play Console**
   - Upload an initial signed `.aab` (`cd android && ./gradlew bundleRelease` or `npm run build:prod`) to the **Internal testing** track.
   - Go to **Monetize → Products → In-app products → Create product**.
   - Set **Product ID** to `remove_ads` (must match `REMOVE_ADS_PRODUCT_ID` in `src/config/monetization.ts`), set the price to **$0.99 USD**, and activate it.
   - Add your Google account under **Setup → License testing** to test purchases without being charged.

2. **Configure Your Real Google AdMob IDs**
   - In **`app.json`**, replace the Google test App ID (`ca-app-pub-3940256099942544~3347511713`) with your real AdMob Android App ID in both `"expo.plugins"` and `"react-native-google-mobile-ads"`.
   - In **`src/config/monetization.ts`**, replace `PROD_ANDROID_BANNER_ID` and `PROD_ANDROID_INTERSTITIAL_ID` with your real AdMob Ad Unit IDs, and set `USE_TEST_ADS = false`.

3. **Build & Test via Play Console Internal Testing**
   - Build a release `.aab` (`eas build --platform android --profile production` or `./gradlew bundleRelease` with your release upload keystore).
   - Install from the Play Store Internal Testing opt-in link — real Google Play Billing dialogs only work for builds installed from Google Play (sideloaded APKs will show test AdMob ads and a guidance dialog when tapping purchase).
