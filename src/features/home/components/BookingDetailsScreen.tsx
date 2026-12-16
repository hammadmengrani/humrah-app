import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import {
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

import { INSTANT_ARRIVAL_ESTIMATE, staticCustomerDetails } from '../data/instantBooking';
import { homeServices } from '../data/mockServices';

export interface BookingDetailsScreenProps {
  durationMinutes: number;
  onBack: () => void;
  onConfirm: () => void;
  serviceId: string;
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
  durationMinutes,
  onBack,
  onConfirm,
  serviceId,
  style,
}: BookingDetailsScreenProps) => {
  const insets = useSafeAreaInsets();
  const service = homeServices.find((item) => item.id === serviceId) ?? homeServices[0];
  const totalPrice = Math.round((service.price * durationMinutes) / 60);

  return (
    <SafeAreaView edges={[]} style={[styles.root, style]}>
      <StatusBar style="dark" />
      <ScreenHeader onBack={onBack} title="Booking details" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.bookingMode}>
          <View style={styles.modeIcon}>
            <Ionicons color={theme.colors.primary} name="flash" size={19} />
          </View>
          <View style={styles.modeCopy}>
            <Text style={styles.modeTitle}>Instant service</Text>
            <Text style={styles.modeSubtitle}>{INSTANT_ARRIVAL_ESTIMATE}</Text>
          </View>
          <View style={styles.modeBadge}>
            <Text style={styles.modeBadgeText}>ASAP</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Review booking</Text>
          <View style={styles.card}>
            <View style={styles.serviceRow}>
              <View style={styles.serviceIcon}>
                <Ionicons color={theme.colors.primary} name="sparkles-outline" size={20} />
              </View>
              <View style={styles.serviceCopy}>
                <Text style={styles.serviceTitle}>{service.title}</Text>
                <Text style={styles.serviceSubtitle}>{formatDuration(durationMinutes)}</Text>
              </View>
              <Text style={styles.servicePrice}>
                Rs. {totalPrice.toLocaleString('en-PK')}
              </Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Service total</Text>
              <Text style={styles.priceValue}>Rs. {totalPrice.toLocaleString('en-PK')}</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Estimated taxes</Text>
              <Text style={styles.priceValue}>Calculated at checkout</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.priceRow}>
              <Text style={styles.grandTotalLabel}>Estimated total</Text>
              <Text style={styles.grandTotalValue}>Rs. {totalPrice.toLocaleString('en-PK')}</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>Contact details</Text>
            <Text style={styles.staticLabel}>STATIC PREVIEW</Text>
          </View>
          <View style={styles.card}>
            <DetailRow icon="person-outline" label="Name" value={staticCustomerDetails.name} />
            <View style={styles.rowDivider} />
            <DetailRow icon="call-outline" label="Phone number" value={staticCustomerDetails.phone} />
            <View style={styles.rowDivider} />
            <DetailRow icon="mail-outline" label="Email" value={staticCustomerDetails.email} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Service address</Text>
          <View style={styles.addressCard}>
            <View style={styles.addressIcon}>
              <Ionicons color={theme.colors.primary} name="location" size={19} />
            </View>
            <View style={styles.addressCopy}>
              <Text style={styles.addressLabel}>Home</Text>
              <Text style={styles.addressValue}>{staticCustomerDetails.address}</Text>
              <Text style={styles.addressArea}>DHA Phase 5, Lahore</Text>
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
          label="Confirm instant request"
          onPress={onConfirm}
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