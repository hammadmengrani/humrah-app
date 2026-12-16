import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { theme } from '@/constants/theme';

import { staticCustomerDetails } from '../data/instantBooking';
import {
  featuredPacks,
  getServiceDetailById,
  homeServices,
} from '../data/mockServices';
import { useCart } from '../hooks/useCart';
import { FeaturedPacksSection } from './FeaturedPacksSection';
import { HomeHero } from './HomeHero';
import { QuickActionCards } from './QuickActionCards';
import { ServicesGridSection } from './ServicesGridSection';
import { StickyCartBar } from './StickyCartBar';

export const HomeScreen = () => {
  const { addedIds, removeItem, toggleItem } = useCart();
  const cartItems = Array.from(addedIds).flatMap((id) => {
    const item = getServiceDetailById(id);
    return item ? [item] : [];
  });

  return (
    <SafeAreaView edges={['bottom']} style={styles.safeArea}>
      <StatusBar style="light" />
      <ScrollView
        bounces={false}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <HomeHero
          onAddressPress={() => router.push('/(auth)/address')}
          onProfilePress={() => router.push('/(auth)/profile')}
          onRewardsPress={() => router.push('/(auth)/referral')}
        />
        <QuickActionCards
          onInstantPress={() =>
            router.push({
              pathname: '/(app)/(booking)/instant-service',
              params: { mode: 'instant' },
            })
          }
          onSchedulePress={() =>
            router.push({
              pathname: '/(app)/(booking)/instant-service',
              params: { mode: 'scheduled' },
            })
          }
          style={styles.quickActions}
        />
        <FeaturedPacksSection
          addedPackIds={addedIds}
          onPackPress={(packId) =>
            router.push({
              pathname: '/(app)/(booking)/service-detail',
              params: { kind: 'pack', serviceId: packId },
            })
          }
          onTogglePack={toggleItem}
          packs={featuredPacks}
          style={styles.featured}
        />
        <ServicesGridSection
          addedServiceIds={addedIds}
          onServicePress={(serviceId) =>
            router.push({
              pathname: '/(app)/(booking)/service-detail',
              params: { kind: 'service', serviceId },
            })
          }
          onToggleService={toggleItem}
          services={homeServices}
          style={styles.services}
        />
        <View style={styles.bottomSpace} />
      </ScrollView>
      <StickyCartBar
        items={cartItems}
        onGoToCart={() =>
          router.push({
            pathname: '/(app)/(booking)/booking-details',
            params: {
              address: staticCustomerDetails.address,
              bookingMode: 'instant',
              day: 'Today',
              durationMinutes: '60',
              slot: 'As soon as possible',
            },
          })
        }
        onRemoveItem={removeItem}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: theme.colors.background,
    flex: 1,
  },
  content: {
    paddingBottom: theme.spacing.lg,
  },
  quickActions: {
    marginTop: -theme.spacing.xl,
    zIndex: 1,
  },
  featured: {
    marginTop: theme.spacing.xl,
  },
  services: {
    marginTop: theme.spacing.xl,
  },
  bottomSpace: {
    height: theme.spacing.md,
  },
});