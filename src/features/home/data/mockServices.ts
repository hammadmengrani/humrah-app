import type { FeaturedPack, HomeService, ServiceDetailItem } from '../types';

export const featuredPacks: FeaturedPack[] = [
  {
    id: 'complete-home-help',
    title: 'Complete Home Help',
    rating: '4.9 (5k)',
    price: 999,
    originalPrice: 1499,
    duration: '1.5 hours',
    image: require('../../../../assets/images/helpers/helper-1.png'),
    detail: {
      tagline: 'Your Whole Home, Handled',
      description:
        'A single visit that covers the rooms you use most. Our team splits the time across dusting, sweeping, mopping, and kitchen or bathroom touch-ups, so your whole home feels reset without booking each task separately.',
      includes: [
        'Dusting and wiping across all main rooms',
        'Sweeping and mopping of open floor areas',
        'Kitchen counters and sink wipe-down',
        'Bathroom surface refresh and sanitizing',
      ],
    },
  },
  {
    id: 'kitchen-living-cleanup',
    title: 'Express Kitchen & Living Cleanup',
    rating: '4.8 (4k)',
    price: 749,
    originalPrice: 1099,
    duration: '1 hour',
    image: require('../../../../assets/images/helpers/helper-4.png'),
    detail: {
      tagline: 'Refresh the Spaces You Live In',
      description:
        'Focused on the two rooms where mess builds fastest, this pack clears dishes, degreases kitchen surfaces, and tidies living-room clutter. It is a fast, practical reset before guests arrive or after a busy week.',
      includes: [
        'Utensil washing, drying, and storage',
        'Stovetop, counter, and backsplash degreasing',
        'Living-room dusting and surface wiping',
        'Floor sweeping and mopping',
      ],
    },
  },
  {
    id: 'fresh-home-pack',
    title: 'Fresh Home Pack',
    rating: '4.9 (3k)',
    price: 1299,
    originalPrice: 1899,
    duration: '2 hours',
    image: require('../../../../assets/images/helpers/helper-6.png'),
    detail: {
      tagline: 'A Complete Fresh-Start Clean',
      description:
        'Our most thorough pack pairs deep kitchen and bathroom care with full-home dusting and floor care. Ideal for move-ins, post-event cleanups, or whenever your home needs a visible, whole-space refresh.',
      includes: [
        'Deep bathroom scrubbing and sanitizing',
        'Kitchen degreasing and appliance wipe-down',
        'Full-home dusting, wiping, and cobweb removal',
        'Sweeping and mopping of every reachable floor',
      ],
    },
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
    detail: {
      tagline: 'Flexible Help, Right When You Need It',
      description:
        'Book a trained Humrah professional by the hour for the tasks that matter most. From moving day to last-minute guests, your helper arrives with the tools and supplies needed to get your home guest-ready, and you only pay for the time you actually use.',
      includes: [
        'A vetted, background-checked professional',
        'Cleaning supplies and equipment included',
        'Flexible 30-minute to 2-hour bookings',
        'Task list confirmed before the visit begins',
      ],
    },
  },
  {
    id: 'packing-unpacking',
    title: 'Packing or Unpacking',
    rating: '4.8 (8k)',
    price: 550,
    originalPrice: 750,
    image: require('../../../../assets/images/helpers/helper-5.png'),
    detail: {
      tagline: 'Move In and Out Without the Stress',
      description:
        'Whether you are shifting to a new home or finally unpacking the last boxes, our packing specialists wrap, label, and organize everything with care. Fragile items get extra protection while everyday essentials are placed exactly where you want them, so your new space feels like home faster.',
      includes: [
        'Careful wrapping and labeling of all items',
        'Fragile and oversized item protection',
        'Room-by-room unpacking and placement',
        'Light debris removal after the job',
      ],
    },
  },
  {
    id: 'bathroom-cleaning',
    title: 'Bathroom Cleaning',
    rating: '4.9 (9k)',
    price: 600,
    originalPrice: 850,
    image: require('../../../../assets/images/helpers/helper-3.png'),
    detail: {
      tagline: 'A Deeper, More Hygienic Clean',
      description:
        'Our bathroom specialists go beyond a quick wipe-down to tackle soap scum, hard-water stains, and hidden grime. Every surface is sanitized with safe, professional-grade products, leaving your bathroom visibly cleaner, fresher, and healthier for the whole family.',
      includes: [
        'Deep scrubbing of tiles, grout, and shower glass',
        'Sanitizing of toilet, sink, and high-touch areas',
        'Descaling of taps, fixtures, and hard-water spots',
        'Mirror polishing and floor mopping',
      ],
    },
  },
  {
    id: 'dusting-wiping',
    title: 'Dusting & Wiping',
    rating: '4.8 (7k)',
    price: 400,
    originalPrice: 600,
    image: require('../../../../assets/images/helpers/helper-1.png'),
    detail: {
      tagline: 'Every Surface, Spotless',
      description:
        'Dust settles everywhere, from ceiling fans to skirting boards. Our team works top to bottom to remove dust and fingerprints from furniture, shelves, electronics, and décor, using microfiber cloths and gentle products that protect your finishes while lifting away allergens.',
      includes: [
        'Dusting of furniture, shelves, and décor',
        'Wiping of switches, handles, and railings',
        'Ceiling fan, vent, and cobweb removal',
        'Streak-free glass and mirror cleaning',
      ],
    },
  },
  {
    id: 'sweeping-mopping',
    title: 'Sweeping & Mopping',
    rating: '4.9 (10k)',
    price: 450,
    originalPrice: 650,
    image: require('../../../../assets/images/helpers/helper-4.png'),
    detail: {
      tagline: 'Clean Floors, Room After Room',
      description:
        'We sweep and mop every reachable corner of your home, lifting dirt, crumbs, and sticky spots without leaving excess water behind. Hard floors are finished with the right product for the material, while reachable rugs and edges are tidied for a fresh, walkable finish.',
      includes: [
        'Sweeping and vacuuming of all open floor areas',
        'Mopping with material-safe floor cleaners',
        'Edge, corner, and under-furniture reach cleanup',
        'Quick-dry finish to prevent streaks',
      ],
    },
  },
  {
    id: 'utensils-kitchen',
    title: 'Utensils & Kitchen',
    rating: '4.8 (6k)',
    price: 500,
    originalPrice: 700,
    image: require('../../../../assets/images/helpers/helper-6.png'),
    detail: {
      tagline: 'A Kitchen That Feels Brand New',
      description:
        'From a sink full of dishes to greasy stovetops, our kitchen crew restores order to the busiest room in your home. Utensils are washed, dried, and put away while counters, appliances, and the sink are degreased and sanitized for a fresh, food-safe space.',
      includes: [
        'Washing, drying, and storing utensils',
        'Degreasing of stovetop, counters, and backsplash',
        'Sink scrubbing and drain-area cleanup',
        'Appliance exterior wipe-down and floor mopping',
      ],
    },
  },
];

export const getServiceDetailById = (
  serviceId?: string,
): ServiceDetailItem | undefined => {
  if (!serviceId) {
    return undefined;
  }

  return (
    homeServices.find((service) => service.id === serviceId) ??
    featuredPacks.find((pack) => pack.id === serviceId)
  );
};

export const isFeaturedPackId = (itemId?: string): boolean => {
  if (!itemId) {
    return false;
  }

  return featuredPacks.some((pack) => pack.id === itemId);
};
