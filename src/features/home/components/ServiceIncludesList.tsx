import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View, type StyleProp, type ViewProps, type ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

export interface ServiceIncludesListProps extends ViewProps {
  items: string[];
  style?: StyleProp<ViewStyle>;
  title: string;
}

export const ServiceIncludesList = ({
  items,
  style,
  title,
  ...props
}: ServiceIncludesListProps) => {
  return (
    <View style={[styles.container, style]} {...props}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.list}>
        {items.map((item) => (
          <View key={item} style={styles.row}>
            <Ionicons color={theme.colors.primary} name="checkmark-circle" size={21} />
            <Text style={styles.item}>{item}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 24,
  },
  list: {
    gap: theme.spacing.md,
    marginTop: theme.spacing.md,
  },
  row: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  item: {
    color: theme.colors.textPrimary,
    flex: 1,
    fontSize: theme.typography.body.fontSize,
    fontWeight: theme.typography.body.fontWeight,
    lineHeight: 20,
  },
});
