import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import { theme } from '@/constants/theme';

import { RESCHEDULE_DAYS, RESCHEDULE_SLOTS } from '../data/paymentOptions';
import type { BookingRecord, BookingUpdateInput } from '../types';

export interface EditBookingModalProps {
  booking: BookingRecord;
  onClose: () => void;
  onSave: (bookingId: string, updates: BookingUpdateInput) => void;
}

export const EditBookingModal = ({
  booking,
  onClose,
  onSave,
}: EditBookingModalProps) => {
  const insets = useSafeAreaInsets();
  const [day, setDay] = useState(booking.day);
  const [slot, setSlot] = useState(booking.slot);
  const [address, setAddress] = useState(booking.address);
  const [notes, setNotes] = useState(booking.notes ?? '');

  const canSave = address.trim().length >= 5;

  const handleSave = () => {
    if (!canSave) {
      return;
    }
    onSave(booking.id, {
      address: address.trim(),
      day,
      notes: notes.trim() || undefined,
      slot,
    });
    onClose();
  };

  return (
    <Modal
      animationType="slide"
      onRequestClose={onClose}
      transparent
      visible={Boolean(booking)}
    >
      <View style={styles.backdrop}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardWrap}
        >
          <View
            style={[
              styles.sheet,
              { paddingBottom: Math.max(insets.bottom, theme.spacing.lg) },
            ]}
          >
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>
                Edit Booking #{booking.referenceCode}
              </Text>
              <Pressable
                accessibilityLabel="Close edit modal"
                accessibilityRole="button"
                onPress={onClose}
                style={({ pressed }) => [styles.closeBtn, pressed && styles.pressed]}
              >
                <Text style={styles.closeText}>Close</Text>
              </Pressable>
            </View>

            <ScrollView
              contentContainerStyle={styles.sheetContent}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.section}>
                <Text style={styles.sectionLabel}>Reschedule day</Text>
                <View style={styles.chipsRow}>
                  {RESCHEDULE_DAYS.map((dayOption) => {
                    const selected = day === dayOption;
                    return (
                      <Pressable
                        key={dayOption}
                        accessibilityRole="radio"
                        accessibilityState={{ selected }}
                        onPress={() => setDay(dayOption)}
                        style={[styles.chip, selected && styles.chipSelected]}
                      >
                        <Text
                          style={[
                            styles.chipText,
                            selected && styles.chipTextSelected,
                          ]}
                        >
                          {dayOption}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              <View style={styles.section}>
                <Text style={styles.sectionLabel}>Time slot</Text>
                <View style={styles.chipsRow}>
                  {RESCHEDULE_SLOTS.map((slotOption) => {
                    const selected = slot === slotOption;
                    return (
                      <Pressable
                        key={slotOption}
                        accessibilityRole="radio"
                        accessibilityState={{ selected }}
                        onPress={() => setSlot(slotOption)}
                        style={[styles.chip, selected && styles.chipSelected]}
                      >
                        <Text
                          style={[
                            styles.chipText,
                            selected && styles.chipTextSelected,
                          ]}
                        >
                          {slotOption}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              <TextField
                label="Service address"
                onChangeText={setAddress}
                placeholder="House, street, sector/phase, city"
                value={address}
              />

              <TextField
                label="Note for helper (optional)"
                multiline
                numberOfLines={3}
                onChangeText={setNotes}
                placeholder="Any entry instructions or special requests..."
                value={notes}
              />
            </ScrollView>

            <View style={styles.sheetFooter}>
              <Button
                disabled={!canSave}
                label="Save changes"
                onPress={handleSave}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    backgroundColor: theme.colors.skipPill,
    flex: 1,
    justifyContent: 'flex-end',
  },
  keyboardWrap: {
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: theme.colors.white,
    borderTopLeftRadius: theme.radius.xl,
    borderTopRightRadius: theme.radius.xl,
    maxHeight: '85%',
    paddingTop: theme.spacing.lg,
  },
  sheetHeader: {
    alignItems: 'center',
    borderBottomColor: theme.colors.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
  },
  sheetTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.screenTitle.fontSize,
    fontWeight: '700',
  },
  closeBtn: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
  },
  closeText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
  },
  sheetContent: {
    gap: theme.spacing.lg,
    padding: theme.spacing.lg,
  },
  section: {
    gap: theme.spacing.sm,
  },
  sectionLabel: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.body.fontSize,
    fontWeight: '700',
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  chip: {
    backgroundColor: theme.colors.inputBackground,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
  },
  chipSelected: {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.primary,
  },
  chipText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
  },
  chipTextSelected: {
    color: theme.colors.primaryDark,
    fontWeight: '700',
  },
  sheetFooter: {
    borderTopColor: theme.colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
  },
  pressed: {
    opacity: 0.75,
  },
});
