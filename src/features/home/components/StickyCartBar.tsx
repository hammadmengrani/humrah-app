import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { theme } from '@/constants/theme';

import type { ServiceDetailItem } from '../types';

export interface StickyCartBarProps {
  items: ServiceDetailItem[];
  onGoToCart: () => void;
  onRemoveItem: (serviceId: string) => void;
  style?: StyleProp<ViewStyle>;
}

export const StickyCartBar = ({
  items,
  onGoToCart,
  onRemoveItem,
  style,
}: StickyCartBarProps) => {
  const insets = useSafeAreaInsets();
  const [drawerOpen, setDrawerOpen] = useState(false);

  if (items.length === 0) {
    return null;
  }

  const countLabel = `${items.length} ${items.length === 1 ? 'service' : 'services'}`;

  return (
    <>
      <View style={[styles.bar, style]}>
        <Pressable
          accessibilityLabel={`View ${countLabel} in cart`}
          accessibilityRole="button"
          onPress={() => setDrawerOpen(true)}
          style={({ pressed }) => [styles.summaryTrigger, pressed && styles.pressed]}
        >
          <View style={styles.iconCircle}>
            <Ionicons color={theme.colors.primaryDark} name="bag-handle" size={16} />
          </View>
          <Text style={styles.countText}>{countLabel}</Text>
          <Ionicons color={theme.colors.textSecondary} name="chevron-up" size={16} />
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={onGoToCart}
          style={({ pressed }) => [styles.goButton, pressed && styles.pressed]}
        >
          <Text style={styles.goText}>Go to cart</Text>
        </Pressable>
      </View>

      <Modal
        animationType="slide"
        onRequestClose={() => setDrawerOpen(false)}
        transparent
        visible={drawerOpen}
      >
        <View style={styles.backdrop}>
          <Pressable
            accessibilityLabel="Close cart preview"
            onPress={() => setDrawerOpen(false)}
            style={styles.backdropDismiss}
          />
          <View
            style={[
              styles.sheet,
              { paddingBottom: Math.max(insets.bottom, theme.spacing.lg) },
            ]}
          >
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Selected Services ({items.length})</Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => setDrawerOpen(false)}
                style={({ pressed }) => [styles.closeBtn, pressed && styles.pressed]}
              >
                <Text style={styles.closeText}>Close</Text>
              </Pressable>
            </View>

            <ScrollView
              contentContainerStyle={styles.sheetList}
              showsVerticalScrollIndicator={false}
            >
              {items.map((item) => (
                <View key={item.id} style={styles.sheetRow}>
                  <View style={styles.sheetCopy}>
                    <Text numberOfLines={1} style={styles.sheetItemTitle}>
                      {item.title}
                    </Text>
                    <Text style={styles.sheetItemPrice}>
                      Rs. {item.price.toLocaleString('en-PK')}
                      {item.duration ? ` • ${item.duration}` : ' / hr'}
                    </Text>
                  </View>
                  <Pressable
                    accessibilityLabel={`Remove ${item.title}`}
                    accessibilityRole="button"
                    onPress={() => {
                      onRemoveItem(item.id);
                      if (items.length <= 1) {
                        setDrawerOpen(false);
                      }
                    }}
                    style={({ pressed }) => [
                      styles.removeBtn,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Ionicons color={theme.colors.danger} name="trash-outline" size={18} />
                  </Pressable>
                </View>
              ))}
            </ScrollView>

            <View style={styles.sheetFooter}>
              <Button
                label="Go to cart"
                onPress={() => {
                  setDrawerOpen(false);
                  onGoToCart();
                }}
              />
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  bar: {
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    elevation: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.sm,
    marginHorizontal: theme.spacing.lg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    shadowColor: theme.colors.shadow,
    shadowOffset: { height: 2, width: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  summaryTrigger: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
  },
  iconCircle: {
    alignItems: 'center',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.pill,
    height: 30,
    justifyContent: 'center',
    width: 30,
  },
  countText: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.body.fontSize,
    fontWeight: '700',
  },
  goButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
  },
  goText: {
    color: theme.colors.white,
    fontSize: theme.typography.body.fontSize,
    fontWeight: '700',
  },
  backdrop: {
    backgroundColor: theme.colors.skipPill,
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdropDismiss: {
    flex: 1,
  },
  sheet: {
    backgroundColor: theme.colors.white,
    borderTopLeftRadius: theme.radius.xl,
    borderTopRightRadius: theme.radius.xl,
    maxHeight: '70%',
    paddingTop: theme.spacing.lg,
  },
  sheetHeader: {
    alignItems: 'center',
    borderBottomColor: theme.colors.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
  },
  sheetTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.screenTitle.fontSize,
    fontWeight: '700',
  },
  closeBtn: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
  },
  closeText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
  },
  sheetList: {
    gap: theme.spacing.sm,
    padding: theme.spacing.lg,
  },
  sheetRow: {
    alignItems: 'center',
    backgroundColor: theme.colors.inputBackground,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: theme.spacing.md,
  },
  sheetCopy: {
    flex: 1,
    gap: 2,
    paddingRight: theme.spacing.md,
  },
  sheetItemTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.body.fontSize,
    fontWeight: '700',
  },
  sheetItemPrice: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.caption.fontSize,
  },
  removeBtn: {
    padding: theme.spacing.xs,
  },
  sheetFooter: {
    borderTopColor: theme.colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
  },
  pressed: {
    opacity: 0.8,
  },
});
