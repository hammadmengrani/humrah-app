import type { Ionicons } from '@expo/vector-icons';
import type { ImageSourcePropType } from 'react-native';

export interface ServiceDetailContent {
  tagline: string;
  description: string;
  includes: string[];
}

export interface FeaturedPack {
  id: string;
  title: string;
  rating: string;
  price: number;
  originalPrice: number;
  duration: string;
  image: ImageSourcePropType;
  detail: ServiceDetailContent;
}

export interface HomeService {
  id: string;
  title: string;
  rating: string;
  price: number;
  originalPrice: number;
  image: ImageSourcePropType;
  detail: ServiceDetailContent;
}

export interface ServiceDetailItem {
  id: string;
  title: string;
  rating: string;
  price: number;
  originalPrice: number;
  duration?: string;
  image: ImageSourcePropType;
  detail: ServiceDetailContent;
}

export type PaymentMethodId = 'wallet' | 'card' | 'cash';

export type WalletProviderId = 'jazzcash' | 'easypaisa' | 'sadapay' | 'nayapay';

export type PaymentIconName = keyof typeof Ionicons.glyphMap;

export interface WalletProviderOption {
  id: WalletProviderId;
  label: string;
  iconName: PaymentIconName;
}

export interface PaymentMethodOption {
  id: PaymentMethodId;
  sectionLabel: string;
  title: string;
  subtitle: string;
  iconName: PaymentIconName;
  previewNote?: string;
}

export interface PaymentSelection {
  methodId: PaymentMethodId;
  providerId?: WalletProviderId;
  label: string;
}

export type BookingStatus = 'confirmed' | 'cancelled';

export interface BookingRecord {
  id: string;
  referenceCode: string;
  serviceTitles: string[];
  serviceCount: number;
  bookingMode: 'instant' | 'scheduled';
  day: string;
  slot: string;
  address: string;
  totalAmount: number;
  paymentMethod: PaymentMethodId;
  paymentLabel: string;
  status: BookingStatus;
  notes?: string;
  createdAt: string;
}

export interface BookingUpdateInput {
  day?: string;
  slot?: string;
  address?: string;
  notes?: string;
}
