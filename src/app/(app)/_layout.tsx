import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { theme } from '@/constants/theme';
import { BookingsProvider } from '@/features/home/hooks/useBookings';
import { CartProvider } from '@/features/home/hooks/useCart';

export default function AppLayout() {
  const insets = useSafeAreaInsets();

  return (
    <BookingsProvider>
      <CartProvider>
        <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.textSecondary,
          tabBarLabelStyle: styles.label,
          tabBarStyle: [
            styles.tabBar,
            {
              height: 58 + insets.bottom,
              paddingBottom: Math.max(insets.bottom, theme.spacing.xs),
            },
          ],
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                color={focused ? theme.colors.primary : theme.colors.textSecondary}
                name={focused ? 'home' : 'home-outline'}
                size={size}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="bookings"
          options={{
            title: 'Bookings',
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                color={focused ? theme.colors.primary : theme.colors.textSecondary}
                name={focused ? 'calendar' : 'calendar-outline'}
                size={size}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="money"
          options={{
            title: 'Money',
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                color={focused ? theme.colors.primary : theme.colors.textSecondary}
                name={focused ? 'wallet' : 'wallet-outline'}
                size={size}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="(booking)"
          options={{
            href: null,
            tabBarStyle: { display: 'none' },
          }}
        />
        </Tabs>
      </CartProvider>
    </BookingsProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: theme.colors.white,
    borderTopColor: theme.colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: theme.spacing.sm,
  },
  label: {
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
  },
});
