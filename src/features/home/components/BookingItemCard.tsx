import { Ionicons } from '@expo/vector-icons';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { theme } from '@/constants/theme';

import type { BookingRecord } from '../types';

export interface BookingItemCardProps {
  booking: BookingRecord;
  onCancel: (booking: BookingRecord) => void;
  onEdit: (booking: BookingRecord) => void;
  style?: StyleProp<ViewStyle>;
}

export const BookingItemCard = ({
  booking,
  onCancel,
  onEdit,
  style,
}: BookingItemCardProps) => {
  const isCancelled = booking.status === 'cancelled';

  return (
    <View style={[styles.card, isCancelled && styles.cancelledCard, style]}>
      <View style={styles.headerRow}>
        <View style={styles.refWrap}>
          <Text style={styles.refCode}>#{booking.referenceCode}</Text>
          <Text style={styles.modeTag}>
            {booking.bookingMode === 'scheduled' ? 'Scheduled' : 'Instant'}
          </Text>
        </View>
        <View
          style={[
            styles.statusBadge,
            isCancelled ? styles.statusCancelled : styles.statusConfirmed,
          ]}
        >
          <Text
            style={[
              styles.statusText,
              isCancelled ? styles.statusTextCancelled : styles.statusTextConfirmed,
            ]}
          >
            {isCancelled ? 'Cancelled' : 'Confirmed'}
          </Text>
        </View>
      </View>

      <Text style={styles.servicesTitle}>
        {booking.serviceTitles.join(', ')}
      </Text>

      <View style={styles.metaList}>
        <View style={styles.metaRow}>
          <Ionicons color={theme.colors.textSecondary} name="calendar-outline" size={16} />
          <Text style={styles.metaText}>
            {booking.day} • {booking.slot}
          </Text>
        </View>
        <View style={styles.metaRow}>
          <Ionicons color={theme.colors.textSecondary} name="location-outline" size={16} />
          <Text numberOfLines={2} style={styles.metaText}>
            {booking.address}
          </Text>
        </View>
        <View style={styles.metaRow}>
          <Ionicons color={theme.colors.textSecondary} name="wallet-outline" size={16} />
          <Text style={styles.metaText}>
            {booking.paymentLabel} • Rs. {booking.totalAmount.toLocaleString('en-PK')}
          </Text>
        </View>
        {booking.notes ? (
          <View style={styles.metaRow}>
            <Ionicons color={theme.colors.textSecondary} name="chatbubble-outline" size={15} />
            <Text style={styles.metaText}>{booking.notes}</Text>
          </View>
        ) : null}
      </View>

      {!isCancelled ? (
        <View style={styles.actionsRow}>
          <Pressable
            accessibilityLabel={`Edit booking ${booking.referenceCode}`}
            accessibilityRole="button"
            onPress={() => onEdit(booking)}
            style={({ pressed }) => [
              styles.actionButton,
              styles.editButton,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons color={theme.colors.primaryDark} name="create-outline" size={16} />
            <Text style={styles.editText}>Edit</Text>
          </Pressable>
          <Pressable
            accessibilityLabel={`Cancel booking ${booking.referenceCode}`}
            accessibilityRole="button"
            onPress={() => onCancel(booking)}
            style={({ pressed }) => [
              styles.actionButton,
              styles.cancelButton,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons color={theme.colors.danger} name="close-circle-outline" size={16} />
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    gap: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  cancelledCard: {
    backgroundColor: theme.colors.inputBackground,
    opacity: 0.85,
  },
  headerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  refWrap: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  refCode: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.body.fontSize,
    fontWeight: '700',
  },
  modeTag: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
  },
  statusBadge: {
    borderRadius: theme.radius.pill,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
  },
  statusConfirmed: {
    backgroundColor: theme.colors.primarySoft,
  },
  statusCancelled: {
    backgroundColor: theme.colors.dangerSoft,
  },
  statusText: {
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '700',
  },
  statusTextConfirmed: {
    color: theme.colors.primaryDark,
  },
  statusTextCancelled: {
    color: theme.colors.danger,
  },
  servicesTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.input.fontSize,
    fontWeight: '700',
    lineHeight: theme.typography.input.lineHeight,
  },
  metaList: {
    gap: theme.spacing.xs,
  },
  metaRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  metaText: {
    color: theme.colors.textSecondary,
    flex: 1,
    fontSize: theme.typography.body.fontSize,
    lineHeight: theme.typography.body.lineHeight,
  },
  actionsRow: {
    borderTopColor: theme.colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: theme.spacing.md,
    paddingTop: theme.spacing.md,
  },
  actionButton: {
    alignItems: 'center',
    borderRadius: theme.radius.md,
    borderWidth: 1,
    flex: 1,
    flexDirection: 'row',
    gap: theme.spacing.xs,
    justifyContent: 'center',
    paddingVertical: theme.spacing.sm,
  },
  editButton: {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.primary,
  },
  cancelButton: {
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.dangerSoft,
  },
  editText: {
    color: theme.colors.primaryDark,
    fontSize: theme.typography.body.fontSize,
    fontWeight: '700',
  },
  cancelText: {
    color: theme.colors.danger,
    fontSize: theme.typography.body.fontSize,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.8,
  },
});
