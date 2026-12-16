import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Animated, Image, StyleSheet, Text, View } from 'react-native';

import { theme } from '@/constants/theme';

export const SplashScreenContent = () => {
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(progress, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(progress, {
          toValue: 0,
          duration: 900,
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();
    return () => animation.stop();
  }, [progress]);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.brandBlock}>
        <Image
          accessibilityLabel="Caring Hands House logo"
          resizeMode="contain"
          source={require('../../../../assets/caring-hands-logo.png')}
          style={styles.logo}
        />
        <Text style={styles.tagline}>Home help, made simple.</Text>
      </View>

      <View style={styles.loadingBlock}>
        <View style={styles.progressTrack}>
          <Animated.View
            style={[
              styles.progressDot,
              {
                transform: [
                  {
                    translateX: progress.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-18, 18],
                    }),
                  },
                ],
              },
            ]}
          />
        </View>
        <Text style={styles.loadingLabel}>Getting things ready</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    flex: 1,
    justifyContent: 'center',
  },
  brandBlock: {
    alignItems: 'center',
  },
  logo: {
    aspectRatio: 1,
    maxWidth: 260,
    width: '58%',
  },
  tagline: {
    color: 'rgba(255, 255, 255, 0.86)',
    fontSize: theme.typography.body.fontSize,
    lineHeight: theme.typography.body.lineHeight,
    marginTop: theme.spacing.xs,
  },
  loadingBlock: {
    alignItems: 'center',
    bottom: 72,
    position: 'absolute',
  },
  progressTrack: {
    backgroundColor: 'rgba(255, 255, 255, 0.24)',
    borderRadius: theme.radius.pill,
    height: 6,
    overflow: 'hidden',
    width: 54,
  },
  progressDot: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.radius.pill,
    height: 6,
    width: 18,
  },
  loadingLabel: {
    color: 'rgba(255, 255, 255, 0.82)',
    fontSize: theme.typography.caption.fontSize,
    lineHeight: theme.typography.caption.lineHeight,
    marginTop: theme.spacing.md,
  },
});
