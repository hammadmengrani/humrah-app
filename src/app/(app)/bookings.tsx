import { Alert } from 'react-native';
import { router } from 'expo-router';

import { BookingsScreen } from '@/features/home/components/BookingsScreen';
import { useBookings } from '@/features/home/hooks/useBookings';

export default function BookingsRoute() {
  const { bookings, cancelBooking, updateBooking } = useBookings();

  return (
    <BookingsScreen
      bookings={bookings}
      onBookNow={() => router.replace('/(app)/home')}
      onCancelBooking={(booking) => {
        Alert.alert(
          'Cancel booking?',
          `Are you sure you want to cancel booking #${booking.referenceCode}?`,
          [
            { style: 'cancel', text: 'Keep booking' },
            {
              onPress: () => cancelBooking(booking.id),
              style: 'destructive',
              text: 'Cancel booking',
            },
          ],
        );
      }}
      onUpdateBooking={updateBooking}
    />
  );
}
