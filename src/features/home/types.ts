import type { ImageSourcePropType } from 'react-native';

export interface FeaturedPack {
  id: string;
  title: string;
  price: number;
  duration: string;
  image: ImageSourcePropType;
}

export interface HomeService {
  id: string;
  title: string;
  rating: string;
  price: number;
  originalPrice: number;
  image: ImageSourcePropType;
}