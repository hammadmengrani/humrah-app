import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { theme } from '@/constants/theme';

import type { ServiceDetailItem } from '../types';
import { ServiceIncludesList } from './ServiceIncludesList';

export interface ServiceDetailScreenProps {
  onBack: () => void;
  onBook: () => void;
  service: ServiceDetailItem;
  style?: StyleProp<ViewStyle>;
}

const HERO_HEIGHT_RATIO = 0.38;

export const ServiceDetailScreen = ({
  onBack,
  onBook,
  service,
  style,
}: ServiceDetailScreenProps) => {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const heroHeight = Math.round(height * HERO_HEIGHT_RATIO);

  return (
    <View style={[styles.root, style]}>
      <StatusBar style="light" />
      <ScrollView
        bounces={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + theme.spacing.xl }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ height: heroHeight }}>
          <Image resizeMode="cover" source={service.image} style={styles.heroImage} />
        </View>

        <View style={styles.summary}>
          <View style={styles.summaryRow}>
            <View style={styles.summaryLeft}>
              <Text numberOfLines={2} style={styles.title}>
                {service.title}
              </Text>
              <View style={styles.priceRow}>
                <Text style={styles.price}>
                  Rs. {service.price.toLocaleString('en-PK')}
                </Text>
                {service.originalPrice > service.price ? (
                  <Text style={styles.originalPrice}>
                    Rs. {service.originalPrice.toLocaleString('en-PK')}
                  </Text>
                ) : null}
              </View>
              <View style={styles.ratingRow}>
                <Ionicons color={theme.colors.ratingStar} name="star" size={13} />
                <Text style={styles.ratingText}>{service.rating} ratings</Text>
              </View>
            </View>

            <Pressable
              accessibilityLabel={`Book ${service.title}`}
              accessibilityRole="button"
              onPress={onBook}
              style={({ pressed }) => [styles.bookButton, pressed && styles.pressed]}
            >
              <Text style={styles.bookLabel}>BOOK</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.body}>
          <Text style={styles.tagline}>{service.detail.tagline}</Text>
          <Text style={styles.description}>{service.detail.description}</Text>
          <ServiceIncludesList
            items={service.detail.includes}
            style={styles.includes}
            title="Includes"
          />
        </View>
      </ScrollView>

      <Pressable
        accessibilityLabel="Go back"
        accessibilityRole="button"
        hitSlop={12}
        onPress={onBack}
        style={({ pressed }) => [
          styles.backButton,
          { top: insets.top + theme.spacing.sm },
          pressed && styles.pressed,
        ]}
      >
        <Ionicons color={theme.colors.textPrimary} name="arrow-back" size={22} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: theme.colors.surface,
    flex: 1,
  },
  heroImage: {
    height: '100%',
    width: '100%',
  },
  backButton: {
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderRadius: theme.radius.pill,
    height: 42,
    justifyContent: 'center',
    left: theme.spacing.lg,
    position: 'absolute',
    width: 42,
  },
  summary: {
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
  },
  summaryRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryLeft: {
    flex: 1,
    paddingRight: theme.spacing.md,
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.heroTitle.fontSize,
    fontWeight: theme.typography.heroTitle.fontWeight,
    lineHeight: theme.typography.heroTitle.lineHeight,
  },
  priceRow: {
    alignItems: 'baseline',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.sm,
  },
  price: {
    color: theme.colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 24,
  },
  originalPrice: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.body.fontSize,
    lineHeight: theme.typography.body.lineHeight,
    textDecorationLine: 'line-through',
  },
  ratingRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.spacing.xs,
    marginTop: theme.spacing.xs,
  },
  ratingText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    lineHeight: theme.typography.caption.lineHeight,
  },
  bookButton: {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.sm,
  },
  bookLabel: {
    color: theme.colors.primaryDark,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.6,
    lineHeight: 20,
  },
  divider: {
    backgroundColor: theme.colors.border,
    height: StyleSheet.hairlineWidth,
    width: '100%',
  },
  body: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
  },
  tagline: {
    color: theme.colors.textPrimary,
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 24,
  },
  description: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.body.fontSize,
    fontWeight: theme.typography.body.fontWeight,
    lineHeight: 22,
    marginTop: theme.spacing.sm,
  },
  includes: {
    marginTop: theme.spacing.xl,
  },
  pressed: {
    opacity: 0.78,
  },
});
