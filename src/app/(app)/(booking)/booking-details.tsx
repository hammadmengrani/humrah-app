import { router, useLocalSearchParams } from 'expo-router';

import { BookingDetailsScreen } from '@/features/home/components/BookingDetailsScreen';
import { useCart } from '@/features/home/hooks/useCart';

export default function BookingDetailsRoute() {
  const {
    address,
    bookingMode: modeParam,
    day,
    durationMinutes,
    serviceId,
    slot,
  } = useLocalSearchParams<{
    address?: string;
    bookingMode?: string;
    day?: string;
    durationMinutes?: string;
    serviceId?: string;
    slot?: string;
  }>();
  const { addedIds } = useCart();
  const bookingMode = bookingModeParam(modeParam);
  const cartServiceIds = Array.from(addedIds);
  const serviceIds =
    cartServiceIds.length > 0 ? cartServiceIds : serviceId ? [serviceId] : [];

  return (
    <BookingDetailsScreen
      bookingMode={bookingMode}
      address={address ?? ''}
      durationMinutes={Number(durationMinutes) || 60}
      day={day ?? 'Today'}
      onBack={() => router.back()}
      onProceedToPayment={(totalAmount) =>
        router.push({
          pathname: '/(app)/(booking)/payment-options',
          params: {
            address: address ?? '',
            amount: String(totalAmount),
            bookingMode,
            day: day ?? 'Today',
            serviceCount: String(serviceIds.length),
            serviceIds: serviceIds.join(','),
            slot: slot ?? 'As soon as possible',
          },
        })
      }
      serviceIds={serviceIds}
      slot={slot ?? 'As soon as possible'}
    />
  );
}

const bookingModeParam = (mode?: string): 'instant' | 'scheduled' =>
  mode === 'scheduled' ? 'scheduled' : 'instant';