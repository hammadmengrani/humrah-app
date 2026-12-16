import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { theme } from '@/constants/theme';

import type { PaymentIconName } from '../types';

export interface PaymentMethodCardProps
  extends Omit<PressableProps, 'children' | 'style'> {
  children?: ReactNode;
  iconName: PaymentIconName;
  selected: boolean;
  style?: StyleProp<ViewStyle>;
  subtitle: string;
  title: string;
}

export const PaymentMethodCard = ({
  children,
  iconName,
  selected,
  style,
  subtitle,
  title,
  ...props
}: PaymentMethodCardProps) => {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.card,
        selected && styles.selectedCard,
        pressed && styles.pressed,
        style,
      ]}
      {...props}
    >
      <View style={styles.header}>
        <View style={styles.iconWrap}>
          <Ionicons color={theme.colors.primary} name={iconName} size={19} />
        </View>
        <View style={styles.copy}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
        <View style={[styles.radio, selected && styles.selectedRadio]}>
          {selected ? <View style={styles.radioDot} /> : null}
        </View>
      </View>
      {children ? <View style={styles.children}>{children}</View> : null}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    padding: theme.spacing.md,
  },
  selectedCard: {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.primary,
  },
  pressed: {
    opacity: 0.85,
  },
  header: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderRadius: theme.radius.sm,
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  copy: {
    flex: 1,
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.pill.fontSize,
    fontWeight: '700',
    lineHeight: theme.typography.pill.lineHeight,
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    lineHeight: theme.typography.caption.lineHeight,
    marginTop: 2,
  },
  radio: {
    alignItems: 'center',
    borderColor: theme.colors.border,
    borderRadius: theme.radius.pill,
    borderWidth: 1.5,
    height: 20,
    justifyContent: 'center',
    marginTop: 2,
    width: 20,
  },
  selectedRadio: {
    borderColor: theme.colors.primary,
  },
  radioDot: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.pill,
    height: 10,
    width: 10,
  },
  children: {
    marginTop: theme.spacing.md,
  },
});
