import type { FeaturedPack, HomeService } from '../types';

export const featuredPacks: FeaturedPack[] = [
  {
    id: 'complete-home-help',
    title: 'Complete Home Help',
    price: 999,
    duration: '1.5 hours',
    image: require('../../../../assets/images/helpers/helper-1.png'),
  },
  {
    id: 'kitchen-living-cleanup',
    title: 'Express Kitchen & Living Cleanup',
    price: 749,
    duration: '1 hour',
    image: require('../../../../assets/images/helpers/helper-4.png'),
  },
  {
    id: 'fresh-home-pack',
    title: 'Fresh Home Pack',
    price: 1299,
    duration: '2 hours',
    image: require('../../../../assets/images/helpers/helper-6.png'),
  },
];

export const homeServices: HomeService[] = [
  {
    id: 'hourly-service',
    title: 'Hourly Service',
    rating: '4.9 (12k)',
    price: 450,
    originalPrice: 700,
    image: require('../../../../assets/images/helpers/helper-2.png'),
  },
  {
    id: 'packing-unpacking',
    title: 'Packing or Unpacking',
    rating: '4.8 (8k)',
    price: 550,
    originalPrice: 750,
    image: require('../../../../assets/images/helpers/helper-5.png'),
  },
  {
    id: 'bathroom-cleaning',
    title: 'Bathroom Cleaning',
    rating: '4.9 (9k)',
    price: 600,
    originalPrice: 850,
    image: require('../../../../assets/images/helpers/helper-3.png'),
  },
  {
    id: 'dusting-wiping',
    title: 'Dusting & Wiping',
    rating: '4.8 (7k)',
    price: 400,
    originalPrice: 600,
    image: require('../../../../assets/images/helpers/helper-1.png'),
  },
  {
    id: 'sweeping-mopping',
    title: 'Sweeping & Mopping',
    rating: '4.9 (10k)',
    price: 450,
    originalPrice: 650,
    image: require('../../../../assets/images/helpers/helper-4.png'),
  },
  {
    id: 'utensils-kitchen',
    title: 'Utensils & Kitchen',
    rating: '4.8 (6k)',
    price: 500,
    originalPrice: 700,
    image: require('../../../../assets/images/helpers/helper-6.png'),
  },
];