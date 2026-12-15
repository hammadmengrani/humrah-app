import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { theme } from '@/constants/theme';

export interface HomeHeaderProps {
  onAddressPress: () => void;
  onRewardsPress: () => void;
  onProfilePress: () => void;
  style?: StyleProp<ViewStyle>;
}

export const HomeHeader = ({
  onAddressPress,
  onRewardsPress,
  onProfilePress,
  style,
}: HomeHeaderProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + theme.spacing.sm }, style]}>
      <Pressable
        accessibilityLabel="Choose delivery address"
        accessibilityRole="button"
        onPress={onAddressPress}
        style={({ pressed }) => [styles.address, pressed && styles.pressed]}
      >
        <Ionicons color={theme.colors.primary} name="location" size={18} />
        <View style={styles.addressCopy}>
          <View style={styles.addressTitleRow}>
            <Text numberOfLines={1} style={styles.addressTitle}>DHA Phase 5</Text>
            <Ionicons color={theme.colors.textPrimary} name="chevron-down" size={14} />
          </View>
          <Text numberOfLines={1} style={styles.addressSubtitle}>
            House 12, Street 4, DHA Phase 5
          </Text>
        </View>
      </Pressable>

      <View style={styles.actions}>
        <Pressable
          accessibilityLabel="Rewards"
          accessibilityRole="button"
          onPress={onRewardsPress}
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
        >
          <Ionicons color={theme.colors.primary} name="gift-outline" size={20} />
        </Pressable>
        <Pressable
          accessibilityLabel="Profile"
          accessibilityRole="button"
          onPress={onProfilePress}
          style={({ pressed }) => [styles.profileButton, pressed && styles.pressed]}
        >
          <Ionicons color={theme.colors.white} name="person" size={18} />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.lg,
  },
  address: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.94)',
    borderRadius: theme.radius.md,
    flex: 1,
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginRight: theme.spacing.md,
    maxWidth: 250,
    minHeight: 52,
    paddingHorizontal: theme.spacing.md,
  },
  addressCopy: {
    flex: 1,
  },
  addressTitleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.spacing.xs,
  },
  addressTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.pill.fontSize,
    fontWeight: '700',
  },
  addressSubtitle: {
    color: theme.colors.textSecondary,
    fontSize: 10,
    lineHeight: 14,
    marginTop: 1,
  },
  actions: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  iconButton: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.94)',
    borderRadius: theme.radius.pill,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  profileButton: {
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.white,
    borderRadius: theme.radius.pill,
    borderWidth: 2,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  pressed: {
    opacity: 0.78,
  },
});