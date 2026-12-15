import { useState, type ComponentRef, type Ref } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';

import { theme } from '@/constants/theme';

export interface TextFieldProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  helperText?: string;
  errorText?: string;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<ViewStyle>;
  ref?: Ref<ComponentRef<typeof TextInput>>;
}

export const TextField = ({
  label,
  helperText,
  errorText,
  containerStyle,
  inputStyle,
  onFocus,
  onBlur,
  ref,
  ...props
}: TextFieldProps) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? (
        <Text style={[styles.label, isFocused && styles.labelFocused]}>{label}</Text>
      ) : null}
      <View
        style={[
          styles.inputContainer,
          isFocused && styles.inputContainerFocused,
          errorText ? styles.inputContainerError : null,
          inputStyle,
        ]}
      >
        <TextInput
          ref={ref}
          placeholderTextColor={theme.colors.textSecondary}
          style={styles.input}
          onFocus={(event) => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          {...props}
        />
      </View>
      {errorText ? (
        <Text style={styles.errorText}>{errorText}</Text>
      ) : helperText ? (
        <Text style={styles.helperText}>{helperText}</Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  label: {
    color: theme.colors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 6,
  },
  labelFocused: {
    color: theme.colors.primary,
  },
  inputContainer: {
    backgroundColor: theme.colors.inputBackground,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1.5,
    height: 52,
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.lg,
  },
  inputContainerFocused: {
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.primary,
  },
  inputContainerError: {
    borderColor: '#DC2626',
  },
  input: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.input.fontSize,
    fontWeight: theme.typography.input.fontWeight,
    height: '100%',
  },
  helperText: {
    color: theme.colors.textSecondary,
    fontSize: 12,
    marginTop: 6,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 12,
    marginTop: 6,
  },
});
