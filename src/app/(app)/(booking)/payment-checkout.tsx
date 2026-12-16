import { router, useLocalSearchParams } from 'expo-router';

import { PaymentCheckoutScreen } from '@/features/home/components/PaymentCheckoutScreen';
import { staticCustomerDetails } from '@/features/home/data/instantBooking';
import { getServiceDetailById } from '@/features/home/data/mockServices';
import { useBookings } from '@/features/home/hooks/useBookings';
import { useCart } from '@/features/home/hooks/useCart';
import type { PaymentMethodId, WalletProviderId } from '@/features/home/types';

const parseMethod = (value?: string): PaymentMethodId => {
  if (value === 'card' || value === 'cash' || value === 'wallet') {
    return value;
  }
  return 'wallet';
};

const parseProvider = (value?: string): WalletProviderId => {
  if (
    value === 'jazzcash' ||
    value === 'easypaisa' ||
    value === 'sadapay' ||
    value === 'nayapay'
  ) {
    return value;
  }
  return 'jazzcash';
};

export default function PaymentCheckoutRoute() {
  const {
    address,
    amount,
    bookingMode,
    day,
    method,
    provider,
    serviceCount,
    serviceIds,
    slot,
  } = useLocalSearchParams<{
    address?: string;
    amount?: string;
    bookingMode?: string;
    day?: string;
    method?: string;
    provider?: string;
    serviceCount?: string;
    serviceIds?: string;
    slot?: string;
  }>();

  const { addBooking } = useBookings();
  const { clearCart } = useCart();

  const payableAmount = Number(amount) || 0;
  const parsedIds = (serviceIds ?? '')
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean);
  const serviceTitles = parsedIds
    .map((id) => getServiceDetailById(id)?.title)
    .filter((title): title is string => Boolean(title));
  const resolvedCount = Number(serviceCount) || Math.max(serviceTitles.length, 1);
  const resolvedMode = bookingMode === 'scheduled' ? 'scheduled' : 'instant';

  return (
    <PaymentCheckoutScreen
      amount={payableAmount}
      bookingMode={resolvedMode}
      initialProviderId={parseProvider(provider)}
      method={parseMethod(method)}
      onBack={() => router.back()}
      onCompleteCheckout={({ notes, paymentLabel }) => {
        const created = addBooking({
          address: address?.trim() || staticCustomerDetails.address,
          bookingMode: resolvedMode,
          day: day?.trim() || 'Today',
          notes,
          paymentLabel,
          paymentMethod: parseMethod(method),
          serviceCount: resolvedCount,
          serviceTitles:
            serviceTitles.length > 0 ? serviceTitles : ['Home Help Service'],
          slot: slot?.trim() || 'As soon as possible',
          totalAmount: payableAmount,
        });
        clearCart();
        return created.referenceCode;
      }}
      onGoHome={() => router.replace('/(app)/home')}
      onViewBookings={() => router.replace('/(app)/bookings')}
      serviceCount={resolvedCount}
    />
  );
}
