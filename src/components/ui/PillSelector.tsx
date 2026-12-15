import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { theme } from '@/constants/theme';

export interface PillOption<T extends string> {
  label: string;
  value: T;
  icon?: string;
}

export interface PillSelectorProps<T extends string> {
  options: PillOption<T>[];
  selectedValue: T;
  onSelect: (value: T) => void;
  style?: StyleProp<ViewStyle>;
}

export function PillSelector<T extends string>({
  options,
  selectedValue,
  onSelect,
  style,
}: PillSelectorProps<T>) {
  return (
    <View style={[styles.row, style]}>
      {options.map((option) => {
        const isSelected = option.value === selectedValue;

        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityState={{ selected: isSelected }}
            onPress={() => onSelect(option.value)}
            style={({ pressed }) => [
              styles.pill,
              isSelected ? styles.pillSelected : styles.pillDefault,
              pressed && styles.pressed,
            ]}
          >
            {option.icon ? <Text style={styles.icon}>{option.icon}</Text> : null}
            <Text style={[styles.label, isSelected ? styles.labelSelected : null]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  pill: {
    alignItems: 'center',
    borderRadius: theme.radius.sm,
    borderWidth: 1.5,
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 10,
  },
  pillDefault: {
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.border,
  },
  pillSelected: {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.primary,
  },
  icon: {
    fontSize: 14,
  },
  label: {
    color: theme.colors.textPrimary,
    fontSize: 13,
    fontWeight: '600',
  },
  labelSelected: {
    color: theme.colors.primaryDark,
  },
  pressed: {
    opacity: 0.8,
  },
});
