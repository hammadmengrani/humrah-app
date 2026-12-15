import { Text, type TextProps } from 'react-native';

import { theme } from '@/constants/theme';

export interface BrandLogoProps extends TextProps {
  color?: string;
  size?: number;
}

export const BrandLogo = ({
  color = theme.colors.primary,
  size = theme.typography.splashLogo.fontSize,
  style,
  ...props
}: BrandLogoProps) => {
  return (
    <Text
      accessibilityRole="header"
      style={[
        {
          color,
          fontSize: size,
          fontWeight: theme.typography.splashLogo.fontWeight,
          letterSpacing: theme.typography.splashLogo.letterSpacing,
          lineHeight: Math.round(size * 1.2),
          textAlign: 'center',
        },
        style,
      ]}
      {...props}
    >
      Humrah
    </Text>
  );
};
