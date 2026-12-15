import { LinearGradient } from 'expo-linear-gradient';
import { ImageBackground, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { theme } from '@/constants/theme';

import { HomeHeader, type HomeHeaderProps } from './HomeHeader';

export interface HomeHeroProps extends HomeHeaderProps {
  style?: StyleProp<ViewStyle>;
}

export const HomeHero = ({ style, ...headerProps }: HomeHeroProps) => {
  return (
    <ImageBackground
      imageStyle={styles.image}
      resizeMode="cover"
      source={require('../../../../assets/images/banner/image.png')}
      style={[styles.container, style]}
    >
      <LinearGradient
        colors={['rgba(10,42,27,0.22)', 'rgba(10,42,27,0.08)', 'rgba(10,42,27,0.68)']}
        locations={[0, 0.48, 1]}
        style={StyleSheet.absoluteFill}
      />
      <HomeHeader {...headerProps} />
      <View style={styles.message}>
        <Text style={styles.eyebrow}>HUMRAH HOME SERVICES</Text>
        <Text style={styles.title}>A little help goes a long way.</Text>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 250,
    justifyContent: 'space-between',
    overflow: 'hidden',
    width: '100%',
  },
  image: {
    height: '100%',
    width: '100%',
  },
  message: {
    paddingBottom: theme.spacing.xl,
    paddingHorizontal: theme.spacing.lg,
  },
  eyebrow: {
    color: 'rgba(255,255,255,0.86)',
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  title: {
    color: theme.colors.white,
    fontSize: theme.typography.heroTitle.fontSize,
    fontWeight: '700',
    lineHeight: theme.typography.heroTitle.lineHeight,
    marginTop: theme.spacing.xs,
    maxWidth: 290,
  },
});