import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { theme } from '@/constants/theme';

export interface ButtonProps
  extends Omit<PressableProps, 'children' | 'disabled' | 'style'> {
  label: string;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const Button = ({
  label,
  loading = false,
  disabled = false,
  style,
  textStyle,
  accessibilityState,
  ...props
}: ButtonProps) => {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading, ...accessibilityState }}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        isDisabled ? styles.disabled : styles.enabled,
        pressed && !isDisabled ? styles.pressed : null,
        style,
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={theme.colors.white} />
      ) : (
        <Text style={[styles.label, isDisabled ? styles.disabledLabel : null, textStyle]}>
          {label}
        </Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    borderRadius: theme.radius.md,
    height: 52,
    justifyContent: 'center',
    width: '100%',
  },
  enabled: {
    backgroundColor: theme.colors.primary,
  },
  disabled: {
    backgroundColor: theme.colors.disabledBackground,
  },
  pressed: {
    opacity: 0.85,
  },
  label: {
    color: theme.colors.white,
    fontSize: theme.typography.button.fontSize,
    fontWeight: theme.typography.button.fontWeight,
    lineHeight: theme.typography.button.lineHeight,
  },
  disabledLabel: {
    color: theme.colors.disabledText,
  },
});
