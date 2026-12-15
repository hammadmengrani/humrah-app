import { useRef, useState, type ComponentRef } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { theme } from '@/constants/theme';

export interface OtpInputProps {
  length?: number;
  value: string;
  onChange: (code: string) => void;
  style?: StyleProp<ViewStyle>;
}

export const OtpInput = ({
  length = 4,
  value,
  onChange,
  style,
}: OtpInputProps) => {
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [isFocused, setIsFocused] = useState(false);

  const handleChangeText = (text: string) => {
    const digitsOnly = text.replace(/[^0-9]/g, '').slice(0, length);
    onChange(digitsOnly);
  };

  return (
    <Pressable
      accessibilityLabel="OTP code input"
      onPress={() => inputRef.current?.focus()}
      style={[styles.container, style]}
    >
      <TextInput
        ref={inputRef}
        autoFocus
        keyboardType="number-pad"
        maxLength={length}
        onBlur={() => setIsFocused(false)}
        onChangeText={handleChangeText}
        onFocus={() => setIsFocused(true)}
        style={styles.hiddenInput}
        textContentType="oneTimeCode"
        value={value}
      />

      <View style={styles.boxesRow}>
        {Array.from({ length }).map((_, index) => {
          const digit = value[index] ?? '';
          const isCurrent = isFocused && index === Math.min(value.length, length - 1);

          return (
            <View
              key={index}
              style={[
                styles.box,
                digit ? styles.boxFilled : null,
                isCurrent ? styles.boxFocused : null,
              ]}
            >
              <Text style={styles.digit}>{digit}</Text>
            </View>
          );
        })}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: '100%',
  },
  hiddenInput: {
    height: 1,
    opacity: 0,
    position: 'absolute',
    width: 1,
  },
  boxesRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    justifyContent: 'center',
  },
  box: {
    alignItems: 'center',
    backgroundColor: theme.colors.inputBackground,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1.5,
    height: 58,
    justifyContent: 'center',
    width: 58,
  },
  boxFilled: {
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.textPrimary,
  },
  boxFocused: {
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.primary,
  },
  digit: {
    color: theme.colors.textPrimary,
    fontSize: 22,
    fontWeight: '700',
  },
});
