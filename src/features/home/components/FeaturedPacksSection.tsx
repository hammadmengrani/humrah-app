import { Ionicons } from '@expo/vector-icons';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { theme } from '@/constants/theme';

import type { FeaturedPack } from '../types';

export interface FeaturedPacksSectionProps {
  addedPackIds: ReadonlySet<string>;
  onPackPress?: (packId: string) => void;
  onTogglePack: (packId: string) => void;
  packs: FeaturedPack[];
  style?: StyleProp<ViewStyle>;
}

export const FeaturedPacksSection = ({
  addedPackIds,
  onPackPress,
  onTogglePack,
  packs,
  style,
}: FeaturedPacksSectionProps) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.heading}>
        <Ionicons color={theme.colors.primary} name="sparkles" size={15} />
        <Text style={styles.title}>Home & Deep Clean Packs</Text>
        <Ionicons color={theme.colors.primary} name="sparkles" size={15} />
      </View>
      <Text style={styles.subtitle}>
        Get your home spotless & celebration-ready!
      </Text>

      <ScrollView
        contentContainerStyle={styles.listContent}
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {packs.map((pack) => {
          const isAdded = addedPackIds.has(pack.id);

          return (
            <Pressable
              key={pack.id}
              accessibilityLabel={`View ${pack.title} details`}
              accessibilityRole="button"
              onPress={onPackPress ? () => onPackPress(pack.id) : undefined}
              style={({ pressed }) => [
                styles.pack,
                pressed && styles.packPressed,
              ]}
            >
              <View style={styles.photoWrap}>
                <Image resizeMode="cover" source={pack.image} style={styles.photo} />
                <View style={styles.newBadge}>
                  <Text style={styles.newLabel}>NEW</Text>
                </View>
                <Pressable
                  accessibilityLabel={`${isAdded ? 'Remove' : 'Add'} ${pack.title}`}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isAdded }}
                  onPress={() => onTogglePack(pack.id)}
                  style={({ pressed }) => [
                    styles.addButton,
                    isAdded && styles.addedButton,
                    pressed && styles.pressed,
                  ]}
                >
                  <Ionicons
                    color={isAdded ? theme.colors.white : theme.colors.primary}
                    name={isAdded ? 'checkmark' : 'add'}
                    size={15}
                  />
                  <Text style={[styles.addText, isAdded && styles.addedText]}>
                    {isAdded ? 'ADDED' : 'ADD'}
                  </Text>
                </Pressable>
              </View>

              <Text numberOfLines={2} style={styles.packTitle}>
                {pack.title}
              </Text>
              <View style={styles.packMeta}>
                <Text style={styles.price}>Rs. {pack.price.toLocaleString('en-PK')}</Text>
                <View style={styles.duration}>
                  <Ionicons color={theme.colors.textSecondary} name="time-outline" size={13} />
                  <Text style={styles.durationText}>{pack.duration}</Text>
                </View>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  heading: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.spacing.xs,
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.lg,
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.screenTitle.fontSize,
    fontWeight: '700',
    lineHeight: theme.typography.screenTitle.lineHeight,
    textAlign: 'center',
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    lineHeight: theme.typography.caption.lineHeight,
    marginTop: theme.spacing.xs,
    paddingHorizontal: theme.spacing.lg,
    textAlign: 'center',
  },
  listContent: {
    gap: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
  },
  pack: {
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    paddingBottom: theme.spacing.sm,
    width: 176,
  },
  photoWrap: {
    height: 108,
    position: 'relative',
    width: '100%',
  },
  photo: {
    height: '100%',
    width: '100%',
  },
  newBadge: {
    backgroundColor: '#EF4444',
    borderRadius: theme.radius.pill,
    left: theme.spacing.sm,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 3,
    position: 'absolute',
    top: theme.spacing.sm,
  },
  newLabel: {
    color: theme.colors.white,
    fontSize: 9,
    fontWeight: '800',
  },
  addButton: {
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.primary,
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    bottom: theme.spacing.sm,
    flexDirection: 'row',
    gap: 2,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    position: 'absolute',
    right: theme.spacing.sm,
  },
  addedButton: {
    backgroundColor: theme.colors.primary,
  },
  addText: {
    color: theme.colors.primary,
    fontSize: 9,
    fontWeight: '800',
  },
  addedText: {
    color: theme.colors.white,
  },
  packPressed: {
    opacity: 0.92,
  },
  pressed: {
    opacity: 0.78,
  },
  packTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.pill.fontSize,
    fontWeight: '700',
    lineHeight: 18,
    minHeight: 36,
    paddingHorizontal: theme.spacing.sm,
    paddingTop: theme.spacing.sm,
  },
  packMeta: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.sm,
    paddingTop: theme.spacing.xs,
  },
  price: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.pill.fontSize,
    fontWeight: '800',
  },
  duration: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 3,
  },
  durationText: {
    color: theme.colors.textSecondary,
    fontSize: 10,
  },
});