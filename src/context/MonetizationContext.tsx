import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
} from 'react';
import { Alert, Platform } from 'react-native';
import {
  initConnection,
  endConnection,
  getProducts,
  requestPurchase,
  getAvailablePurchases,
  finishTransaction,
  purchaseUpdatedListener,
  purchaseErrorListener,
  flushFailedPurchasesCachedAsPendingAndroid,
  Product,
  Purchase,
  PurchaseError,
  ErrorCode,
} from 'react-native-iap';
import mobileAds, {
  InterstitialAd,
  AdEventType,
} from 'react-native-google-mobile-ads';
import { useSettings } from './SettingsContext';
import {
  REMOVE_ADS_PRODUCT_ID,
  ADMOB_INTERSTITIAL_UNIT_ID,
} from '../config/monetization';

export interface MonetizationContextValue {
  isPremium: boolean;
  isStoreReady: boolean;
  isPurchasing: boolean;
  isRestoring: boolean;
  priceLabel: string;
  buyRemoveAds: () => Promise<void>;
  restorePurchases: () => Promise<void>;
  showWorkoutCompleteInterstitial: () => void;
}

const MonetizationContext = createContext<MonetizationContextValue | null>(null);

export const MonetizationProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { isPremium, setIsPremium, isLoaded, t } = useSettings();

  const [isStoreReady, setIsStoreReady] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [isRestoring, setIsRestoring] = useState(false);

  const interstitialRef = useRef<InterstitialAd | null>(null);
  const interstitialLoadedRef = useRef(false);

  // Initialize Google Mobile Ads SDK for non-premium users
  useEffect(() => {
    if (!isLoaded || isPremium) return;

    mobileAds()
      .initialize()
      .catch((error) => {
        console.warn('AdMob initialization error:', error);
      });
  }, [isLoaded, isPremium]);

  // Preload an interstitial ad to display cleanly after workout completion
  const loadInterstitial = useCallback(() => {
    if (isPremium) return;

    try {
      const ad = InterstitialAd.createForAdRequest(ADMOB_INTERSTITIAL_UNIT_ID, {
        requestNonPersonalizedAdsOnly: true,
      });

      const unsubLoaded = ad.addAdEventListener(AdEventType.LOADED, () => {
        interstitialLoadedRef.current = true;
      });

      const unsubClosed = ad.addAdEventListener(AdEventType.CLOSED, () => {
        interstitialLoadedRef.current = false;
        unsubLoaded();
        unsubClosed();
        unsubError();
        // Preload next interstitial for future workouts
        loadInterstitial();
      });

      const unsubError = ad.addAdEventListener(AdEventType.ERROR, () => {
        interstitialLoadedRef.current = false;
        unsubLoaded();
        unsubClosed();
        unsubError();
      });

      interstitialRef.current = ad;
      interstitialLoadedRef.current = false;
      ad.load();
    } catch (error) {
      console.warn('Failed to load interstitial ad:', error);
    }
  }, [isPremium]);

  useEffect(() => {
    if (!isLoaded || isPremium) {
      interstitialRef.current = null;
      interstitialLoadedRef.current = false;
      return;
    }
    loadInterstitial();
  }, [isLoaded, isPremium, loadInterstitial]);

  const showWorkoutCompleteInterstitial = useCallback(() => {
    if (isPremium) return;
    if (interstitialRef.current && interstitialLoadedRef.current) {
      interstitialRef.current.show().catch((error) => {
        console.warn('Failed to show interstitial ad:', error);
      });
    }
  }, [isPremium]);

  // Initialize Google Play / App Store Billing connection & listeners
  useEffect(() => {
    let mounted = true;
    let purchaseUpdateSub: ReturnType<typeof purchaseUpdatedListener> | null = null;
    let purchaseErrorSub: ReturnType<typeof purchaseErrorListener> | null = null;

    const setupIAP = async () => {
      try {
        const connected = await initConnection();
        if (!connected || !mounted) return;

        if (Platform.OS === 'android') {
          await flushFailedPurchasesCachedAsPendingAndroid().catch(() => {});
        }

        const products = await getProducts({ skus: [REMOVE_ADS_PRODUCT_ID] });
        if (mounted && products.length > 0) {
          setProduct(products[0]);
          setIsStoreReady(true);
        }

        // Silently verify existing entitlements on startup
        const existing = await getAvailablePurchases().catch(() => [] as Purchase[]);
        if (
          mounted &&
          existing.some((item) => item.productId === REMOVE_ADS_PRODUCT_ID)
        ) {
          setIsPremium(true);
        }

        purchaseUpdateSub = purchaseUpdatedListener(async (purchase: Purchase) => {
          const receipt = purchase.transactionReceipt || purchase.purchaseToken;
          if (!receipt) return;

          try {
            await finishTransaction({ purchase, isConsumable: false });
            if (purchase.productId === REMOVE_ADS_PRODUCT_ID) {
              setIsPremium(true);
              Alert.alert(t.purchaseSuccessTitle, t.purchaseSuccessMsg, [
                { text: t.ok },
              ]);
            }
          } catch (finishErr) {
            console.warn('Failed to finish transaction:', finishErr);
          } finally {
            setIsPurchasing(false);
          }
        });

        purchaseErrorSub = purchaseErrorListener((error: PurchaseError) => {
          setIsPurchasing(false);
          if (error.code === ErrorCode.E_USER_CANCELLED) {
            return;
          }
          console.warn('IAP purchase error:', error);
          Alert.alert(t.premiumTitle, error.message || t.purchaseUnavailableMsg, [
            { text: t.ok },
          ]);
        });
      } catch (error) {
        console.warn('IAP connection unavailable (sideloaded or offline):', error);
      }
    };

    setupIAP();

    return () => {
      mounted = false;
      purchaseUpdateSub?.remove();
      purchaseErrorSub?.remove();
      endConnection().catch(() => {});
    };
  }, [setIsPremium, t.ok, t.premiumTitle, t.purchaseSuccessMsg, t.purchaseSuccessTitle, t.purchaseUnavailableMsg]);

  const buyRemoveAds = useCallback(async () => {
    if (isPremium || isPurchasing) return;

    if (!isStoreReady || !product) {
      Alert.alert(t.purchaseUnavailableTitle, t.purchaseUnavailableMsg, [
        { text: t.ok },
      ]);
      return;
    }

    setIsPurchasing(true);
    try {
      if (Platform.OS === 'android') {
        await requestPurchase({ skus: [REMOVE_ADS_PRODUCT_ID] });
      } else {
        await requestPurchase({ sku: REMOVE_ADS_PRODUCT_ID });
      }
    } catch (error: unknown) {
      setIsPurchasing(false);
      const err = error as { code?: string; message?: string };
      if (err?.code === ErrorCode.E_USER_CANCELLED) return;
      Alert.alert(
        t.purchaseUnavailableTitle,
        err?.message || t.purchaseUnavailableMsg,
        [{ text: t.ok }]
      );
    }
  }, [
    isPremium,
    isPurchasing,
    isStoreReady,
    product,
    t.ok,
    t.purchaseUnavailableMsg,
    t.purchaseUnavailableTitle,
  ]);

  const restorePurchases = useCallback(async () => {
    if (isRestoring) return;

    setIsRestoring(true);
    try {
      const purchases = await getAvailablePurchases();
      const ownsRemoveAds = purchases.some(
        (item) => item.productId === REMOVE_ADS_PRODUCT_ID
      );

      if (ownsRemoveAds) {
        setIsPremium(true);
        Alert.alert(t.purchaseSuccessTitle, t.restoreSuccessMsg, [{ text: t.ok }]);
      } else {
        Alert.alert(t.restorePurchases, t.restoreNoneMsg, [{ text: t.ok }]);
      }
    } catch (error) {
      console.warn('Restore purchases failed:', error);
      Alert.alert(t.purchaseUnavailableTitle, t.purchaseUnavailableMsg, [
        { text: t.ok },
      ]);
    } finally {
      setIsRestoring(false);
    }
  }, [
    isRestoring,
    setIsPremium,
    t.ok,
    t.purchaseSuccessTitle,
    t.purchaseUnavailableMsg,
    t.purchaseUnavailableTitle,
    t.restoreNoneMsg,
    t.restorePurchases,
    t.restoreSuccessMsg,
  ]);

  const priceLabel = product?.localizedPrice
    ? `${product.localizedPrice}`
    : t.premiumPrice;

  const value = useMemo<MonetizationContextValue>(
    () => ({
      isPremium,
      isStoreReady,
      isPurchasing,
      isRestoring,
      priceLabel,
      buyRemoveAds,
      restorePurchases,
      showWorkoutCompleteInterstitial,
    }),
    [
      isPremium,
      isStoreReady,
      isPurchasing,
      isRestoring,
      priceLabel,
      buyRemoveAds,
      restorePurchases,
      showWorkoutCompleteInterstitial,
    ]
  );

  return (
    <MonetizationContext.Provider value={value}>
      {children}
    </MonetizationContext.Provider>
  );
};

export const useMonetization = (): MonetizationContextValue => {
  const ctx = useContext(MonetizationContext);
  if (!ctx) {
    throw new Error('useMonetization must be used within a MonetizationProvider');
  }
  return ctx;
};
