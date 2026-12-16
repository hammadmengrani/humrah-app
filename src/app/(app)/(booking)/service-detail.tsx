import { router, useLocalSearchParams } from 'expo-router';

import { ServiceDetailFallback } from '@/features/home/components/ServiceDetailFallback';
import { ServiceDetailScreen } from '@/features/home/components/ServiceDetailScreen';
import { staticCustomerDetails } from '@/features/home/data/instantBooking';
import { getServiceDetailById } from '@/features/home/data/mockServices';
import { useCart } from '@/features/home/hooks/useCart';

export default function ServiceDetailRoute() {
  const { serviceId } = useLocalSearchParams<{ serviceId?: string }>();
  const { addItem } = useCart();
  const service = getServiceDetailById(serviceId);

  if (!service) {
    return <ServiceDetailFallback onBack={() => router.back()} />;
  }

  const handleBook = () => {
    addItem(service.id);
    router.push({
      pathname: '/(app)/(booking)/booking-details',
      params: {
        address: staticCustomerDetails.address,
        bookingMode: 'instant',
        day: 'Today',
        durationMinutes: '60',
        slot: 'As soon as possible',
      },
    });
  };

  return (
    <ServiceDetailScreen
      onBack={() => router.back()}
      onBook={handleBook}
      service={service}
    />
  );
}
