import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { theme } from '@/constants/theme';

export interface ServiceDetailFallbackProps {
  onBack: () => void;
  style?: StyleProp<ViewStyle>;
}

export const ServiceDetailFallback = ({
  onBack,
  style,
}: ServiceDetailFallbackProps) => {
  return (
    <SafeAreaView edges={['top', 'bottom']} style={[styles.container, style]}>
      <View style={styles.content}>
        <View style={styles.iconWrap}>
          <Ionicons
            color={theme.colors.primary}
            name="alert-circle-outline"
            size={30}
          />
        </View>
        <Text style={styles.title}>Service not found</Text>
        <Text style={styles.description}>
          We could not find this service in the Humrah catalogue. Please go back
          and choose another one.
        </Text>
        <Button label="Go Back" onPress={onBack} style={styles.action} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.background,
    flex: 1,
  },
  content: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.xxl,
  },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.xl,
    height: 72,
    justifyContent: 'center',
    width: 72,
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.heroTitle.fontSize,
    fontWeight: '700',
    lineHeight: theme.typography.heroTitle.lineHeight,
    marginTop: theme.spacing.lg,
    textAlign: 'center',
  },
  description: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.body.fontSize,
    lineHeight: theme.typography.body.lineHeight,
    marginTop: theme.spacing.sm,
    maxWidth: 280,
    textAlign: 'center',
  },
  action: {
    marginTop: theme.spacing.xl,
    maxWidth: 220,
  },
});
