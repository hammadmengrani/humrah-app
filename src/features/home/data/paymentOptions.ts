import type {
  PaymentMethodId,
  PaymentMethodOption,
  WalletProviderOption,
} from '../types';

export const walletProviders: WalletProviderOption[] = [
  { id: 'jazzcash', label: 'JazzCash', iconName: 'phone-portrait-outline' },
  { id: 'easypaisa', label: 'Easypaisa', iconName: 'wallet-outline' },
  { id: 'sadapay', label: 'SadaPay', iconName: 'card-outline' },
  { id: 'nayapay', label: 'NayaPay', iconName: 'flash-outline' },
];

export const paymentMethodOptions: PaymentMethodOption[] = [
  {
    id: 'wallet',
    sectionLabel: 'Mobile Wallets',
    title: 'Pay via Mobile Wallet',
    subtitle: 'Use JazzCash, Easypaisa, SadaPay or NayaPay',
    iconName: 'wallet-outline',
  },
  {
    id: 'card',
    sectionLabel: 'Cards',
    title: 'Cards',
    subtitle: 'Visa, Mastercard & PayPak',
    iconName: 'card-outline',
  },
  {
    id: 'cash',
    sectionLabel: 'Pay Later',
    title: 'Cash after service',
    subtitle: 'Pay the helper directly after completion',
    iconName: 'cash-outline',
  },
];

export const PAYMENT_METHOD_LABELS: Record<PaymentMethodId, string> = {
  wallet: 'Mobile Wallet',
  card: 'Debit / Credit Card',
  cash: 'Cash after service',
};

export const RESCHEDULE_DAYS = ['Today', 'Tomorrow', 'Fri', 'Sat'] as const;

export const RESCHEDULE_SLOTS = [
  '10:00 AM',
  '12:30 PM',
  '03:00 PM',
  '05:30 PM',
  '07:30 PM',
] as const;

export const getWalletProviderLabel = (providerId?: string): string => {
  const match = walletProviders.find((item) => item.id === providerId);
  return match ? match.label : 'Mobile Wallet';
};
