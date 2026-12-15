import { useLocalSearchParams } from 'expo-router';

import { AddAddressScreen } from '@/features/location/components/AddAddressScreen';

export default function AddressRoute() {
  const { mode } = useLocalSearchParams<{ mode?: string }>();

  return <AddAddressScreen mode={mode === 'current' ? 'current' : 'manual'} />;
}
