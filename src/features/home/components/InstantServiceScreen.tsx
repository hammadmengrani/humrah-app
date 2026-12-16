import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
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

import { homeServices } from '../data/mockServices';

const durationOptions = [30, 60, 90, 120] as const;

export interface InstantServiceScreenProps {
  onBack: () => void;
  onContinue: (serviceId: string, durationMinutes: number) => void;
  style?: StyleProp<ViewStyle>;
}

export const InstantServiceScreen = ({
  onBack,
  onContinue,
  style,
}: InstantServiceScreenProps) => {
  const insets = useSafeAreaInsets();
  const [selectedServiceId, setSelectedServiceId] = useState(homeServices[0].id);
  const [durationMinutes, setDurationMinutes] = useState<number>(60);
  const selectedService = homeServices.find(
    (service) => service.id === selectedServiceId,
  ) ?? homeServices[0];
  const totalPrice = Math.round(
    (selectedService.price * durationMinutes) / 60,
  );

  return (
    <SafeAreaView edges={[]} style={[styles.root, style]}>
      <StatusBar style="dark" />
      <ScreenHeader onBack={onBack} title="Get Instant Service" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.intro}>
          <View style={styles.introIcon}>
            <Ionicons color={theme.colors.primary} name="flash" size={21} />
          </View>
          <View style={styles.introCopy}>
            <Text style={styles.introTitle}>Help, right when you need it</Text>
            <Text style={styles.introDescription}>
              Choose a service and a nearby professional will be requested.
            </Text>
          </View>
        </View>

        <View style={styles.arrivalNote}>
          <Ionicons color={theme.colors.primaryDark} name="time-outline" size={17} />
          <Text style={styles.arrivalText}>
            Instant requests are usually attended within 30 minutes.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose a service</Text>
          <Text style={styles.sectionSubtitle}>Select one service for this request</Text>
          <View style={styles.serviceList}>
            {homeServices.map((service) => {
              const isSelected = selectedServiceId === service.id;

              return (
                <Pressable
                  key={service.id}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: isSelected }}
                  onPress={() => setSelectedServiceId(service.id)}
                  style={({ pressed }) => [
                    styles.serviceRow,
                    isSelected && styles.selectedServiceRow,
                    pressed && styles.pressed,
                  ]}
                >
                  <View style={[styles.serviceIcon, isSelected && styles.selectedServiceIcon]}>
                    <Ionicons
                      color={isSelected ? theme.colors.primary : theme.colors.textSecondary}
                      name="sparkles-outline"
                      size={19}
                    />
                  </View>
                  <View style={styles.serviceCopy}>
                    <Text style={styles.serviceTitle}>{service.title}</Text>
                    <Text style={styles.serviceRating}>★ {service.rating}</Text>
                  </View>
                  <Text style={styles.servicePrice}>Rs. {service.price}/hr</Text>
                  <View style={[styles.radio, isSelected && styles.radioSelected]}>
                    {isSelected ? <View style={styles.radioDot} /> : null}
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Service duration</Text>
          <Text style={styles.sectionSubtitle}>Choose how long you need help</Text>
          <View style={styles.durationRow}>
            {durationOptions.map((minutes) => {
              const isSelected = durationMinutes === minutes;
              const servicePrice = Math.round((selectedService.price * minutes) / 60);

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
                  <Text style={[styles.durationLabel, isSelected && styles.selectedDurationLabel]}>
                    {minutes < 60 ? `${minutes} min` : `${minutes / 60} hr`}
                  </Text>
                  <Text style={[styles.durationPrice, isSelected && styles.selectedDurationLabel]}>
                    Rs. {servicePrice}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, theme.spacing.md) }]}>
        <View style={styles.totalCopy}>
          <Text style={styles.totalLabel}>Estimated total</Text>
          <Text style={styles.totalPrice}>Rs. {totalPrice.toLocaleString('en-PK')}</Text>
        </View>
        <Button
          label="Review booking"
          onPress={() => onContinue(selectedService.id, durationMinutes)}
          style={styles.continueButton}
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
    paddingBottom: theme.spacing.lg,
    paddingHorizontal: theme.spacing.lg,
  },
  intro: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.lg,
    flexDirection: 'row',
    gap: theme.spacing.md,
    padding: theme.spacing.md,
  },
  introIcon: {
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderRadius: theme.radius.md,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  introCopy: {
    flex: 1,
  },
  introTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.pill.fontSize,
    fontWeight: '700',
  },
  introDescription: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    lineHeight: theme.typography.caption.lineHeight,
    marginTop: 2,
  },
  arrivalNote: {
    alignItems: 'center',
    backgroundColor: theme.colors.inputBackground,
    borderRadius: theme.radius.md,
    flexDirection: 'row',
    gap: theme.spacing.sm,
    padding: theme.spacing.md,
  },
  arrivalText: {
    color: theme.colors.textSecondary,
    flex: 1,
    fontSize: theme.typography.caption.fontSize,
    lineHeight: theme.typography.caption.lineHeight,
  },
  section: {
    gap: theme.spacing.sm,
  },
  sectionTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.screenTitle.fontSize,
    fontWeight: '700',
    lineHeight: theme.typography.screenTitle.lineHeight,
  },
  sectionSubtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    lineHeight: theme.typography.caption.lineHeight,
    marginTop: -theme.spacing.xs,
  },
  serviceList: {
    gap: theme.spacing.sm,
  },
  serviceRow: {
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: theme.spacing.sm,
    minHeight: 66,
    paddingHorizontal: theme.spacing.sm,
  },
  selectedServiceRow: {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.primary,
  },
  serviceIcon: {
    alignItems: 'center',
    backgroundColor: theme.colors.inputBackground,
    borderRadius: theme.radius.sm,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  selectedServiceIcon: {
    backgroundColor: theme.colors.primarySoft,
  },
  serviceCopy: {
    flex: 1,
  },
  serviceTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '700',
  },
  serviceRating: {
    color: theme.colors.textSecondary,
    fontSize: 10,
    marginTop: 3,
  },
  servicePrice: {
    color: theme.colors.textPrimary,
    fontSize: 10,
    fontWeight: '700',
  },
  radio: {
    alignItems: 'center',
    borderColor: theme.colors.border,
    borderRadius: theme.radius.pill,
    borderWidth: 1.5,
    height: 18,
    justifyContent: 'center',
    width: 18,
  },
  radioSelected: {
    borderColor: theme.colors.primary,
  },
  radioDot: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.pill,
    height: 9,
    width: 9,
  },
  durationRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  durationOption: {
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    flex: 1,
    gap: 5,
    justifyContent: 'center',
    minHeight: 58,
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
    fontSize: 9,
  },
  selectedDurationLabel: {
    color: theme.colors.primaryDark,
  },
  pressed: {
    opacity: 0.78,
  },
  footer: {
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderTopColor: theme.colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
  },
  totalCopy: {
    minWidth: 92,
  },
  totalLabel: {
    color: theme.colors.textSecondary,
    fontSize: 10,
  },
  totalPrice: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.input.fontSize,
    fontWeight: '800',
    marginTop: 3,
  },
  continueButton: {
    flexGrow: 1,
    flexBasis: 170,
  },
});