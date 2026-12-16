import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  Alert,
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
import { theme } from '@/constants/theme';

import {
  INSTANT_ARRIVAL_ESTIMATE,
  staticCustomerDetails,
  type BookingMode,
  type CartMode,
} from '../data/instantBooking';
import { getServiceDetailById, homeServices } from '../data/mockServices';
import type { ServiceDetailItem } from '../types';

export interface BookingDetailsScreenProps {
  address: string;
  bookingMode: BookingMode;
  day: string;
  durationMinutes: number;
  onBack: () => void;
  onProceedToPayment: (totalAmount: number) => void;
  serviceIds: string[];
  slot: string;
  style?: StyleProp<ViewStyle>;
}

interface DetailRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
}

const DetailRow = ({ icon, label, value }: DetailRowProps) => (
  <View style={styles.detailRow}>
    <View style={styles.detailIcon}>
      <Ionicons color={theme.colors.textSecondary} name={icon} size={17} />
    </View>
    <View style={styles.detailCopy}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  </View>
);

const formatDuration = (durationMinutes: number) => {
  if (durationMinutes < 60) {
    return `${durationMinutes} minutes`;
  }

  const hours = durationMinutes / 60;
  return `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
};

export const BookingDetailsScreen = ({
  address,
  bookingMode,
  day,
  durationMinutes,
  onBack,
  onProceedToPayment,
  serviceIds,
  slot,
  style,
}: BookingDetailsScreenProps) => {
  const insets = useSafeAreaInsets();
  const [selectedMode, setSelectedMode] = useState<CartMode>(bookingMode);
  const [selectedDuration, setSelectedDuration] = useState(durationMinutes);
  const [selectedDays, setSelectedDays] = useState<string[]>(['Mon']);
  const catalogueServices = serviceIds.flatMap((serviceId) => {
    const item = getServiceDetailById(serviceId);

    return item ? [item] : [];
  });
  const services: ServiceDetailItem[] =
    catalogueServices.length > 0 ? catalogueServices : [homeServices[0]];
  const hasHourlyServices = services.some((service) => !service.duration);
  const hourlyRate = services.reduce(
    (total, service) => (service.duration ? total : total + service.price),
    0,
  );
  const fixedTotal = services.reduce(
    (total, service) => (service.duration ? total + service.price : total),
    0,
  );
  const totalPrice = Math.round((hourlyRate * selectedDuration) / 60 + fixedTotal);
  const serviceCountLabel = `${services.length} service${services.length > 1 ? 's' : ''}`;
  const canPay = catalogueServices.length > 0 && totalPrice > 0;

  const toggleRecurringDay = (weekday: string) => {
    setSelectedDays((current) =>
      current.includes(weekday)
        ? current.filter((dayName) => dayName !== weekday)
        : [...current, weekday],
    );
  };

  return (
    <SafeAreaView edges={[]} style={[styles.root, style]}>
      <StatusBar style="dark" />
      <ScreenHeader onBack={onBack} title="My Cart" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.modeTabs}>
          {(['instant', 'scheduled', 'recurring'] as const).map((mode) => {
            const isSelected = selectedMode === mode;
            const label = mode.charAt(0).toUpperCase() + mode.slice(1);

            return (
              <Pressable
                key={mode}
                accessibilityRole="tab"
                accessibilityState={{ selected: isSelected }}
                onPress={() => setSelectedMode(mode)}
                style={[styles.modeTab, isSelected && styles.selectedModeTab]}
              >
                <Text style={[styles.modeTabLabel, isSelected && styles.selectedModeLabel]}>
                  {label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {selectedMode === 'instant' ? (
          <View style={styles.modeNotice}>
            <Ionicons color={theme.colors.primary} name="flash" size={18} />
            <View style={styles.modeCopy}>
              <Text style={styles.modeTitle}>Instant service</Text>
              <Text style={styles.modeSubtitle}>{INSTANT_ARRIVAL_ESTIMATE}</Text>
            </View>
          </View>
        ) : selectedMode === 'scheduled' ? (
          <View style={styles.modeNotice}>
            <Ionicons color={theme.colors.primary} name="calendar-outline" size={18} />
            <View style={styles.modeCopy}>
              <Text style={styles.modeTitle}>{day} · {slot}</Text>
              <Text style={styles.modeSubtitle}>Your selected service slot</Text>
            </View>
          </View>
        ) : (
          <View style={styles.recurringCard}>
            <View style={styles.recurringHeading}>
              <View style={styles.modeCopy}>
                <Text style={styles.modeTitle}>Set up recurring service</Text>
                <Text style={styles.modeSubtitle}>Choose days for a regular visit</Text>
              </View>
              <Ionicons color={theme.colors.primary} name="repeat-outline" size={20} />
            </View>
            <View style={styles.weekdayRow}>
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((weekday) => {
                const isSelected = selectedDays.includes(weekday);

                return (
                  <Pressable
                    key={weekday}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: isSelected }}
                    onPress={() => toggleRecurringDay(weekday)}
                    style={[styles.weekday, isSelected && styles.selectedWeekday]}
                  >
                    <Text style={[styles.weekdayLabel, isSelected && styles.selectedModeLabel]}>
                      {weekday}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <Text style={styles.modeSubtitle}>Preferred time: 12:30 PM</Text>
          </View>
        )}

        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>Review booking</Text>
            <Text style={styles.itemCount}>{serviceCountLabel}</Text>
          </View>
          <View style={styles.card}>
            {services.map((service, index) => {
              const linePrice = service.duration
                ? service.price
                : Math.round((service.price * selectedDuration) / 60);

              return (
                <View key={service.id}>
                  {index > 0 ? <View style={styles.divider} /> : null}
                  <View style={styles.serviceRow}>
                    <View style={styles.serviceIcon}>
                      <Ionicons color={theme.colors.primary} name="sparkles-outline" size={20} />
                    </View>
                    <View style={styles.serviceCopy}>
                      <Text style={styles.serviceTitle}>{service.title}</Text>
                      <Text style={styles.serviceSubtitle}>
                        {service.duration
                          ? `Fixed pack · ${service.duration}`
                          : `Rs. ${service.price}/hr`}
                      </Text>
                    </View>
                    <Text style={styles.servicePrice}>
                      Rs. {linePrice.toLocaleString('en-PK')}
                    </Text>
                  </View>
                </View>
              );
            })}
            {hasHourlyServices ? (
              <>
                <View style={styles.divider} />
                <View style={styles.durationControl}>
                  <View style={styles.serviceCopy}>
                    <Text style={styles.durationLabel}>Duration</Text>
                    <Text style={styles.serviceSubtitle}>Applies to hourly services</Text>
                  </View>
                  <View style={styles.durationStepper}>
                    <Pressable
                      accessibilityLabel="Reduce service duration by 30 minutes"
                      accessibilityRole="button"
                      disabled={selectedDuration <= 30}
                      onPress={() => setSelectedDuration((current) => Math.max(30, current - 30))}
                      style={styles.stepButton}
                    >
                      <Ionicons color={theme.colors.primaryDark} name="remove" size={15} />
                    </Pressable>
                    <Text style={styles.stepValue}>{formatDuration(selectedDuration)}</Text>
                    <Pressable
                      accessibilityLabel="Increase service duration by 30 minutes"
                      accessibilityRole="button"
                      disabled={selectedDuration >= 240}
                      onPress={() => setSelectedDuration((current) => Math.min(240, current + 30))}
                      style={styles.stepButton}
                    >
                      <Ionicons color={theme.colors.primaryDark} name="add" size={15} />
                    </Pressable>
                  </View>
                </View>
              </>
            ) : null}
            <View style={styles.divider} />
            <Pressable onPress={onBack} style={styles.addMore}>
              <Text style={styles.addMoreText}>Missed something? Add more services</Text>
              <Ionicons color={theme.colors.primary} name="chevron-forward" size={14} />
            </Pressable>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() =>
            Alert.alert('Coupons', 'Coupons are not available in this preview yet.')
          }
          style={styles.couponRow}
        >
          <View style={styles.couponIcon}>
            <Ionicons color={theme.colors.primary} name="pricetag-outline" size={17} />
          </View>
          <Text style={styles.couponText}>View all coupons</Text>
          <Ionicons color={theme.colors.textSecondary} name="chevron-forward" size={17} />
        </Pressable>

        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>Booking details</Text>
            <Text style={styles.staticLabel}>STATIC PREVIEW</Text>
          </View>
            <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Contact person</Text>
            <Text style={styles.priceValue}>{staticCustomerDetails.name}</Text>
          </View>
          <View style={styles.card}>
            <DetailRow icon="call-outline" label="Phone number" value={staticCustomerDetails.phone} />
            <View style={styles.rowDivider} />
            <DetailRow icon="mail-outline" label="Email" value={staticCustomerDetails.email} />
            <View style={styles.rowDivider} />
            <DetailRow
              icon="location-outline"
              label="Service address"
              value={address || staticCustomerDetails.address}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Price details</Text>
          <View style={styles.card}>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Item total</Text>
              <Text style={styles.priceValue}>Rs. {totalPrice.toLocaleString('en-PK')}</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Taxes & service fee</Text>
              <Text style={styles.priceValue}>At checkout</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.priceRow}>
              <Text style={styles.grandTotalLabel}>Estimated total</Text>
              <Text style={styles.grandTotalValue}>Rs. {totalPrice.toLocaleString('en-PK')}</Text>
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
          disabled={!canPay}
          label={`Pay now | Rs. ${totalPrice.toLocaleString('en-PK')}`}
          onPress={() => onProceedToPayment(totalPrice)}
          style={styles.confirmButton}
        />
      </View>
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
    paddingBottom: theme.spacing.xl,
    paddingHorizontal: theme.spacing.lg,
  },
  modeTabs: {
    backgroundColor: theme.colors.inputBackground,
    borderRadius: theme.radius.pill,
    flexDirection: 'row',
    padding: theme.spacing.xs,
  },
  modeTab: {
    alignItems: 'center',
    borderRadius: theme.radius.pill,
    flex: 1,
    justifyContent: 'center',
    minHeight: 38,
    paddingHorizontal: theme.spacing.xs,
  },
  selectedModeTab: {
    backgroundColor: theme.colors.primary,
  },
  modeTabLabel: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
  },
  selectedModeLabel: {
    color: theme.colors.white,
  },
  modeNotice: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.md,
    flexDirection: 'row',
    gap: theme.spacing.sm,
    padding: theme.spacing.md,
  },
  bookingMode: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.md,
    flexDirection: 'row',
    gap: theme.spacing.sm,
    padding: theme.spacing.md,
  },
  modeIcon: {
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderRadius: theme.radius.sm,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  modeCopy: {
    flex: 1,
  },
  modeTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.pill.fontSize,
    fontWeight: '700',
  },
  modeSubtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    marginTop: 2,
  },
  modeBadge: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.radius.pill,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
  },
  modeBadgeText: {
    color: theme.colors.primaryDark,
    fontSize: 10,
    fontWeight: '800',
  },
  recurringCard: {
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    gap: theme.spacing.md,
    padding: theme.spacing.md,
  },
  recurringHeading: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  weekdayRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.xs,
  },
  weekday: {
    alignItems: 'center',
    backgroundColor: theme.colors.inputBackground,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 34,
    minWidth: 38,
    paddingHorizontal: theme.spacing.xs,
  },
  selectedWeekday: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  weekdayLabel: {
    color: theme.colors.textSecondary,
    fontSize: 10,
    fontWeight: '600',
  },
  section: {
    gap: theme.spacing.sm,
  },
  sectionHeading: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  itemCount: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
  },
  sectionTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.screenTitle.fontSize,
    fontWeight: '700',
    lineHeight: theme.typography.screenTitle.lineHeight,
  },
  staticLabel: {
    color: theme.colors.textSecondary,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  card: {
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: theme.spacing.md,
  },
  serviceRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.md,
  },
  serviceIcon: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.sm,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  serviceCopy: {
    flex: 1,
  },
  serviceTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.pill.fontSize,
    fontWeight: '700',
  },
  serviceSubtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    marginTop: 3,
  },
  durationControl: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.md,
  },
  durationLabel: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.pill.fontSize,
    fontWeight: '700',
  },
  durationStepper: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.pill,
    flexDirection: 'row',
    gap: theme.spacing.xs,
    paddingHorizontal: theme.spacing.xs,
    paddingVertical: 3,
  },
  stepButton: {
    alignItems: 'center',
    height: 28,
    justifyContent: 'center',
    width: 26,
  },
  stepValue: {
    color: theme.colors.primaryDark,
    fontSize: 10,
    fontWeight: '700',
    minWidth: 42,
    textAlign: 'center',
  },
  servicePrice: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.pill.fontSize,
    fontWeight: '800',
  },
  divider: {
    backgroundColor: theme.colors.border,
    height: StyleSheet.hairlineWidth,
    marginVertical: theme.spacing.xs,
  },
  addMore: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    minHeight: 42,
  },
  addMoreText: {
    color: theme.colors.primaryDark,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
  },
  couponRow: {
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: theme.spacing.sm,
    minHeight: 54,
    paddingHorizontal: theme.spacing.md,
  },
  couponIcon: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.sm,
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
  couponText: {
    color: theme.colors.textPrimary,
    flex: 1,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
  },
  priceRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.xs,
  },
  priceLabel: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.body.fontSize,
  },
  priceValue: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
  },
  grandTotalLabel: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.body.fontSize,
    fontWeight: '700',
  },
  grandTotalValue: {
    color: theme.colors.primaryDark,
    fontSize: theme.typography.input.fontSize,
    fontWeight: '800',
  },
  detailRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  detailIcon: {
    alignItems: 'center',
    backgroundColor: theme.colors.inputBackground,
    borderRadius: theme.radius.sm,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  detailCopy: {
    flex: 1,
  },
  detailLabel: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
  },
  detailValue: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    marginTop: 2,
  },
  rowDivider: {
    backgroundColor: theme.colors.border,
    height: StyleSheet.hairlineWidth,
    marginLeft: theme.spacing.xl + theme.spacing.sm,
  },
  addressCard: {
    alignItems: 'flex-start',
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: theme.spacing.md,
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
    fontSize: theme.typography.pill.fontSize,
    fontWeight: '700',
  },
  addressValue: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.body.fontSize,
    lineHeight: theme.typography.body.lineHeight,
    marginTop: theme.spacing.xs,
  },
  addressArea: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    marginTop: theme.spacing.xs,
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
    minWidth: 94,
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
  confirmButton: {
    flex: 1,
  },
});