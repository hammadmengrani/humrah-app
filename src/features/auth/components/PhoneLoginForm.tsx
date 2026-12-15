import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { PhoneInput } from '@/components/ui/PhoneInput';
import { theme } from '@/constants/theme';

export interface PhoneLoginFormProps {
  onSubmit: (phoneNumber: string, whatsappOptIn: boolean) => void;
  isSubmitting?: boolean;
  onPressTerms?: () => void;
  onPressPrivacy?: () => void;
  style?: StyleProp<ViewStyle>;
}

export const PhoneLoginForm = ({
  onSubmit,
  isSubmitting = false,
  onPressTerms,
  onPressPrivacy,
  style,
}: PhoneLoginFormProps) => {
  const insets = useSafeAreaInsets();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [whatsappOptIn, setWhatsappOptIn] = useState(true);

  const isValid = phoneNumber.length === 10;

  const handleSubmit = () => {
    if (!isValid || isSubmitting) {
      return;
    }

    onSubmit(phoneNumber, whatsappOptIn);
  };

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: insets.bottom + theme.spacing.xl },
        style,
      ]}
    >
      <Text style={styles.heading}>Log in or Sign up</Text>

      <PhoneInput
        containerStyle={styles.input}
        onChangeText={setPhoneNumber}
        onSubmitEditing={handleSubmit}
        returnKeyType="done"
        value={phoneNumber}
      />

      <Checkbox
        checked={whatsappOptIn}
        label="Get updates on WhatsApp"
        onCheckedChange={setWhatsappOptIn}
        style={styles.checkbox}
      />

      <Button
        disabled={!isValid}
        label="Continue"
        loading={isSubmitting}
        onPress={handleSubmit}
        style={styles.button}
      />

      <Text style={styles.legal}>
        By continuing, you agree to our{' '}
        <Text accessibilityRole="link" onPress={onPressTerms} style={styles.link}>
          Terms of Service
        </Text>{' '}
        &{' '}
        <Text accessibilityRole="link" onPress={onPressPrivacy} style={styles.link}>
          Privacy Policy
        </Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing.xl,
  },
  heading: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.screenTitle.fontSize,
    fontWeight: theme.typography.screenTitle.fontWeight,
    lineHeight: theme.typography.screenTitle.lineHeight,
    textAlign: 'center',
  },
  input: {
    marginTop: theme.spacing.xl,
  },
  checkbox: {
    marginTop: theme.spacing.md,
  },
  button: {
    marginTop: theme.spacing.lg,
  },
  legal: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    lineHeight: theme.typography.caption.lineHeight,
    marginTop: theme.spacing.xl,
    textAlign: 'center',
  },
  link: {
    color: theme.colors.textSecondary,
    textDecorationLine: 'underline',
  },
});
