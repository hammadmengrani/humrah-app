import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BrandLogo } from '@/components/ui/BrandLogo';
import { theme } from '@/constants/theme';

export interface AuthHeroHeaderProps {
  onSkipLogin: () => void;
  skipLabel?: string;
  tagline?: string;
  style?: StyleProp<ViewStyle>;
}

export const AuthHeroHeader = ({
  onSkipLogin,
  skipLabel = 'Skip login',
  tagline = 'Get Home Help\nin Minutes!',
  style,
}: AuthHeroHeaderProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top + theme.spacing.md },
        style,
      ]}
    >
      <View style={styles.topRow}>
        <Pressable
          accessibilityLabel={skipLabel}
          accessibilityRole="button"
          hitSlop={8}
          onPress={onSkipLogin}
          style={({ pressed }) => [styles.pill, pressed ? styles.pillPressed : null]}
        >
          <Text style={styles.pillLabel}>{skipLabel}</Text>
        </Pressable>
      </View>

      <BrandLogo
        color={theme.colors.white}
        size={theme.typography.heroLogo.fontSize}
        style={styles.brand}
      />

      <Text style={styles.tagline}>{tagline}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.primary,
    paddingBottom: theme.spacing.xxxl + theme.spacing.xxl,
    paddingHorizontal: theme.spacing.lg,
  },
  topRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    minHeight: 34,
  },
  pill: {
    backgroundColor: theme.colors.skipPill,
    borderRadius: theme.radius.pill,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  pillPressed: {
    opacity: 0.75,
  },
  pillLabel: {
    color: theme.colors.white,
    fontSize: theme.typography.pill.fontSize,
    fontWeight: theme.typography.pill.fontWeight,
    lineHeight: theme.typography.pill.lineHeight,
  },
  brand: {
    marginTop: theme.spacing.xl,
  },
  tagline: {
    color: theme.colors.white,
    fontSize: theme.typography.heroTitle.fontSize,
    fontWeight: theme.typography.heroTitle.fontWeight,
    lineHeight: theme.typography.heroTitle.lineHeight,
    marginTop: theme.spacing.sm,
    textAlign: 'center',
  },
});
