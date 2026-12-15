import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  type LayoutChangeEvent,
  StyleSheet,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { theme } from '@/constants/theme';

type HelperSlide = { image: ImageSourcePropType; title: string };

const slides: HelperSlide[] = [
  {
    image: require('../../../../assets/images/helpers/helper-1.png'),
    title: 'Window cleaning',
  },
  {
    image: require('../../../../assets/images/helpers/helper-2.png'),
    title: 'Home organizing',
  },
  {
    image: require('../../../../assets/images/helpers/helper-3.png'),
    title: 'Kitchen help',
  },
  {
    image: require('../../../../assets/images/helpers/helper-4.png'),
    title: 'Home maintenance',
  },
  {
    image: require('../../../../assets/images/helpers/helper-5.png'),
    title: 'Fresh linens',
  },
  {
    image: require('../../../../assets/images/helpers/helper-6.png'),
    title: 'Everyday cleaning',
  },
];

const FLOW_DURATION_MS = 18000;
const ROW_GAP = theme.spacing.sm;

export interface HelperCollageProps {
  style?: StyleProp<ViewStyle>;
}

interface FlowingImageRowProps {
  direction: 'left' | 'right';
  images: HelperSlide[];
  tileWidth: number;
}

const FlowingImageRow = ({
  direction,
  images,
  tileWidth,
}: FlowingImageRowProps) => {
  const period = tileWidth * images.length + ROW_GAP * images.length;
  const translateX = useRef(
    new Animated.Value(direction === 'left' ? 0 : -period),
  ).current;

  useEffect(() => {
    if (tileWidth === 0) {
      return;
    }

    translateX.setValue(direction === 'left' ? 0 : -period);
    const animation = Animated.loop(
      Animated.timing(translateX, {
        toValue: direction === 'left' ? -period : 0,
        duration: FLOW_DURATION_MS,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    animation.start();

    return () => animation.stop();
  }, [direction, period, tileWidth, translateX]);

  return (
    <View style={styles.rowViewport}>
      <Animated.View
        style={[styles.track, { transform: [{ translateX }] }]}
      >
        {[...images, ...images].map((slide, index) => (
          <Image
            key={`${slide.title}-${index}`}
            accessible={index < images.length}
            accessibilityLabel={slide.title}
            resizeMode="cover"
            source={slide.image}
            style={[styles.tile, { width: tileWidth }]}
          />
        ))}
      </Animated.View>
    </View>
  );
};

export const HelperCollage = ({ style }: HelperCollageProps) => {
  const [rowWidth, setRowWidth] = useState(0);
  const tileWidth = Math.max(0, (rowWidth - ROW_GAP * 2) / 3);

  const handleLayout = (event: LayoutChangeEvent) => {
    setRowWidth(event.nativeEvent.layout.width);
  };

  return (
    <View style={[styles.container, style]}>
      <View onLayout={handleLayout} style={styles.grid}>
        {rowWidth > 0 && (
          <>
            <FlowingImageRow
              direction="left"
              images={slides.slice(0, 3)}
              tileWidth={tileWidth}
            />
            <FlowingImageRow
              direction="right"
              images={slides.slice(3, 6)}
              tileWidth={tileWidth}
            />
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: theme.spacing.lg,
  },
  grid: {
    overflow: 'hidden',
    width: '100%',
    gap: ROW_GAP,
  },
  rowViewport: {
    height: 86,
    overflow: 'hidden',
    width: '100%',
  },
  track: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  tile: {
    backgroundColor: theme.colors.inputBackground,
    borderColor: theme.colors.white,
    borderRadius: theme.radius.md,
    borderWidth: 2,
    elevation: 5,
    flexBasis: '30%',
    flexGrow: 1,
    height: 86,
    overflow: 'hidden',
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
  },
});
