import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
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
import { TextField } from '@/components/ui/TextField';
import { theme } from '@/constants/theme';

import {
  INSTANT_ARRIVAL_ESTIMATE,
  staticCustomerDetails,
  type BookingMode,
  type BookingSchedule,
  type TimeOfDay,
} from '../data/instantBooking';
import { homeServices } from '../data/mockServices';

const durationOptions = [30, 60, 90, 120] as const;
const today = new Date();
const dayOptions = [0, 1, 2, 3].map((offset) => {
  const date = new Date(today);
  date.setDate(today.getDate() + offset);

  if (offset === 0) {
    return 'Today';
  }
  if (offset === 1) {
    return 'Tomorrow';
  }

  return date.toLocaleDateString('en-US', { weekday: 'long' });
});
const timePeriods: TimeOfDay[] = ['Morning', 'Afternoon', 'Evening'];
const timeSlots: Record<TimeOfDay, string[]> = {
  Morning: ['9:00 am', '9:30 am', '10:00 am', '10:30 am', '11:00 am', '11:30 am'],
  Afternoon: ['12:30 pm', '1:00 pm', '1:30 pm', '2:00 pm', '2:30 pm', '3:00 pm'],
  Evening: ['4:00 pm', '4:30 pm', '5:00 pm', '5:30 pm', '6:00 pm', '6:30 pm'],
};

export interface InstantServiceScreenProps {
  bookingMode: BookingMode;
  initialServiceId?: string;
  onBack: () => void;
  onContinue: (
    serviceIds: string[],
    durationMinutes: number,
    schedule: BookingSchedule,
  ) => void;
  style?: StyleProp<ViewStyle>;
}

export const InstantServiceScreen = ({
  bookingMode,
  initialServiceId,
  onBack,
  onContinue,
  style,
}: InstantServiceScreenProps) => {
  const insets = useSafeAreaInsets();
  const [selectedDay, setSelectedDay] = useState<string>(dayOptions[0]);
  const [selectedPeriod, setSelectedPeriod] = useState<TimeOfDay>('Afternoon');
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [durationMinutes, setDurationMinutes] = useState<number>(60);
  const [selectedServiceIds, setSelectedServiceIds] = useState<Set<string>>(
    () =>
      new Set([
        homeServices.find((service) => service.id === initialServiceId)?.id ??
          homeServices[0].id,
      ]),
  );
  const [serviceAddress, setServiceAddress] = useState(staticCustomerDetails.address);
  const [addressDraft, setAddressDraft] = useState(staticCustomerDetails.address);
  const [isAddressEditorVisible, setIsAddressEditorVisible] = useState(false);
  const selectedServices = homeServices.filter((service) =>
    selectedServiceIds.has(service.id),
  );
  const hourlyRate = selectedServices.reduce(
    (total, service) => total + service.price,
    0,
  );
  const totalPrice = Math.round((hourlyRate * durationMinutes) / 60);
  const selectedServiceLabel =
    selectedServices.length === 1
      ? selectedServices[0].title
      : `${selectedServices.length} services selected`;
  const isScheduled = bookingMode === 'scheduled';
  const canContinue =
    selectedServices.length > 0 && (!isScheduled || selectedSlot !== null);

  const toggleService = (serviceId: string) => {
    setSelectedServiceIds((current) => {
      const next = new Set(current);

      if (next.has(serviceId)) {
        next.delete(serviceId);
      } else {
        next.add(serviceId);
      }

      return next;
    });
  };

  const handleContinue = () => {
    if (!canContinue) {
      return;
    }

    onContinue(Array.from(selectedServiceIds), durationMinutes, {
      address: serviceAddress,
      day: isScheduled ? selectedDay : 'Today',
      mode: bookingMode,
      slot: isScheduled ? selectedSlot ?? '' : 'As soon as possible',
    });
  };

  return (
    <SafeAreaView edges={[]} style={[styles.root, style]}>
      <StatusBar style="dark" />
      <ScreenHeader
        onBack={onBack}
        title={isScheduled ? 'Schedule for later' : 'Get Instant Service'}
      />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
      >
        {!isScheduled ? (
          <View style={styles.section}>
            <View style={styles.sectionHeading}>
              <View>
                <Text style={styles.sectionTitle}>Choose a service</Text>
                <Text style={styles.sectionSubtitle}>Select the help you need</Text>
              </View>
              <Text style={styles.serviceCount}>
                {selectedServices.length} selected
              </Text>
            </View>
            <View style={styles.serviceGrid}>
              {homeServices.map((service) => {
                const isSelected = selectedServiceIds.has(service.id);

                return (
                  <Pressable
                    key={service.id}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: isSelected }}
                    onPress={() => toggleService(service.id)}
                    style={({ pressed }) => [
                      styles.serviceCard,
                      isSelected && styles.selectedServiceCard,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Image resizeMode="cover" source={service.image} style={styles.serviceImage} />
                    <View style={styles.serviceCopy}>
                      <Text numberOfLines={2} style={styles.serviceTitle}>{service.title}</Text>
                      <Text style={styles.serviceRating}>★ {service.rating}</Text>
                      <Text style={styles.serviceRate}>Rs. {service.price}/hr</Text>
                    </View>
                    <View style={[styles.serviceRadio, isSelected && styles.selectedServiceRadio]}>
                      {isSelected ? <View style={styles.serviceRadioDot} /> : null}
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ) : null}

        {isScheduled ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Choose a day</Text>
            <ScrollView
              contentContainerStyle={styles.dayRow}
              horizontal
              showsHorizontalScrollIndicator={false}
            >
              {dayOptions.map((day) => {
                const isSelected = selectedDay === day;

                return (
                  <Pressable
                    key={day}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: isSelected }}
                    onPress={() => {
                      setSelectedDay(day);
                      setSelectedSlot(null);
                    }}
                    style={({ pressed }) => [
                      styles.dayOption,
                      isSelected && styles.selectedDay,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text style={[styles.dayLabel, isSelected && styles.selectedChoiceLabel]}>
                      {day}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        ) : null}

        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionTitle}>Service duration</Text>
              <Text style={styles.sectionSubtitle}>{selectedServiceLabel}</Text>
            </View>
            <Text style={styles.serviceCount}>
              Rs. {hourlyRate.toLocaleString('en-PK')}/hr
            </Text>
          </View>
          <View style={styles.durationCard}>
            <View style={styles.durationRow}>
              {durationOptions.map((minutes) => {
                const isSelected = durationMinutes === minutes;
                const servicePrice = Math.round((hourlyRate * minutes) / 60);
                const durationLabel = minutes < 60 ? '0.5 hr' : `${minutes / 60} hr`;

                return (
                  <Pressable
                    key={minutes}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: isSelected }}
                    onPress={() => setDurationMinutes(minutes)}
                    style={({ pressed }) => [
                      styles.durationOption,
                      isSelected && styles.selectedDuration,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text style={[styles.durationLabel, isSelected && styles.selectedChoiceLabel]}>
                      {durationLabel}
                    </Text>
                    <Text style={[styles.durationPrice, isSelected && styles.selectedChoiceLabel]}>
                      Rs. {servicePrice}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>

        {isScheduled ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Service start time</Text>
            <View style={styles.periodControl}>
              {timePeriods.map((period) => {
                const isSelected = selectedPeriod === period;

                return (
                  <Pressable
                    key={period}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: isSelected }}
                    onPress={() => {
                      setSelectedPeriod(period);
                      setSelectedSlot(null);
                    }}
                    style={[styles.periodOption, isSelected && styles.selectedPeriod]}
                  >
                    <Ionicons
                      color={isSelected ? theme.colors.white : theme.colors.textSecondary}
                      name={period === 'Morning' ? 'sunny-outline' : period === 'Afternoon' ? 'sunny' : 'moon-outline'}
                      size={14}
                    />
                    <Text style={[styles.periodLabel, isSelected && styles.selectedPeriodLabel]}>
                      {period}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.slotsHeading}>
              <Text style={styles.cardLabel}>Standard slots</Text>
              <Text style={styles.slotHint}>Select one</Text>
            </View>
            <View style={styles.slotGrid}>
              {timeSlots[selectedPeriod].map((slot) => {
                const isSelected = selectedSlot === slot;

                return (
                  <Pressable
                    key={slot}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: isSelected }}
                    onPress={() => setSelectedSlot(slot)}
                    style={({ pressed }) => [
                      styles.slotOption,
                      isSelected && styles.selectedSlot,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text style={[styles.slotLabel, isSelected && styles.selectedChoiceLabel]}>
                      {slot}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <View style={styles.arrivalNote}>
              <Ionicons color={theme.colors.primaryDark} name="information-circle-outline" size={17} />
              <Text style={styles.arrivalText}>
                Professionals usually arrive within 30 minutes of the selected slot.
              </Text>
            </View>
          </View>
        ) : (
          <View style={styles.instantNote}>
            <View style={styles.instantIcon}>
              <Ionicons color={theme.colors.primary} name="flash" size={19} />
            </View>
            <View style={styles.instantCopy}>
              <Text style={styles.instantTitle}>As soon as possible</Text>
              <Text style={styles.instantSubtitle}>{INSTANT_ARRIVAL_ESTIMATE}</Text>
            </View>
            <Ionicons color={theme.colors.primary} name="checkmark-circle" size={21} />
          </View>
        )}

        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionTitle}>Service address</Text>
              <Text style={styles.sectionSubtitle}>Where should your professional go?</Text>
            </View>
            <Pressable
              accessibilityLabel="Change service address"
              accessibilityRole="button"
              onPress={() => {
                setAddressDraft(serviceAddress);
                setIsAddressEditorVisible(true);
              }}
              style={styles.changeAddressButton}
            >
              <Text style={styles.changeAddressText}>Change</Text>
            </Pressable>
          </View>
          <View style={styles.addressCard}>
            <View style={styles.addressIcon}>
              <Ionicons color={theme.colors.primary} name="location" size={18} />
            </View>
            <View style={styles.addressCopy}>
              <Text style={styles.addressLabel}>Home</Text>
              <Text style={styles.addressValue}>{serviceAddress}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, theme.spacing.md) }]}>
        <View style={styles.footerTotal}>
          <Text style={styles.footerLabel}>Estimated total</Text>
          <Text style={styles.footerPrice}>Rs. {totalPrice.toLocaleString('en-PK')}</Text>
        </View>
        <Button
          disabled={!canContinue}
          label="Add to cart"
          onPress={handleContinue}
          style={styles.continueButton}
        />
      </View>

      <Modal
        animationType="slide"
        onRequestClose={() => setIsAddressEditorVisible(false)}
        statusBarTranslucent
        transparent
        visible={isAddressEditorVisible}
      >
        <View style={styles.modalOverlay}>
          <Pressable
            accessibilityLabel="Close address editor"
            accessibilityRole="button"
            onPress={() => setIsAddressEditorVisible(false)}
            style={StyleSheet.absoluteFill}
          />
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.modalKeyboard}
          >
            <View style={styles.modalSheet}>
              <View style={styles.modalHeading}>
                <Text style={styles.modalTitle}>Service address</Text>
                <Pressable
                  accessibilityLabel="Close address editor"
                  accessibilityRole="button"
                  onPress={() => setIsAddressEditorVisible(false)}
                  style={styles.modalClose}
                >
                  <Ionicons color={theme.colors.textSecondary} name="close" size={20} />
                </Pressable>
              </View>
              <TextField
                autoCapitalize="words"
                label="Complete address"
                onChangeText={setAddressDraft}
                placeholder="House, street, area, city"
                value={addressDraft}
              />
              <View style={styles.modalActions}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setIsAddressEditorVisible(false)}
                  style={styles.cancelAddressButton}
                >
                  <Text style={styles.cancelAddressText}>Cancel</Text>
                </Pressable>
                <Button
                  disabled={!addressDraft.trim()}
                  label="Use this address"
                  onPress={() => {
                    setServiceAddress(addressDraft.trim());
                    setIsAddressEditorVisible(false);
                  }}
                  style={styles.saveAddressButton}
                />
              </View>
              <Text style={styles.addressPreviewNote}>Preview only. This address is not saved to your profile.</Text>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: theme.colors.background,
    flex: 1,
  },
  scrollContent: {
    gap: theme.spacing.lg,
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
  },
  section: {
    gap: theme.spacing.sm,
  },
  sectionHeading: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.body.fontSize,
    fontWeight: '700',
  },
  sectionSubtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    lineHeight: theme.typography.caption.lineHeight,
    marginTop: 2,
  },
  serviceCount: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
  },
  serviceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  serviceCard: {
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    flexBasis: '48%',
    flexDirection: 'row',
    flexGrow: 1,
    gap: theme.spacing.sm,
    minHeight: 82,
    padding: theme.spacing.sm,
  },
  selectedServiceCard: {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.primary,
  },
  serviceImage: {
    borderRadius: theme.radius.sm,
    height: 54,
    width: 54,
  },
  serviceCopy: {
    flex: 1,
    minWidth: 0,
  },
  serviceTitle: {
    color: theme.colors.textPrimary,
    fontSize: 11,
    fontWeight: '700',
    lineHeight: 14,
  },
  serviceRating: {
    color: theme.colors.textSecondary,
    fontSize: 9,
    marginTop: 2,
  },
  serviceRate: {
    color: theme.colors.primaryDark,
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2,
  },
  serviceRadio: {
    alignItems: 'center',
    borderColor: theme.colors.border,
    borderRadius: theme.radius.pill,
    borderWidth: 1.5,
    height: 16,
    justifyContent: 'center',
    width: 16,
  },
  selectedServiceRadio: {
    borderColor: theme.colors.primary,
  },
  serviceRadioDot: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.pill,
    height: 8,
    width: 8,
  },
  pressed: {
    opacity: 0.78,
  },
  dayRow: {
    gap: theme.spacing.sm,
  },
  dayOption: {
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 40,
    minWidth: 76,
    paddingHorizontal: theme.spacing.md,
  },
  selectedDay: {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.primary,
  },
  dayLabel: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
  },
  selectedChoiceLabel: {
    color: theme.colors.primaryDark,
  },
  durationCard: {
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    gap: theme.spacing.md,
    padding: theme.spacing.md,
  },
  durationRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  durationOption: {
    alignItems: 'center',
    backgroundColor: theme.colors.inputBackground,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    flex: 1,
    gap: theme.spacing.xs,
    justifyContent: 'center',
    minHeight: 60,
    paddingHorizontal: theme.spacing.xs,
  },
  selectedDuration: {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.primary,
  },
  durationLabel: {
    color: theme.colors.textPrimary,
    fontSize: 11,
    fontWeight: '700',
  },
  durationPrice: {
    color: theme.colors.textSecondary,
    fontSize: 10,
  },
  periodControl: {
    alignItems: 'center',
    backgroundColor: theme.colors.inputBackground,
    borderRadius: theme.radius.pill,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: theme.spacing.xs,
  },
  periodOption: {
    alignItems: 'center',
    borderRadius: theme.radius.pill,
    flex: 1,
    flexDirection: 'row',
    gap: theme.spacing.xs,
    justifyContent: 'center',
    minHeight: 36,
    paddingHorizontal: theme.spacing.xs,
  },
  selectedPeriod: {
    backgroundColor: theme.colors.primary,
  },
  periodLabel: {
    color: theme.colors.textSecondary,
    fontSize: 10,
    fontWeight: '600',
  },
  selectedPeriodLabel: {
    color: theme.colors.white,
  },
  slotsHeading: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.spacing.sm,
  },
  cardLabel: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '700',
  },
  slotHint: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
  },
  slotGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  slotOption: {
    alignItems: 'center',
    backgroundColor: theme.colors.inputBackground,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 38,
    width: '31%',
  },
  selectedSlot: {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.primary,
  },
  slotLabel: {
    color: theme.colors.textSecondary,
    fontSize: 10,
    fontWeight: '600',
  },
  arrivalNote: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.md,
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.sm,
    padding: theme.spacing.sm,
  },
  arrivalText: {
    color: theme.colors.primaryDark,
    flex: 1,
    fontSize: theme.typography.caption.fontSize,
    lineHeight: theme.typography.caption.lineHeight,
  },
  instantNote: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.md,
    flexDirection: 'row',
    gap: theme.spacing.sm,
    padding: theme.spacing.md,
  },
  instantIcon: {
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderRadius: theme.radius.sm,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  instantCopy: {
    flex: 1,
  },
  instantTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '700',
  },
  instantSubtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    marginTop: 2,
  },
  changeAddressButton: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
  },
  changeAddressText: {
    color: theme.colors.primaryDark,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '700',
  },
  addressCard: {
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: theme.spacing.sm,
    padding: theme.spacing.md,
  },
  addressIcon: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.sm,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  addressCopy: {
    flex: 1,
  },
  addressLabel: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '700',
  },
  addressValue: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    lineHeight: theme.typography.caption.lineHeight,
    marginTop: 2,
  },
  footer: {
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderTopColor: theme.colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
  },
  footerTotal: {
    minWidth: 88,
  },
  footerLabel: {
    color: theme.colors.textSecondary,
    fontSize: 10,
  },
  footerPrice: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.input.fontSize,
    fontWeight: '800',
    marginTop: 2,
  },
  continueButton: {
    flex: 1,
  },
  modalOverlay: {
    backgroundColor: 'rgba(17,24,39,0.44)',
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalKeyboard: {
    width: '100%',
  },
  modalSheet: {
    backgroundColor: theme.colors.white,
    borderTopLeftRadius: theme.radius.xl,
    borderTopRightRadius: theme.radius.xl,
    gap: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  modalHeading: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.screenTitle.fontSize,
    fontWeight: '700',
  },
  modalClose: {
    alignItems: 'center',
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  modalActions: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  cancelAddressButton: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    minWidth: 70,
  },
  cancelAddressText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '700',
  },
  saveAddressButton: {
    flex: 1,
  },
  addressPreviewNote: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
  },
});