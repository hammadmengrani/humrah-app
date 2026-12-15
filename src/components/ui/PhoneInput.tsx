import type { ComponentRef, Ref } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { theme } from '@/constants/theme';

export interface PhoneInputProps
  extends Omit<TextInputProps, 'onChangeText' | 'style' | 'value'> {
  value: string;
  onChangeText: (value: string) => void;
  countryCode?: string;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  ref?: Ref<ComponentRef<typeof TextInput>>;
}

export const PhoneInput = ({
  value,
  onChangeText,
  countryCode = '+92',
  maxLength = 10,
  containerStyle,
  inputStyle,
  ref,
  ...props
}: PhoneInputProps) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={styles.countryCode}>{countryCode}</Text>
      <View style={styles.divider} />
      <TextInput
        ref={ref}
        accessibilityLabel="Mobile number"
        keyboardType="phone-pad"
        maxLength={maxLength}
        onChangeText={(text) => onChangeText(text.replace(/\D/g, ''))}
        placeholder="Enter mobile number"
        placeholderTextColor={theme.colors.textSecondary}
        style={[styles.input, inputStyle]}
        value={value}
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: theme.colors.inputBackground,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    height: 52,
    paddingHorizontal: theme.spacing.lg,
  },
  countryCode: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.input.fontSize,
    fontWeight: '700',
  },
  divider: {
    backgroundColor: theme.colors.border,
    height: 22,
    marginHorizontal: theme.spacing.md,
    width: 1,
  },
  input: {
    color: theme.colors.textPrimary,
    flex: 1,
    fontSize: theme.typography.input.fontSize,
    fontWeight: theme.typography.input.fontWeight,
    height: '100%',
    padding: 0,
  },
});
