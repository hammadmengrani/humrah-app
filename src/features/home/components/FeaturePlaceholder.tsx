import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { theme } from '@/constants/theme';

export interface FeaturePlaceholderProps {
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  style?: StyleProp<ViewStyle>;
  title: string;
}

export const FeaturePlaceholder = ({
  description,
  icon,
  style,
  title,
}: FeaturePlaceholderProps) => {
  return (
    <SafeAreaView edges={['top']} style={[styles.container, style]}>
      <View style={styles.content}>
        <View style={styles.iconWrap}>
          <Ionicons color={theme.colors.primary} name={icon} size={30} />
        </View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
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
});