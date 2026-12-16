import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { OtpInput } from '@/components/ui/OtpInput';
import { PillSelector, type PillOption } from '@/components/ui/PillSelector';
import { TextField } from '@/components/ui/TextField';
import { theme } from '@/constants/theme';

import { walletProviders } from '../data/paymentOptions';
import type { WalletProviderId } from '../types';

export interface WalletCheckoutFormProps {
  onProviderChange: (providerId: WalletProviderId) => void;
  onValidChange: (isValid: boolean) => void;
  providerId: WalletProviderId;
  style?: StyleProp<ViewStyle>;
}

const PROVIDER_PILLS: PillOption<WalletProviderId>[] = walletProviders.map((item) => ({
  label: item.label,
  value: item.id,
}));

export const WalletCheckoutForm = ({
  onProviderChange,
  onValidChange,
  providerId,
  style,
}: WalletCheckoutFormProps) => {
  const [phone, setPhone] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [otp, setOtp] = useState('');

  const digits = phone.replace(/[^0-9]/g, '');
  const isPhoneValid = digits.length >= 10 && digits.length <= 11;

  const updatePhone = (nextText: string) => {
    const cleaned = nextText.replace(/[^0-9]/g, '').slice(0, 11);
    setPhone(cleaned);
    const valid = cleaned.length >= 10 && cleaned.length <= 11 && otp.length === 4;
    onValidChange(valid);
  };

  const updateOtp = (nextOtp: string) => {
    setOtp(nextOtp);
    onValidChange(isPhoneValid && nextOtp.length === 4);
  };

  const handleUseDemoNumber = () => {
    const demo = '03001234567';
    setPhone(demo);
    onValidChange(otp.length === 4);
  };

  const handleSendCode = () => {
    if (!isPhoneValid) {
      return;
    }
    setCodeSent(true);
  };

  const handleFillDemoOtp = () => {
    const demoOtp = '1234';
    setOtp(demoOtp);
    onValidChange(isPhoneValid);
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Select mobile wallet</Text>
        <PillSelector
          onSelect={onProviderChange}
          options={PROVIDER_PILLS}
          selectedValue={providerId}
        />
      </View>

      <View style={styles.section}>
        <View style={styles.labelRow}>
          <Text style={styles.sectionTitle}>Wallet mobile number</Text>
          <Pressable
            accessibilityRole="button"
            onPress={handleUseDemoNumber}
            style={({ pressed }) => [styles.quickChip, pressed && styles.pressed]}
          >
            <Text style={styles.quickChipText}>Use demo number</Text>
          </Pressable>
        </View>
        <TextField
          helperText="Enter your 11-digit registered wallet number (e.g. 03001234567)"
          keyboardType="number-pad"
          maxLength={11}
          onChangeText={updatePhone}
          placeholder="03XX XXXXXXX"
          value={phone}
        />
      </View>

      {!codeSent ? (
        <Pressable
          accessibilityRole="button"
          disabled={!isPhoneValid}
          onPress={handleSendCode}
          style={({ pressed }) => [
            styles.sendCodeButton,
            !isPhoneValid && styles.sendCodeDisabled,
            pressed && isPhoneValid && styles.pressed,
          ]}
        >
          <Text
            style={[
              styles.sendCodeText,
              !isPhoneValid && styles.sendCodeTextDisabled,
            ]}
          >
            Send verification code
          </Text>
        </Pressable>
      ) : (
        <View style={styles.otpCard}>
          <View style={styles.labelRow}>
            <Text style={styles.sectionTitle}>Enter 4-digit MPIN / OTP</Text>
            <Pressable
              accessibilityRole="button"
              onPress={handleFillDemoOtp}
              style={({ pressed }) => [styles.quickChip, pressed && styles.pressed]}
            >
              <Text style={styles.quickChipText}>Fill demo code</Text>
            </Pressable>
          </View>
          <OtpInput length={4} onChange={updateOtp} value={otp} />
          <Text style={styles.previewNote}>
            Preview mode: No real wallet deduction will occur.
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.lg,
  },
  section: {
    gap: theme.spacing.sm,
  },
  labelRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  sectionTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.body.fontSize,
    fontWeight: '700',
  },
  quickChip: {
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.pill,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
  },
  quickChipText: {
    color: theme.colors.primaryDark,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '700',
  },
  sendCodeButton: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    paddingVertical: theme.spacing.md,
  },
  sendCodeDisabled: {
    backgroundColor: theme.colors.inputBackground,
    borderColor: theme.colors.border,
  },
  sendCodeText: {
    color: theme.colors.primaryDark,
    fontSize: theme.typography.body.fontSize,
    fontWeight: '700',
  },
  sendCodeTextDisabled: {
    color: theme.colors.textSecondary,
  },
  otpCard: {
    backgroundColor: theme.colors.inputBackground,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    gap: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  previewNote: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.8,
  },
});
