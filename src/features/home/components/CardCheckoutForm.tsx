import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { TextField } from '@/components/ui/TextField';
import { theme } from '@/constants/theme';

export interface CardCheckoutFormProps {
  onCardSummaryChange: (lastFour: string) => void;
  onValidChange: (isValid: boolean) => void;
  style?: StyleProp<ViewStyle>;
}

const formatCardDigits = (digits: string): string =>
  digits.replace(/(.{4})/g, '$1 ').trim();

const formatDisplayCardNumber = (digits: string): string => {
  const padded = digits.padEnd(16, '•');
  return `${padded.slice(0, 4)}  ${padded.slice(4, 8)}  ${padded.slice(8, 12)}  ${padded.slice(12, 16)}`;
};

const detectCardBrand = (digits: string): string => {
  if (digits.startsWith('4')) {
    return 'VISA';
  }
  if (digits.startsWith('5')) {
    return 'MASTERCARD';
  }
  return 'PAYPAK';
};

export const CardCheckoutForm = ({
  onCardSummaryChange,
  onValidChange,
  style,
}: CardCheckoutFormProps) => {
  const [cardDigits, setCardDigits] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [holderName, setHolderName] = useState('');

  const validateAll = (
    nextDigits: string,
    nextExpiry: string,
    nextCvv: string,
    nextName: string,
  ) => {
    const validDigits = nextDigits.length === 16;
    const validExpiry = /^\d{2}\/\d{2}$/.test(nextExpiry);
    const validCvv = nextCvv.length >= 3 && nextCvv.length <= 4;
    const validName = nextName.trim().length >= 2;
    onValidChange(validDigits && validExpiry && validCvv && validName);
    onCardSummaryChange(nextDigits.slice(-4));
  };

  const handleCardChange = (text: string) => {
    const cleaned = text.replace(/[^0-9]/g, '').slice(0, 16);
    setCardDigits(cleaned);
    validateAll(cleaned, expiry, cvv, holderName);
  };

  const handleExpiryChange = (text: string) => {
    const digits = text.replace(/[^0-9]/g, '').slice(0, 4);
    const formatted =
      digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    setExpiry(formatted);
    validateAll(cardDigits, formatted, cvv, holderName);
  };

  const handleCvvChange = (text: string) => {
    const cleaned = text.replace(/[^0-9]/g, '').slice(0, 4);
    setCvv(cleaned);
    validateAll(cardDigits, expiry, cleaned, holderName);
  };

  const handleNameChange = (text: string) => {
    setHolderName(text);
    validateAll(cardDigits, expiry, cvv, text);
  };

  const handleFillDemo = () => {
    const demoDigits = '4242424242424242';
    const demoExpiry = '08/29';
    const demoCvv = '424';
    const demoName = 'Hammad Khan';
    setCardDigits(demoDigits);
    setExpiry(demoExpiry);
    setCvv(demoCvv);
    setHolderName(demoName);
    validateAll(demoDigits, demoExpiry, demoCvv, demoName);
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.virtualCard}>
        <View style={styles.cardTopRow}>
          <Ionicons color={theme.colors.white} name="card" size={24} />
          <Text style={styles.brandBadge}>{detectCardBrand(cardDigits)}</Text>
        </View>
        <Text style={styles.cardNumberPreview}>
          {formatDisplayCardNumber(cardDigits)}
        </Text>
        <View style={styles.cardBottomRow}>
          <View style={styles.cardMetaBlock}>
            <Text style={styles.cardMetaLabel}>CARDHOLDER</Text>
            <Text numberOfLines={1} style={styles.cardMetaValue}>
              {holderName.trim() ? holderName.toUpperCase() : 'YOUR NAME'}
            </Text>
          </View>
          <View style={styles.cardExpiryBlock}>
            <Text style={styles.cardMetaLabel}>EXPIRES</Text>
            <Text style={styles.cardMetaValue}>{expiry || 'MM/YY'}</Text>
          </View>
        </View>
      </View>

      <View style={styles.demoRow}>
        <Text style={styles.formHeading}>Card details</Text>
        <Pressable
          accessibilityRole="button"
          onPress={handleFillDemo}
          style={({ pressed }) => [styles.quickChip, pressed && styles.pressed]}
        >
          <Text style={styles.quickChipText}>Fill demo card</Text>
        </Pressable>
      </View>

      <TextField
        keyboardType="number-pad"
        label="Card number"
        maxLength={19}
        onChangeText={handleCardChange}
        placeholder="4242 4242 4242 4242"
        value={formatCardDigits(cardDigits)}
      />

      <View style={styles.splitRow}>
        <TextField
          containerStyle={styles.halfField}
          keyboardType="number-pad"
          label="Expiry"
          maxLength={5}
          onChangeText={handleExpiryChange}
          placeholder="MM/YY"
          value={expiry}
        />
        <TextField
          containerStyle={styles.halfField}
          keyboardType="number-pad"
          label="CVV"
          maxLength={4}
          onChangeText={handleCvvChange}
          placeholder="123"
          secureTextEntry
          value={cvv}
        />
      </View>

      <TextField
        autoCapitalize="words"
        label="Cardholder name"
        onChangeText={handleNameChange}
        placeholder="Name on card"
        value={holderName}
      />

      <Text style={styles.previewNote}>
        Demo card form only — do not enter real bank or card details.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.md,
  },
  virtualCard: {
    backgroundColor: theme.colors.primaryDark,
    borderRadius: theme.radius.lg,
    gap: theme.spacing.lg,
    padding: theme.spacing.xl,
  },
  cardTopRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  brandBadge: {
    color: theme.colors.primarySoft,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  cardNumberPreview: {
    color: theme.colors.white,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  cardBottomRow: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
  },
  cardMetaBlock: {
    flex: 1,
  },
  cardExpiryBlock: {
    alignItems: 'flex-end',
  },
  cardMetaLabel: {
    color: theme.colors.primarySoft,
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.8,
  },
  cardMetaValue: {
    color: theme.colors.white,
    fontSize: theme.typography.body.fontSize,
    fontWeight: '700',
    marginTop: 2,
  },
  demoRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.spacing.xs,
  },
  formHeading: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.input.fontSize,
    fontWeight: '700',
  },
  quickChip: {
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.pill,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
  },
  quickChipText: {
    color: theme.colors.primaryDark,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '700',
  },
  splitRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  halfField: {
    flex: 1,
  },
  previewNote: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.8,
  },
});
