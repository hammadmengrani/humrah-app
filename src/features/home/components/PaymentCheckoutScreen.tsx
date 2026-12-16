import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { theme } from '@/constants/theme';

import {
  PAYMENT_METHOD_LABELS,
  getWalletProviderLabel,
} from '../data/paymentOptions';
import type { PaymentMethodId, WalletProviderId } from '../types';
import { CardCheckoutForm } from './CardCheckoutForm';
import { CashCheckoutForm } from './CashCheckoutForm';
import { CheckoutConfirmationView } from './CheckoutConfirmationView';
import { WalletCheckoutForm } from './WalletCheckoutForm';

type CheckoutStage = 'input' | 'processing' | 'confirmed';

export interface CheckoutCompletePayload {
  notes?: string;
  paymentLabel: string;
}

export interface PaymentCheckoutScreenProps {
  amount: number;
  bookingMode: 'instant' | 'scheduled';
  initialProviderId?: WalletProviderId;
  method: PaymentMethodId;
  onBack: () => void;
  onCompleteCheckout: (payload: CheckoutCompletePayload) => string;
  onGoHome: () => void;
  onViewBookings: () => void;
  serviceCount: number;
  style?: StyleProp<ViewStyle>;
}

export const PaymentCheckoutScreen = ({
  amount,
  bookingMode,
  initialProviderId = 'jazzcash',
  method,
  onBack,
  onCompleteCheckout,
  onGoHome,
  onViewBookings,
  serviceCount,
  style,
}: PaymentCheckoutScreenProps) => {
  const insets = useSafeAreaInsets();
  const [stage, setStage] = useState<CheckoutStage>('input');
  const [walletProviderId, setWalletProviderId] =
    useState<WalletProviderId>(initialProviderId);
  const [cardLastFour, setCardLastFour] = useState('');
  const [cashNote, setCashNote] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const [referenceCode, setReferenceCode] = useState('HMR-4821');
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  const buildPaymentLabel = (): string => {
    if (method === 'wallet') {
      return `${getWalletProviderLabel(walletProviderId)} (Preview)`;
    }
    if (method === 'card') {
      return cardLastFour ? `Card •••• ${cardLastFour}` : PAYMENT_METHOD_LABELS.card;
    }
    return PAYMENT_METHOD_LABELS.cash;
  };

  const handleConfirmPay = () => {
    if (!isFormValid || stage !== 'input') {
      return;
    }

    setStage('processing');
    setProcessingStep(0);

    const stepTimer = setTimeout(() => {
      setProcessingStep(1);
    }, 600);

    const completeTimer = setTimeout(() => {
      const paymentLabel = buildPaymentLabel();
      const createdRef = onCompleteCheckout({
        notes: cashNote.trim() || undefined,
        paymentLabel,
      });
      setReferenceCode(createdRef);
      setStage('confirmed');
    }, 1300);

    timersRef.current.push(stepTimer, completeTimer);
  };

  const methodTitle =
    method === 'wallet'
      ? getWalletProviderLabel(walletProviderId)
      : PAYMENT_METHOD_LABELS[method];

  const ctaLabel =
    method === 'cash'
      ? 'Confirm Cash Booking'
      : `Pay Rs. ${amount.toLocaleString('en-PK')}`;

  if (stage === 'confirmed') {
    return (
      <SafeAreaView edges={['top', 'bottom']} style={[styles.root, style]}>
        <StatusBar style="dark" />
        <CheckoutConfirmationView
          amount={amount}
          bookingMode={bookingMode}
          onGoHome={onGoHome}
          onViewBookings={onViewBookings}
          paymentLabel={buildPaymentLabel()}
          referenceCode={referenceCode}
          serviceCount={serviceCount}
        />
      </SafeAreaView>
    );
  }

  if (stage === 'processing') {
    const processingCopy =
      processingStep === 0
        ? method === 'cash'
          ? 'Confirming your cash booking...'
          : 'Verifying payment details...'
        : 'Creating your booking preview...';

    return (
      <SafeAreaView edges={['top', 'bottom']} style={[styles.root, style]}>
        <StatusBar style="dark" />
        <View style={styles.processingContainer}>
          <View style={styles.spinnerCard}>
            <ActivityIndicator color={theme.colors.primary} size="large" />
            <Text style={styles.processingTitle}>{processingCopy}</Text>
            <Text style={styles.processingSubtitle}>
              Please wait a moment while we prepare your booking.
            </Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={[]} style={[styles.root, style]}>
      <StatusBar style="dark" />
      <ScreenHeader
        onBack={onBack}
        subtitle={`To Pay: Rs. ${amount.toLocaleString('en-PK')}`}
        title="Checkout"
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardWrap}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.summaryCard}>
            <View style={styles.summaryLeft}>
              <Text style={styles.summaryMethod}>{methodTitle}</Text>
              <Text style={styles.summaryMeta}>
                {bookingMode === 'scheduled' ? 'Scheduled' : 'Instant'} • {serviceCount}{' '}
                {serviceCount === 1 ? 'service' : 'services'}
              </Text>
            </View>
            <Text style={styles.summaryAmount}>
              Rs. {amount.toLocaleString('en-PK')}
            </Text>
          </View>

          {method === 'wallet' ? (
            <WalletCheckoutForm
              onProviderChange={setWalletProviderId}
              onValidChange={setIsFormValid}
              providerId={walletProviderId}
            />
          ) : null}

          {method === 'card' ? (
            <CardCheckoutForm
              onCardSummaryChange={setCardLastFour}
              onValidChange={setIsFormValid}
            />
          ) : null}

          {method === 'cash' ? (
            <CashCheckoutForm
              amount={amount}
              note={cashNote}
              onNoteChange={setCashNote}
              onValidChange={setIsFormValid}
            />
          ) : null}
        </ScrollView>

        <View
          style={[
            styles.footer,
            { paddingBottom: Math.max(insets.bottom, theme.spacing.md) },
          ]}
        >
          <Button
            disabled={!isFormValid}
            label={ctaLabel}
            onPress={handleConfirmPay}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: theme.colors.background,
    flex: 1,
  },
  keyboardWrap: {
    flex: 1,
  },
  content: {
    gap: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
  },
  summaryCard: {
    alignItems: 'center',
    backgroundColor: theme.colors.inputBackground,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: theme.spacing.lg,
  },
  summaryLeft: {
    flex: 1,
    gap: 2,
    paddingRight: theme.spacing.md,
  },
  summaryMethod: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.input.fontSize,
    fontWeight: '700',
  },
  summaryMeta: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
  },
  summaryAmount: {
    color: theme.colors.primaryDark,
    fontSize: theme.typography.screenTitle.fontSize,
    fontWeight: '700',
  },
  footer: {
    backgroundColor: theme.colors.white,
    borderTopColor: theme.colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
  },
  processingContainer: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.xl,
  },
  spinnerCard: {
    alignItems: 'center',
    backgroundColor: theme.colors.inputBackground,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    gap: theme.spacing.md,
    padding: theme.spacing.xxl,
    width: '100%',
  },
  processingTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.screenTitle.fontSize,
    fontWeight: '700',
    textAlign: 'center',
  },
  processingSubtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.body.fontSize,
    textAlign: 'center',
  },
});
