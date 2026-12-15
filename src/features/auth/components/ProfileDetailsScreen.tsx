import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import { theme } from '@/constants/theme';

export const ProfileDetailsScreen = () => {
  const insets = useSafeAreaInsets();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');

  const isValid = firstName.trim().length > 0;

  const handleConfirm = () => {
    if (!isValid) {
      return;
    }
    router.replace('/(auth)/location');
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

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>
          Help us <Text style={styles.headingAccent}>know you</Text> better
        </Text>

        <View style={styles.form}>
          <TextField
            autoCapitalize="words"
            label="First name"
            onChangeText={setFirstName}
            placeholder="First name"
            value={firstName}
          />
          <TextField
            autoCapitalize="words"
            onChangeText={setLastName}
            placeholder="Last name (optional)"
            value={lastName}
          />
          <TextField
            autoCapitalize="none"
            keyboardType="email-address"
            onChangeText={setEmail}
            placeholder="Email (optional)"
            value={email}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          disabled={!isValid}
          label="Confirm details"
          onPress={handleConfirm}
        />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: theme.colors.background,
    flex: 1,
    paddingHorizontal: theme.spacing.xl,
  },
  scrollContent: {
    paddingTop: theme.spacing.md,
  },
  heading: {
    color: theme.colors.textPrimary,
    fontSize: 22,
    fontWeight: '700',
  },
  headingAccent: {
    color: theme.colors.primary,
  },
  form: {
    gap: theme.spacing.md,
    marginTop: theme.spacing.xl,
  },
  footer: {
    paddingTop: theme.spacing.md,
  },
});
