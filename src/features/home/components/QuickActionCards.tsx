import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

export interface QuickActionCardsProps {
  onInstantPress: () => void;
  onSchedulePress: () => void;
  style?: StyleProp<ViewStyle>;
}

export const QuickActionCards = ({
  onInstantPress,
  onSchedulePress,
  style,
}: QuickActionCardsProps) => {
  return (
    <View style={[styles.container, style]}>
      <Pressable
        accessibilityRole="button"
        onPress={onInstantPress}
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      >
        <View style={styles.iconWrap}>
          <Ionicons color={theme.colors.primary} name="flash" size={22} />
        </View>
        <View style={styles.copy}>
          <Text style={styles.kicker}>NEED HELP NOW?</Text>
          <Text numberOfLines={2} style={styles.title}>Get Instant Service</Text>
        </View>
        <Ionicons color={theme.colors.textSecondary} name="chevron-forward" size={17} />
      </Pressable>

      <Pressable
        accessibilityRole="button"
        onPress={onSchedulePress}
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      >
        <View style={styles.iconWrap}>
          <Ionicons color={theme.colors.primary} name="calendar" size={20} />
        </View>
        <View style={styles.copy}>
          <Text style={styles.kicker}>PLAN A VISIT</Text>
          <Text numberOfLines={2} style={styles.title}>Schedule for Later</Text>
          <Text style={styles.timeChip}>Today, 12:00 PM</Text>
        </View>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
  },
  card: {
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    elevation: 4,
    flex: 1,
    flexDirection: 'row',
    gap: theme.spacing.sm,
    minHeight: 92,
    padding: theme.spacing.md,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.md,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  copy: {
    flex: 1,
  },
  kicker: {
    color: theme.colors.textSecondary,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.pill.fontSize,
    fontWeight: '700',
    lineHeight: 17,
    marginTop: 3,
  },
  timeChip: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.pill,
    color: theme.colors.primaryDark,
    fontSize: 9,
    fontWeight: '600',
    marginTop: 5,
    overflow: 'hidden',
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
});