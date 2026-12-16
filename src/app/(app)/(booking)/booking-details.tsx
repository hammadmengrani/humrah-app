import { Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

import { BookingDetailsScreen } from '@/features/home/components/BookingDetailsScreen';

export default function BookingDetailsRoute() {
  const { durationMinutes, serviceId } = useLocalSearchParams<{
    durationMinutes?: string;
    serviceId?: string;
  }>();

  return (
    <BookingDetailsScreen
      durationMinutes={Number(durationMinutes) || 60}
      onBack={() => router.back()}
      onConfirm={() => {
        Alert.alert(
          'Request confirmed',
          'Your instant service request is ready. This preview does not submit a real booking.',
          [{ text: 'View bookings', onPress: () => router.replace('/(app)/bookings') }],
        );
      }}
      serviceId={serviceId ?? ''}
    />
  );
}