import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { PillSelector, type PillOption } from '@/components/ui/PillSelector';
import { theme } from '@/constants/theme';

import type { BookingRecord, BookingUpdateInput } from '../types';
import { BookingItemCard } from './BookingItemCard';
import { EditBookingModal } from './EditBookingModal';

type BookingFilter = 'all' | 'confirmed' | 'cancelled';

const FILTER_OPTIONS: PillOption<BookingFilter>[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'confirmed' },
  { label: 'Cancelled', value: 'cancelled' },
];

export interface BookingsScreenProps {
  bookings: BookingRecord[];
  onBookNow: () => void;
  onCancelBooking: (booking: BookingRecord) => void;
  onUpdateBooking: (bookingId: string, updates: BookingUpdateInput) => void;
  style?: StyleProp<ViewStyle>;
}

export const BookingsScreen = ({
  bookings,
  onBookNow,
  onCancelBooking,
  onUpdateBooking,
  style,
}: BookingsScreenProps) => {
  const [filter, setFilter] = useState<BookingFilter>('all');
  const [editingBooking, setEditingBooking] = useState<BookingRecord | null>(null);

  const filteredBookings = bookings.filter((item) => {
    if (filter === 'all') {
      return true;
    }
    return item.status === filter;
  });

  return (
    <SafeAreaView edges={['top']} style={[styles.root, style]}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.title}>Bookings</Text>
        <Text style={styles.subtitle}>
          View, reschedule, or cancel your service requests
        </Text>
        <PillSelector
          onSelect={setFilter}
          options={FILTER_OPTIONS}
          selectedValue={filter}
          style={styles.filterBar}
        />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {filteredBookings.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <Ionicons color={theme.colors.primary} name="calendar-outline" size={30} />
            </View>
            <Text style={styles.emptyTitle}>
              {bookings.length === 0
                ? 'No bookings yet'
                : 'No bookings in this filter'}
            </Text>
            <Text style={styles.emptySubtitle}>
              {bookings.length === 0
                ? 'Your confirmed home service bookings will appear here.'
                : 'Switch tabs above to view your other bookings.'}
            </Text>
            {bookings.length === 0 ? (
              <Button
                label="Explore Services"
                onPress={onBookNow}
                style={styles.emptyButton}
              />
            ) : null}
          </View>
        ) : (
          filteredBookings.map((booking) => (
            <BookingItemCard
              key={booking.id}
              booking={booking}
              onCancel={onCancelBooking}
              onEdit={setEditingBooking}
            />
          ))
        )}
      </ScrollView>

      {editingBooking ? (
        <EditBookingModal
          key={editingBooking.id}
          booking={editingBooking}
          onClose={() => setEditingBooking(null)}
          onSave={onUpdateBooking}
        />
      ) : null}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: theme.colors.background,
    flex: 1,
  },
  header: {
    borderBottomColor: theme.colors.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.heroTitle.fontSize,
    fontWeight: '700',
    lineHeight: theme.typography.heroTitle.lineHeight,
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    marginTop: 2,
  },
  filterBar: {
    marginTop: theme.spacing.md,
  },
  content: {
    flexGrow: 1,
    gap: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  emptyCard: {
    alignItems: 'center',
    backgroundColor: theme.colors.inputBackground,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    gap: theme.spacing.sm,
    marginTop: theme.spacing.xl,
    padding: theme.spacing.xxl,
  },
  emptyIcon: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.pill,
    height: 60,
    justifyContent: 'center',
    marginBottom: theme.spacing.xs,
    width: 60,
  },
  emptyTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.screenTitle.fontSize,
    fontWeight: '700',
    textAlign: 'center',
  },
  emptySubtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.body.fontSize,
    lineHeight: theme.typography.body.lineHeight,
    textAlign: 'center',
  },
  emptyButton: {
    marginTop: theme.spacing.md,
  },
});
