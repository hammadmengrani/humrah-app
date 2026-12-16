import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

import type { HomeService } from '../types';
import { ServiceCard } from './ServiceCard';

export interface ServicesGridSectionProps {
  addedServiceIds: ReadonlySet<string>;
  onServicePress?: (serviceId: string) => void;
  onToggleService: (serviceId: string) => void;
  services: HomeService[];
  style?: StyleProp<ViewStyle>;
}

export const ServicesGridSection = ({
  addedServiceIds,
  onServicePress,
  onToggleService,
  services,
  style,
}: ServicesGridSectionProps) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.heading}>
        <View style={styles.copy}>
          <Text style={styles.title}>All house help services</Text>
          <Text style={styles.subtitle}>Schedule & book for later</Text>
        </View>
        <Text style={styles.seeAll}>Explore</Text>
      </View>
      <View style={styles.grid}>
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            isAdded={addedServiceIds.has(service.id)}
            onAdd={onToggleService}
            onPress={onServicePress}
            service={service}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: theme.spacing.lg,
    width: '100%',
  },
  heading: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  copy: {
    flex: 1,
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.screenTitle.fontSize,
    fontWeight: '700',
    lineHeight: theme.typography.screenTitle.lineHeight,
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    lineHeight: theme.typography.caption.lineHeight,
    marginTop: 2,
  },
  seeAll: {
    color: theme.colors.primaryDark,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '700',
    marginLeft: theme.spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
});