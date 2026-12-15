import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { PillSelector, type PillOption } from '@/components/ui/PillSelector';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { TextField } from '@/components/ui/TextField';
import { theme } from '@/constants/theme';

type AddressLabel = 'home' | 'parents' | 'other';
type ReceiverType = 'myself' | 'someone_else';

const ADDRESS_LABEL_OPTIONS: PillOption<AddressLabel>[] = [
  { label: 'Home', value: 'home', icon: '🏠' },
  { label: 'Parents', value: 'parents', icon: '🏡' },
  { label: 'Other', value: 'other', icon: '📍' },
];

const RECEIVER_OPTIONS: PillOption<ReceiverType>[] = [
  { label: 'For myself', value: 'myself' },
  { label: 'For someone else', value: 'someone_else' },
];

export interface AddAddressScreenProps {
  mode?: 'current' | 'manual';
}

export const AddAddressScreen = ({ mode = 'manual' }: AddAddressScreenProps) => {
  const insets = useSafeAreaInsets();

  const [flatOrHouseNo, setFlatOrHouseNo] = useState('');
  const [completeAddress, setCompleteAddress] = useState(
    mode === 'current' ? 'DHA Phase 5, Lahore' : '',
  );
  const [street, setStreet] = useState('');
  const [addressLabel, setAddressLabel] = useState<AddressLabel>('home');
  const [receiverType, setReceiverType] = useState<ReceiverType>('myself');
  const [receiverName, setReceiverName] = useState('');
  const [receiverPhone, setReceiverPhone] = useState('');

  const isValid =
    flatOrHouseNo.trim().length > 0 && completeAddress.trim().length > 0;

  const handleSave = () => {
    if (!isValid) {
      return;
    }
    router.replace('/(app)/home');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <ScreenHeader title="Add address details" onBack={() => router.back()} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.sectionTitle}>Your address</Text>

          <View style={styles.formGroup}>
            <TextField
              onChangeText={setFlatOrHouseNo}
              placeholder="Flat/House No.*"
              value={flatOrHouseNo}
            />
            <TextField
              helperText="Example: House 12, Street 4, DHA Phase 5"
              onChangeText={setCompleteAddress}
              placeholder="Enter complete address*"
              value={completeAddress}
            />
            <TextField
              onChangeText={setStreet}
              placeholder="Street (recommended)"
              value={street}
            />
          </View>

          <View style={styles.areaCard}>
            <View style={styles.areaInfo}>
              <Text style={styles.areaPin}>📍</Text>
              <View style={styles.areaTextWrapper}>
                <Text style={styles.areaTitle} numberOfLines={1}>
                  {completeAddress.trim() || 'Select your area / hub'}
                </Text>
                <Text style={styles.areaSubtitle}>
                  Serviceable Humrah zone
                </Text>
              </View>
            </View>
            <Pressable onPress={() => router.back()}>
              <Text style={styles.changeLink}>Change</Text>
            </Pressable>
          </View>

          <Text style={styles.subLabel}>Save address as</Text>
          <PillSelector
            onSelect={setAddressLabel}
            options={ADDRESS_LABEL_OPTIONS}
            selectedValue={addressLabel}
            style={styles.pills}
          />

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Receiver details</Text>
          <Text style={styles.receiverHint}>
            Our professional will reach out to the receiver on this number
          </Text>

          <PillSelector
            onSelect={setReceiverType}
            options={RECEIVER_OPTIONS}
            selectedValue={receiverType}
            style={styles.pills}
          />

          {receiverType === 'someone_else' ? (
            <View style={styles.receiverFields}>
              <TextField
                onChangeText={setReceiverName}
                placeholder="Receiver name"
                value={receiverName}
              />
              <TextField
                keyboardType="phone-pad"
                onChangeText={setReceiverPhone}
                placeholder="Receiver mobile number"
                value={receiverPhone}
              />
            </View>
          ) : null}
        </ScrollView>

        <View
          style={[
            styles.footer,
            { paddingBottom: Math.max(insets.bottom, theme.spacing.lg) },
          ]}
        >
          <Button
            disabled={!isValid}
            label="Save address"
            onPress={handleSave}
          />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: theme.colors.background,
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing.xl,
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing.sm,
  },
  sectionTitle: {
    color: theme.colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  formGroup: {
    gap: theme.spacing.md,
    marginTop: theme.spacing.md,
  },
  areaCard: {
    alignItems: 'center',
    backgroundColor: theme.colors.inputBackground,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.spacing.lg,
    padding: theme.spacing.md,
  },
  areaInfo: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginRight: theme.spacing.sm,
  },
  areaPin: {
    fontSize: 18,
  },
  areaTextWrapper: {
    flex: 1,
  },
  areaTitle: {
    color: theme.colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  areaSubtitle: {
    color: theme.colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  changeLink: {
    color: theme.colors.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  subLabel: {
    color: theme.colors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
    marginTop: theme.spacing.lg,
  },
  pills: {
    marginTop: theme.spacing.sm,
  },
  divider: {
    backgroundColor: theme.colors.border,
    height: 1,
    marginVertical: theme.spacing.xl,
  },
  receiverHint: {
    color: theme.colors.textSecondary,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 4,
  },
  receiverFields: {
    gap: theme.spacing.md,
    marginTop: theme.spacing.md,
  },
  footer: {
    backgroundColor: theme.colors.background,
    borderTopColor: theme.colors.border,
    borderTopWidth: 1,
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing.md,
  },
});
