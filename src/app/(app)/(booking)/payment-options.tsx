import { Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

import { PaymentOptionsScreen } from '@/features/home/components/PaymentOptionsScreen';

export default function PaymentOptionsRoute() {
  const {
    address,
    amount,
    bookingMode,
    day,
    serviceCount,
    serviceIds,
    slot,
  } = useLocalSearchParams<{
    address?: string;
    amount?: string;
    bookingMode?: string;
    day?: string;
    serviceCount?: string;
    serviceIds?: string;
    slot?: string;
  }>();
  const payableAmount = Number(amount) || 0;

  return (
    <PaymentOptionsScreen
      amount={payableAmount}
      onBack={() => router.back()}
      onCouponPress={() =>
        Alert.alert(
          'Coupons',
          'Coupons are not available in this preview.',
          [{ text: 'OK' }],
        )
      }
      onProceedToPay={(selection) => {
        router.push({
          pathname: '/(app)/(booking)/payment-checkout',
          params: {
            address: address ?? '',
            amount: String(payableAmount),
            bookingMode: bookingMode === 'scheduled' ? 'scheduled' : 'instant',
            day: day ?? 'Today',
            method: selection.methodId,
            provider: selection.providerId ?? '',
            serviceCount: serviceCount ?? '1',
            serviceIds: serviceIds ?? '',
            slot: slot ?? 'As soon as possible',
          },
        });
      }}
    />
  );
}
