import { Ionicons } from '@expo/vector-icons';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { theme } from '@/constants/theme';

import type { HomeService } from '../types';

export interface ServiceCardProps {
  isAdded: boolean;
  onAdd: (serviceId: string) => void;
  onPress?: (serviceId: string) => void;
  service: HomeService;
  style?: StyleProp<ViewStyle>;
}

export const ServiceCard = ({
  isAdded,
  onAdd,
  onPress,
  service,
  style,
}: ServiceCardProps) => {
  return (
    <Pressable
      accessibilityLabel={`View ${service.title} details`}
      accessibilityRole="button"
      onPress={onPress ? () => onPress(service.id) : undefined}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.cardPressed,
        style,
      ]}
    >
      <View style={styles.photoWrap}>
        <Image resizeMode="cover" source={service.image} style={styles.photo} />
        <View style={styles.rating}>
          <Ionicons color={theme.colors.ratingStar} name="star" size={10} />
          <Text numberOfLines={1} style={styles.ratingText}>{service.rating}</Text>
        </View>
        <Pressable
          accessibilityLabel={`${isAdded ? 'Remove' : 'Add'} ${service.title}`}
          accessibilityRole="button"
          accessibilityState={{ selected: isAdded }}
          onPress={() => onAdd(service.id)}
          style={({ pressed }) => [
            styles.addButton,
            isAdded && styles.addedButton,
            pressed && styles.pressed,
          ]}
        >
          <Ionicons
            color={isAdded ? theme.colors.white : theme.colors.primary}
            name={isAdded ? 'checkmark' : 'add'}
            size={18}
          />
        </Pressable>
      </View>
      <Text numberOfLines={2} style={styles.title}>{service.title}</Text>
      <View style={styles.priceRow}>
        <Text numberOfLines={1} style={styles.price}>
          Rs. {service.price.toLocaleString('en-PK')}
        </Text>
        <Text numberOfLines={1} style={styles.originalPrice}>
          Rs. {service.originalPrice.toLocaleString('en-PK')}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    flexBasis: '30%',
    flexGrow: 1,
    minWidth: 0,
    padding: theme.spacing.xs,
  },
  photoWrap: {
    aspectRatio: 1,
    borderRadius: theme.radius.sm,
    overflow: 'hidden',
    position: 'relative',
    width: '100%',
  },
  photo: {
    height: '100%',
    width: '100%',
  },
  rating: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: theme.radius.pill,
    flexDirection: 'row',
    gap: 2,
    left: 4,
    maxWidth: '90%',
    paddingHorizontal: 5,
    paddingVertical: 3,
    position: 'absolute',
    top: 4,
  },
  ratingText: {
    color: theme.colors.textPrimary,
    fontSize: 8,
    fontWeight: '700',
  },
  addButton: {
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.primary,
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    bottom: 4,
    height: 28,
    justifyContent: 'center',
    position: 'absolute',
    right: 4,
    width: 28,
  },
  addedButton: {
    backgroundColor: theme.colors.primary,
  },
  cardPressed: {
    opacity: 0.92,
  },
  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.93 }],
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
    lineHeight: 16,
    marginTop: theme.spacing.xs,
    minHeight: 32,
  },
  priceRow: {
    alignItems: 'baseline',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginTop: 2,
  },
  price: {
    color: theme.colors.textPrimary,
    fontSize: 11,
    fontWeight: '800',
  },
  originalPrice: {
    color: theme.colors.textSecondary,
    fontSize: 9,
    textDecorationLine: 'line-through',
  },
});