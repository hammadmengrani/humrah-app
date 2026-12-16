import { router, useLocalSearchParams } from 'expo-router';

import { InstantServiceScreen } from '@/features/home/components/InstantServiceScreen';
import type { BookingMode } from '@/features/home/data/instantBooking';
import { useCart } from '@/features/home/hooks/useCart';

export default function InstantServiceRoute() {
  const { mode, serviceId } = useLocalSearchParams<{
    mode?: string;
    serviceId?: string;
  }>();
  const { addItems } = useCart();
  const bookingMode: BookingMode = mode === 'scheduled' ? 'scheduled' : 'instant';

  return (
    <InstantServiceScreen
      bookingMode={bookingMode}
      initialServiceId={serviceId}
      onBack={() => router.back()}
      onContinue={(serviceIds, durationMinutes, schedule) => {
        addItems(serviceIds);
        router.push({
          pathname: '/(app)/(booking)/booking-details',
          params: {
            address: schedule.address,
            bookingMode: schedule.mode,
            day: schedule.day,
            durationMinutes: String(durationMinutes),
            slot: schedule.slot,
          },
        });
      }}
    />
  );
}
