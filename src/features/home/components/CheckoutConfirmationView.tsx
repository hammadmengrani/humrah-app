import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { Button } from '@/components/ui/Button';
import { theme } from '@/constants/theme';

export interface CheckoutConfirmationViewProps {
  amount: number;
  bookingMode: 'instant' | 'scheduled';
  onGoHome: () => void;
  onViewBookings: () => void;
  paymentLabel: string;
  referenceCode: string;
  serviceCount: number;
  style?: StyleProp<ViewStyle>;
}

export const CheckoutConfirmationView = ({
  amount,
  bookingMode,
  onGoHome,
  onViewBookings,
  paymentLabel,
  referenceCode,
  serviceCount,
  style,
}: CheckoutConfirmationViewProps) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.badgeCircle}>
        <Ionicons color={theme.colors.primary} name="checkmark-circle" size={64} />
      </View>

      <Text style={styles.title}>Booking Preview Confirmed!</Text>
      <Text style={styles.subtitle}>
        No real payment was charged. Your booking is now visible in the Bookings tab where you can edit or cancel it anytime.
      </Text>

      <View style={styles.receiptCard}>
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>Reference ID</Text>
          <Text style={styles.receiptValue}>#{referenceCode}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>Payment method</Text>
          <Text style={styles.receiptValue}>{paymentLabel}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>Booking type</Text>
          <Text style={styles.receiptValue}>
            {bookingMode === 'scheduled' ? 'Scheduled' : 'Instant'} • {serviceCount}{' '}
            {serviceCount === 1 ? 'service' : 'services'}
          </Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>Total amount</Text>
          <Text style={styles.receiptAmount}>Rs. {amount.toLocaleString('en-PK')}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Button label="View My Bookings" onPress={onViewBookings} />
        <Button
          label="Back to Home"
          onPress={onGoHome}
          style={styles.secondaryButton}
          textStyle={styles.secondaryButtonText}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.xl,
  },
  badgeCircle: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.pill,
    height: 96,
    justifyContent: 'center',
    marginBottom: theme.spacing.lg,
    width: 96,
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.heroTitle.fontSize,
    fontWeight: '700',
    lineHeight: theme.typography.heroTitle.lineHeight,
    textAlign: 'center',
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.body.fontSize,
    lineHeight: theme.typography.body.lineHeight,
    marginTop: theme.spacing.sm,
    textAlign: 'center',
  },
  receiptCard: {
    backgroundColor: theme.colors.inputBackground,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    gap: theme.spacing.md,
    marginTop: theme.spacing.xl,
    padding: theme.spacing.lg,
  },
  receiptRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
  },
  receiptLabel: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.body.fontSize,
  },
  receiptValue: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
  },
  receiptAmount: {
    color: theme.colors.primaryDark,
    fontSize: theme.typography.input.fontSize,
    fontWeight: '700',
  },
  divider: {
    backgroundColor: theme.colors.border,
    height: StyleSheet.hairlineWidth,
  },
  actions: {
    gap: theme.spacing.md,
    marginTop: theme.spacing.xl,
  },
  secondaryButton: {
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.border,
    borderWidth: 1,
  },
  secondaryButtonText: {
    color: theme.colors.textPrimary,
  },
});
