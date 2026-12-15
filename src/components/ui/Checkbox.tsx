import {
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { theme } from '@/constants/theme';

export interface CheckboxProps
  extends Omit<PressableProps, 'children' | 'onPress' | 'style'> {
  checked: boolean;
  label: string;
  onCheckedChange?: (checked: boolean) => void;
  style?: StyleProp<ViewStyle>;
}

export const Checkbox = ({
  checked,
  label,
  onCheckedChange,
  disabled,
  style,
  accessibilityState,
  ...props
}: CheckboxProps) => {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled: disabled ?? false, ...accessibilityState }}
      disabled={disabled}
      onPress={() => onCheckedChange?.(!checked)}
      style={[styles.container, disabled ? styles.disabled : null, style]}
      {...props}
    >
      <Text style={[styles.box, checked ? styles.boxChecked : styles.boxUnchecked]}>
        {checked ? '✓' : ''}
      </Text>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
  },
  disabled: {
    opacity: 0.5,
  },
  box: {
    borderRadius: theme.radius.sm,
    borderWidth: 1.5,
    fontSize: 14,
    fontWeight: '700',
    height: 22,
    lineHeight: 19,
    overflow: 'hidden',
    textAlign: 'center',
    width: 22,
  },
  boxChecked: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
    color: theme.colors.white,
  },
  boxUnchecked: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    color: 'transparent',
  },
  label: {
    color: theme.colors.textPrimary,
    flexShrink: 1,
    fontSize: theme.typography.body.fontSize,
    fontWeight: theme.typography.body.fontWeight,
    lineHeight: theme.typography.body.lineHeight,
  },
});
