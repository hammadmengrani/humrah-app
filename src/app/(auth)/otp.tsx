import { useLocalSearchParams } from 'expo-router';

import { OtpVerificationScreen } from '@/features/auth/components/OtpVerificationScreen';

export default function OtpRoute() {
  const { phone } = useLocalSearchParams<{ phone?: string }>();

  return <OtpVerificationScreen phone={phone ?? ''} />;
}
