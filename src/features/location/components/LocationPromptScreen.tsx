import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { theme } from '@/constants/theme';

export const LocationPromptScreen = () => {
  const insets = useSafeAreaInsets();

  const handleUseCurrentLocation = () => {
    router.push({
      pathname: '/(auth)/address',
      params: { mode: 'current' },
    });
  };

  const handleEnterManually = () => {
    router.push({
      pathname: '/(auth)/address',
      params: { mode: 'manual' },
    });
  };

  return (
    <View
      style={[
        styles.root,
        {
          paddingTop: insets.top + theme.spacing.xxl,
          paddingBottom: insets.bottom + theme.spacing.xl,
        },
      ]}
    >
      <StatusBar style="dark" />

      <View style={styles.header}>
        <Text style={styles.heading}>What&apos;s your location?</Text>
        <Text style={styles.subtitle}>
          We need your location to show you our serviceable hubs.
        </Text>
      </View>

      <View style={styles.illustrationCard}>
        <Image
          resizeMode="contain"
          source={require('../../../../assets/images/location-hubs.jpg')}
          style={styles.illustration}
        />
      </View>

      <View style={styles.footer}>
        <Button
          label="⌖  Use current location"
          onPress={handleUseCurrentLocation}
        />
        <Pressable
          accessibilityRole="button"
          onPress={handleEnterManually}
          style={({ pressed }) => [styles.manualButton, pressed && styles.pressed]}
        >
          <Text style={styles.manualText}>Enter location manually</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: '#F3F4F6',
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.xl,
  },
  header: {
    paddingTop: theme.spacing.md,
  },
  heading: {
    color: theme.colors.textPrimary,
    fontSize: 22,
    fontWeight: '700',
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 6,
  },
  illustrationCard: {
    alignItems: 'center',
    alignSelf: 'center',
    height: 300,
    justifyContent: 'center',
    width: '100%',
  },
  illustration: {
    borderRadius: theme.radius.xl,
    height: '100%',
    width: '100%',
  },
  footer: {
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  manualButton: {
    paddingVertical: theme.spacing.xs,
  },
  manualText: {
    color: theme.colors.primary,
    fontSize: 15,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.7,
  },
});
