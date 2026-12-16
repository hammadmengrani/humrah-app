import type { TextStyle } from 'react-native';

export const colors = {
  primary: '#16A34A',
  primaryDark: '#15803D',
  primarySoft: '#DCFCE7',
  skipPill: 'rgba(0, 0, 0, 0.28)',
  background: '#FFFFFF',
  surface: '#FFFFFF',
  white: '#FFFFFF',
  textPrimary: '#111827',
  textSecondary: '#6B7280',
  ratingStar: '#E5A100',
  border: '#E5E7EB',
  inputBackground: '#F9FAFB',
  disabledBackground: '#D1D5DB',
  disabledText: '#FFFFFF',
  danger: '#DC2626',
  dangerSoft: '#FEE2E2',
  warning: '#D97706',
  warningSoft: '#FEF3C7',
  shadow: '#111827',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 40,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;

export const typography = {
  splashLogo: {
    fontSize: 40,
    fontWeight: '800',
    letterSpacing: -0.8,
    lineHeight: 48,
  },
  heroLogo: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.4,
    lineHeight: 34,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 30,
  },
  screenTitle: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 26,
  },
  input: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 22,
  },
  button: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
  },
  body: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 18,
  },
  pill: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  },
} satisfies Record<string, TextStyle>;

export const theme = {
  colors,
  spacing,
  radius,
  typography,
} as const;
