import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { theme } from '@/constants/theme';

import { paymentMethodOptions, walletProviders } from '../data/paymentOptions';
import type {
  PaymentMethodId,
  PaymentSelection,
  WalletProviderId,
} from '../types';
import { PaymentMethodCard } from './PaymentMethodCard';

export interface PaymentOptionsScreenProps {
  amount: number;
  onBack: () => void;
  onCouponPress: () => void;
  onProceedToPay: (selection: PaymentSelection) => void;
  style?: StyleProp<ViewStyle>;
}

export const PaymentOptionsScreen = ({
  amount,
  onBack,
  onCouponPress,
  onProceedToPay,
  style,
}: PaymentOptionsScreenProps) => {
  const insets = useSafeAreaInsets();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodId | null>(
    null,
  );
  const [selectedWalletId, setSelectedWalletId] = useState<WalletProviderId>(
    walletProviders[0].id,
  );
  const selectedWallet =
    walletProviders.find((wallet) => wallet.id === selectedWalletId) ??
    walletProviders[0];
  const selectedMethodOption = paymentMethodOptions.find(
    (option) => option.id === selectedMethod,
  );
  const selectedMethodLabel =
    selectedMethod === 'wallet'
      ? selectedWallet.label
      : selectedMethodOption?.title ?? '';

  const handleWalletPress = (walletId: WalletProviderId) => {
    setSelectedWalletId(walletId);
    setSelectedMethod('wallet');
  };

  return (
    <SafeAreaView edges={[]} style={[styles.root, style]}>
      <StatusBar style="dark" />
      <ScreenHeader
        onBack={onBack}
        subtitle={`To Pay: Rs. ${amount.toLocaleString('en-PK')}`}
        title="Payment Options"
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          accessibilityLabel="View coupons"
          accessibilityRole="button"
          onPress={onCouponPress}
          style={({ pressed }) => [styles.couponRow, pressed && styles.pressed]}
        >
          <View style={styles.couponIcon}>
            <Ionicons
              color={theme.colors.textPrimary}
              name="pricetag-outline"
              size={18}
            />
          </View>
          <Text style={styles.couponText}>Coupons available</Text>
          <Ionicons
            color={theme.colors.textSecondary}
            name="chevron-forward"
            size={18}
          />
        </Pressable>

        <View style={styles.sections}>
          {paymentMethodOptions.map((option) => (
            <View key={option.id} style={styles.section}>
              <Text style={styles.sectionLabel}>{option.sectionLabel}</Text>
              <PaymentMethodCard
                iconName={option.iconName}
                onPress={() => setSelectedMethod(option.id)}
                selected={selectedMethod === option.id}
                subtitle={option.subtitle}
                title={option.title}
              >
                {option.id === 'wallet' ? (
                  <View style={styles.walletRow}>
                    {walletProviders.map((wallet) => {
                      const isWalletSelected =
                        selectedMethod === 'wallet' &&
                        selectedWalletId === wallet.id;

                      return (
                        <Pressable
                          key={wallet.id}
                          accessibilityLabel={`Pay with ${wallet.label}`}
                          accessibilityRole="radio"
                          accessibilityState={{ selected: isWalletSelected }}
                          onPress={() => handleWalletPress(wallet.id)}
                          style={({ pressed }) => [
                            styles.walletChip,
                            isWalletSelected && styles.selectedWalletChip,
                            pressed && styles.pressed,
                          ]}
                        >
                          <View
                            style={[
                              styles.walletIcon,
                              isWalletSelected && styles.selectedWalletIcon,
                            ]}
                          >
                            <Ionicons
                              color={
                                isWalletSelected
                                  ? theme.colors.white
                                  : theme.colors.primary
                              }
                              name={wallet.iconName}
                              size={15}
                            />
                          </View>
                          <Text
                            style={[
                              styles.walletLabel,
                              isWalletSelected && styles.selectedWalletLabel,
                            ]}
                          >
                            {wallet.label}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                ) : option.previewNote && selectedMethod === option.id ? (
                  <Text style={styles.previewNote}>{option.previewNote}</Text>
                ) : null}
              </PaymentMethodCard>
            </View>
          ))}
        </View>
      </ScrollView>

      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom, theme.spacing.md) },
        ]}
      >
        <Button
          disabled={!selectedMethod}
          label="Proceed to pay"
          onPress={() => {
            if (selectedMethod) {
              onProceedToPay({
                methodId: selectedMethod,
                providerId: selectedMethod === 'wallet' ? selectedWalletId : undefined,
                label: selectedMethodLabel,
              });
            }
          }}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: theme.colors.background,
    flex: 1,
  },
  content: {
    gap: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
  },
  couponRow: {
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: theme.spacing.sm,
    minHeight: 54,
    paddingHorizontal: theme.spacing.md,
  },
  couponIcon: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.sm,
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
  couponText: {
    color: theme.colors.textPrimary,
    flex: 1,
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
  },
  sections: {
    gap: theme.spacing.xl,
  },
  section: {
    gap: theme.spacing.sm,
  },
  sectionLabel: {
    color: theme.colors.textSecondary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  walletRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  walletChip: {
    alignItems: 'center',
    backgroundColor: theme.colors.inputBackground,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    flexDirection: 'row',
    gap: theme.spacing.xs,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
  },
  selectedWalletChip: {
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.primary,
  },
  walletIcon: {
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderRadius: theme.radius.pill,
    height: 22,
    justifyContent: 'center',
    width: 22,
  },
  selectedWalletIcon: {
    backgroundColor: theme.colors.primary,
  },
  walletLabel: {
    color: theme.colors.textPrimary,
    fontSize: 11,
    fontWeight: '600',
  },
  selectedWalletLabel: {
    color: theme.colors.primaryDark,
  },
  previewNote: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
    lineHeight: theme.typography.caption.lineHeight,
  },
  pressed: {
    opacity: 0.82,
  },
  footer: {
    backgroundColor: theme.colors.white,
    borderTopColor: theme.colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
  },
});
