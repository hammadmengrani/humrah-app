import { router } from 'expo-router';

import { InstantServiceScreen } from '@/features/home/components/InstantServiceScreen';

export default function InstantServiceRoute() {
  return (
    <InstantServiceScreen
      onBack={() => router.back()}
      onContinue={(serviceId, durationMinutes) =>
        router.push({
          pathname: '/(app)/(booking)/booking-details',
          params: { serviceId, durationMinutes: String(durationMinutes) },
        })
      }
    />
  );
}