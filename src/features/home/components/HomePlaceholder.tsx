import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandLogo } from '@/components/ui/BrandLogo';
import { Button } from '@/components/ui/Button';
import { theme } from '@/constants/theme';

export const HomePlaceholder = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.content}>
        <BrandLogo size={theme.typography.heroLogo.fontSize} />
        <Text style={styles.title}>Welcome to Humrah</Text>
        <Text style={styles.subtitle}>
          You are browsing as a guest. Log in anytime to book trusted home help.
        </Text>
      </View>
      <Button
        label="Log in"
        onPress={() => router.replace('/(auth)/login')}
        style={styles.button}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.background,
    flex: 1,
    paddingHorizontal: theme.spacing.xl,
  },
  content: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.screenTitle.fontSize,
    fontWeight: theme.typography.screenTitle.fontWeight,
    lineHeight: theme.typography.screenTitle.lineHeight,
    marginTop: theme.spacing.lg,
    textAlign: 'center',
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.body.fontSize,
    fontWeight: theme.typography.body.fontWeight,
    lineHeight: theme.typography.body.lineHeight,
    marginTop: theme.spacing.sm,
    textAlign: 'center',
  },
  button: {
    marginBottom: theme.spacing.xl,
  },
});
