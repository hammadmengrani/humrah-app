import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import { theme } from '@/constants/theme';

export const ReferralCodeScreen = () => {
  const insets = useSafeAreaInsets();
  const [referralCode, setReferralCode] = useState('');

  const handleNext = () => {
    router.replace('/(auth)/profile');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[
        styles.root,
        {
          paddingTop: insets.top + theme.spacing.xxl,
          paddingBottom: insets.bottom + theme.spacing.xl,
        },
      ]}
    >
      <StatusBar style="dark" />

      <View style={styles.content}>
        <View style={styles.emblem}>
          <Text style={styles.emblemEmoji}>🙌</Text>
        </View>

        <Text style={styles.heading}>Enter referral code</Text>
        <Text style={styles.subtitle}>It&apos;s optional, you can skip this</Text>

        <TextField
          autoCapitalize="characters"
          containerStyle={styles.input}
          onChangeText={setReferralCode}
          placeholder="Enter referral code"
          value={referralCode}
        />
      </View>

      <View style={styles.footer}>
        <Button label="Continue" onPress={handleNext} />
        <Pressable
          accessibilityRole="button"
          onPress={handleNext}
          style={({ pressed }) => [styles.skipButton, pressed && styles.pressed]}
        >
          <Text style={styles.skipText}>Skip for now</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: theme.colors.background,
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.xl,
  },
  content: {
    paddingTop: theme.spacing.lg,
  },
  emblem: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.xl,
    height: 76,
    justifyContent: 'center',
    marginBottom: theme.spacing.xl,
    width: 76,
  },
  emblemEmoji: {
    fontSize: 40,
  },
  heading: {
    color: theme.colors.textPrimary,
    fontSize: 22,
    fontWeight: '700',
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    marginTop: 6,
  },
  input: {
    marginTop: theme.spacing.xl,
  },
  footer: {
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  skipButton: {
    paddingVertical: theme.spacing.xs,
  },
  skipText: {
    color: theme.colors.primary,
    fontSize: 15,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.7,
  },
});
