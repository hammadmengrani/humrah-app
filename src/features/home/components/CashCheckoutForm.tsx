import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { Checkbox } from '@/components/ui/Checkbox';
import { TextField } from '@/components/ui/TextField';
import { theme } from '@/constants/theme';

export interface CashCheckoutFormProps {
  amount: number;
  note: string;
  onNoteChange: (note: string) => void;
  onValidChange: (isValid: boolean) => void;
  style?: StyleProp<ViewStyle>;
}

export const CashCheckoutForm = ({
  amount,
  note,
  onNoteChange,
  onValidChange,
  style,
}: CashCheckoutFormProps) => {
  const [confirmed, setConfirmed] = useState(false);

  const handleToggle = (checked: boolean) => {
    setConfirmed(checked);
    onValidChange(checked);
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.infoCard}>
        <View style={styles.iconWrap}>
          <Ionicons color={theme.colors.primary} name="cash-outline" size={22} />
        </View>
        <View style={styles.infoCopy}>
          <Text style={styles.infoTitle}>Pay after service completion</Text>
          <Text style={styles.infoText}>
            Pay Rs. {amount.toLocaleString('en-PK')} directly to your Humrah helper in cash or local bank transfer once the job is done.
          </Text>
        </View>
      </View>

      <Checkbox
        checked={confirmed}
        label={`I confirm I will pay Rs. ${amount.toLocaleString('en-PK')} upon completion`}
        onCheckedChange={handleToggle}
      />

      <TextField
        label="Optional note for helper"
        multiline
        numberOfLines={3}
        onChangeText={onNoteChange}
        placeholder="Gate code, floor number, or change preference..."
        value={note}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.lg,
  },
  infoCard: {
    alignItems: 'flex-start',
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: theme.spacing.md,
    padding: theme.spacing.lg,
  },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderRadius: theme.radius.sm,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  infoCopy: {
    flex: 1,
    gap: theme.spacing.xs,
  },
  infoTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.body.fontSize,
    fontWeight: '700',
  },
  infoText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.body.fontSize,
    lineHeight: theme.typography.body.lineHeight,
  },
});
