import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { theme } from '@/constants/theme';

import { featuredPacks, homeServices } from '../data/mockServices';
import { FeaturedPacksSection } from './FeaturedPacksSection';
import { HomeHero } from './HomeHero';
import { QuickActionCards } from './QuickActionCards';
import { ServicesGridSection } from './ServicesGridSection';

export const HomeScreen = () => {
  const [addedIds, setAddedIds] = useState<Set<string>>(() => new Set());

  const toggleAdded = (itemId: string) => {
    setAddedIds((current) => {
      const next = new Set(current);

      if (next.has(itemId)) {
        next.delete(itemId);
      } else {
        next.add(itemId);
      }

      return next;
    });
  };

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
          onInstantPress={() => router.push('/(app)/(booking)/instant-service')}
          onSchedulePress={() => router.push('/(app)/bookings')}
          style={styles.quickActions}
        />
        <FeaturedPacksSection
          addedPackIds={addedIds}
          onTogglePack={toggleAdded}
          packs={featuredPacks}
          style={styles.featured}
        />
        <ServicesGridSection
          addedServiceIds={addedIds}
          onToggleService={toggleAdded}
          services={homeServices}
          style={styles.services}
        />
        <View style={styles.bottomSpace} />
      </ScrollView>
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