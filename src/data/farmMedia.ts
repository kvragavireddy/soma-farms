export const CONTACT_PHONE = '+91 8919353114';
export const CONTACT_TEL = 'tel:+918919353114';
export const MAPS_LINK = 'https://share.google/0V6Fhs6qcmm4CILHt';

const asset = (file: string) => `./assets/aistudio/${file}`;

// Angled wider stone wall logo shot for a bright, naturally zoomed-out hero
export const HERO_WALL_LOGO_IMAGE = asset(
  'WhatsApp_Image_2026-12-08_at_7.20.32_AM__2__a80ca260.jpeg'
);

export const CELEBRITY_VIDEO_URL = asset(
  'WhatsApp_Video_2026-12-07_at_5.45.26_PM_8e935174.mp4'
);

// Continuous walking clip range (in seconds) for GIF-style loop
export const CELEBRITY_WALK_LOOP = {
  startSec: 35.5,
  endSec: 45.2,
};

export interface EssentialPoint {
  label: string;
  detail: string;
}

export const ESSENTIAL_POINTS: EssentialPoint[] = [
  {
    label: 'Safety',
    detail: 'Safe for women and children with around-the-clock security.',
  },
  {
    label: 'Access',
    detail: 'Easy to reach, 15 minutes from Auto Nagar.',
  },
  {
    label: 'Privacy',
    detail: 'Reserved exclusively for one group at a time.',
  },
];

export interface FarmSpace {
  id: string;
  title: string;
  note: string;
  image: string;
}

export const FARM_SPACES: FarmSpace[] = [
  {
    id: 'pool',
    title: 'Swimming Pool',
    note: 'Private poolside courtyard beside the main veranda.',
    image: asset('WhatsApp_Image_2026-12-08_at_7.20.03_AM__1__2ebca35e.jpeg'),
  },
  {
    id: 'rain-shower',
    title: 'Rain Shower',
    note: 'Open-air circular stone deck for refreshing water play.',
    image: asset('WhatsApp_Image_2026-12-08_at_7.20.08_AM__2__ffd772dc.jpeg'),
  },
  {
    id: 'basketball',
    title: 'Basketball Court',
    note: 'Floodlit outdoor court surrounded by palm trees.',
    image: asset('WhatsApp_Image_2026-12-08_at_7.20.22_AM__1__df3541a3.jpeg'),
  },
  {
    id: 'garden',
    title: 'Garden & Pond',
    note: 'Green lawns, shaded pergolas, blooms, and still water.',
    image: asset('WhatsApp_Image_2026-12-08_at_7.18.31_AM_e307c4d2.jpeg'),
  },
  {
    id: 'fire-pit',
    title: 'Fire Pit',
    note: 'Sculpted sunken fire pit and outdoor gathering circle.',
    image: asset('WhatsApp_Image_2026-12-08_at_7.20.03_AM_bda315be.jpeg'),
  },
  {
    id: 'interiors',
    title: 'Farmhouse Interiors',
    note: 'Airy living lounge, open dining hall, and sunlit terraces.',
    image: asset('WhatsApp_Image_2026-12-08_at_7.18.27_AM__2__a7388110.jpeg'),
  },
];

export const COCONUT_FEATURE_IMAGES = [
  {
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.01_AM_204e7792.jpeg'),
    alt: 'Fresh green coconuts growing on Soma Farms dwarf palms',
  },
  {
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.24_AM__2__212247fe.jpeg'),
    alt: 'Harvest-ready coconut clusters on the farm',
  },
  {
    src: asset('WhatsApp_Image_2026-12-08_at_7.17.59_AM_8fe52d18.jpeg'),
    alt: 'Orchard banana bunch grown on the estate',
  },
];

export interface NearbyPlace {
  name: string;
  tag: string;
}

export const NEARBY_PLACES: NearbyPlace[] = [
  { name: 'Ahobilam', tag: 'Nallamala forest shrine' },
  { name: 'Yaganti', tag: 'Historic cave temple' },
  { name: 'Srisailam', tag: 'Jyotirlinga hill town' },
  { name: 'Mahanandi', tag: 'Natural spring temple' },
  { name: 'Belum Caves', tag: 'Underground limestone caverns' },
];

export interface FaqEntry {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqEntry[] = [
  {
    question: 'Is it pet friendly?',
    answer: 'Yes, pets are welcome on the property.',
  },
  {
    question: 'What about food?',
    answer: 'Guests are requested to bring their own food.',
  },
  {
    question: 'Will the entire property be available?',
    answer: 'Yes. The entire property is yours, including 2 rooms inside the house with extra beds.',
  },
  {
    question: 'How many people can come?',
    answer: '20–50 people for small stays and gatherings.',
  },
  {
    question: 'Will we get an agricultural experience?',
    answer: 'Yes, you can walk through our coconut groves and fruit orchards.',
  },
  {
    question: 'Can we purchase agricultural products?',
    answer: 'Yes, farm-grown coconuts and seasonal farm produce are available for sale.',
  },
  {
    question: 'Is late checkout and early check-in possible?',
    answer: 'Yes, possible upon negotiation.',
  },
];

export type GalleryCategory =
  | 'All'
  | 'Farm & Grounds'
  | 'Rooms'
  | 'Coconuts & Orchard';

export interface GalleryPhoto {
  id: string;
  src: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Farm & Grounds',
  'Rooms',
  'Coconuts & Orchard',
];

/**
 * Complete registry of all 55 real photographs provided for Soma Farms.
 * Logo & exterior, pool & activities, and garden & views are blended under "Farm & Grounds".
 */
export const ALL_GALLERY_PHOTOS: GalleryPhoto[] = [
  // Farm & Grounds (33 — mixed exterior, logo, pool, activities, garden & views)
  {
    id: 'p-01',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.31_AM__2__5ee9fe66.jpeg'),
    caption: 'Soma Farms stone wall entrance',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-15',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.03_AM__1__2ebca35e.jpeg'),
    caption: 'Swimming pool and farmhouse veranda',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-23',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.31_AM_e307c4d2.jpeg'),
    caption: 'Garden lawn and basketball court view',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-17',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.03_AM_bda315be.jpeg'),
    caption: 'Sunken circular fire pit',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-19',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.08_AM__2__ffd772dc.jpeg'),
    caption: 'Circular stone rain shower deck',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-21',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.22_AM__1__df3541a3.jpeg'),
    caption: 'Outdoor floodlit basketball court',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-04',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.13_AM_541624b3.jpeg'),
    caption: 'Farmhouse front elevation',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-20',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.09_AM_e6d44068.jpeg'),
    caption: 'Open-air circular seating pavilion',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-48',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.08_AM_43fa9e8a.jpeg'),
    caption: 'Sunset over the pond and palms',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-02',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.29_AM__1__0f9953db.jpeg'),
    caption: 'Soma Farms logo detail',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-49',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.11_AM_8df0a988.jpeg'),
    caption: 'Granite boulder garden pathway',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-16',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.04_AM_58630406.jpeg'),
    caption: 'Pool deck and stone feature wall',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-05',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.24_AM__1__00784ff9.jpeg'),
    caption: 'Driveway and farmhouse side view',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-53',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.34_AM_1309d03b.jpeg'),
    caption: 'Bougainvillea pergola arch',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-24',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.05_AM_568f58f9.jpeg'),
    caption: 'Farm water pond at sunrise',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-06',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.25_AM__1__7c924af9.jpeg'),
    caption: 'Morning light along the stone path',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-18',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.39_AM_48aa5497.jpeg'),
    caption: 'Elevated view of pool, shower deck, and pavilion',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-50',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.33_AM_513ce919.jpeg'),
    caption: 'Garden lawn and granite rocks',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-07',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.26_AM__1__ca056244.jpeg'),
    caption: 'Pergola-framed arrival walkway',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-25',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.08_AM__1__e10d319a.jpeg'),
    caption: 'Palm reflections on the pond',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-03',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.32_AM__2__a80ca260.jpeg'),
    caption: 'Entrance wall and greenery',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-22',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.30_AM__1__6b1f5fb4.jpeg'),
    caption: 'Lawn leading to basketball court',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-51',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.34_AM__1__5f49da75.jpeg'),
    caption: 'Red garden blooms',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-08',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.29_AM_b80ee801.jpeg'),
    caption: 'Arched frames at dusk',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-10',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.37_AM__1__9a62fc8c.jpeg'),
    caption: 'Patterned upper terrace',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-52',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.34_AM__2__7df2a2c3.jpeg'),
    caption: 'White flowering shrub',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-09',
    src: asset('WhatsApp_Image_2026-12-08_at_7.20.33_AM__1__3bdb2fae.jpeg'),
    caption: 'Upper veranda overlooking courtyard',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-11',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.39_AM__1__e6c89318.jpeg'),
    caption: 'Sunrise from the terrace',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-54',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.27_AM__1__2d618190.jpeg'),
    caption: 'Flowers beside natural boulders',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-12',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.40_AM__1__b2e41e32.jpeg'),
    caption: 'Terrace canopy tree at dawn',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-55',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.30_AM_94149b4b.jpeg'),
    caption: 'Pink bougainvillea trellis',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-13',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.31_AM__1__61510df2.jpeg'),
    caption: 'Wide balcony panorama across grounds',
    category: 'Farm & Grounds',
  },
  {
    id: 'p-14',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.31_AM__2__eae02f0b.jpeg'),
    caption: 'Terrace panorama over pool and pond',
    category: 'Farm & Grounds',
  },

  // Rooms (5)
  {
    id: 'p-26',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.27_AM__2__a7388110.jpeg'),
    caption: 'Living room lounge',
    category: 'Rooms',
  },
  {
    id: 'p-27',
    src: asset('WhatsApp_Image_2026-12-08_at_7.19.58_AM_e9f77643.jpeg'),
    caption: 'Sunlit dining and living hall',
    category: 'Rooms',
  },
  {
    id: 'p-28',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.41_AM_26b0cae6.jpeg'),
    caption: 'Staircase landing and extra beds',
    category: 'Rooms',
  },
  {
    id: 'p-29',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.41_AM__1__99b3cf65.jpeg'),
    caption: 'Bedroom one',
    category: 'Rooms',
  },
  {
    id: 'p-30',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.28_AM__1__eaa3fc9f.jpeg'),
    caption: 'Bedroom two with palm views',
    category: 'Rooms',
  },

  // Coconuts & Orchard (17)
  {
    id: 'p-31',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.01_AM_204e7792.jpeg'),
    caption: 'Farm-grown green coconuts',
    category: 'Coconuts & Orchard',
  },
  {
    id: 'p-32',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.24_AM__2__212247fe.jpeg'),
    caption: 'Low-bearing coconut palm',
    category: 'Coconuts & Orchard',
  },
  {
    id: 'p-33',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.36_AM_6cec747f.jpeg'),
    caption: 'Coconut plantation from balcony',
    category: 'Coconuts & Orchard',
  },
  {
    id: 'p-34',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.37_AM_686eeaf9.jpeg'),
    caption: 'Rows of coconut palms',
    category: 'Coconuts & Orchard',
  },
  {
    id: 'p-35',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.35_AM__1__5f2cd858.jpeg'),
    caption: 'Lush green palm canopy',
    category: 'Coconuts & Orchard',
  },
  {
    id: 'p-36',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.35_AM_453456de.jpeg'),
    caption: 'Dawn panorama over the coconut grove',
    category: 'Coconuts & Orchard',
  },
  {
    id: 'p-37',
    src: asset('WhatsApp_Image_2026-12-08_at_7.17.59_AM__1__d08be1c2.jpeg'),
    caption: 'Banana grove at sunrise',
    category: 'Coconuts & Orchard',
  },
  {
    id: 'p-38',
    src: asset('WhatsApp_Image_2026-12-08_at_7.17.59_AM__2__2fa4121d.jpeg'),
    caption: 'Young banana plantation',
    category: 'Coconuts & Orchard',
  },
  {
    id: 'p-39',
    src: asset('WhatsApp_Image_2026-12-08_at_7.17.59_AM_8fe52d18.jpeg'),
    caption: 'Fresh green banana bunch',
    category: 'Coconuts & Orchard',
  },
  {
    id: 'p-40',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.07_AM_cf8ee567.jpeg'),
    caption: 'Flowering mango tree',
    category: 'Coconuts & Orchard',
  },
  {
    id: 'p-41',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.08_AM_7daecc56.jpeg'),
    caption: 'Mango blossoms among palms',
    category: 'Coconuts & Orchard',
  },
  {
    id: 'p-42',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.09_AM_2b93724b.jpeg'),
    caption: 'Fruit-laden jujube branch',
    category: 'Coconuts & Orchard',
  },
  {
    id: 'p-43',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.11_AM_9cd55b21.jpeg'),
    caption: 'Fresh green jujube fruit',
    category: 'Coconuts & Orchard',
  },
  {
    id: 'p-44',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.23_AM_d87ea3f9.jpeg'),
    caption: 'Orchard foliage',
    category: 'Coconuts & Orchard',
  },
  {
    id: 'p-45',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.25_AM__2__2927fe59.jpeg'),
    caption: 'Ripe red mulberries',
    category: 'Coconuts & Orchard',
  },
  {
    id: 'p-46',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.25_AM_75eb01bb.jpeg'),
    caption: 'Farm-grown sapota fruit',
    category: 'Coconuts & Orchard',
  },
  {
    id: 'p-47',
    src: asset('WhatsApp_Image_2026-12-08_at_7.18.27_AM_9e3324d9.jpeg'),
    caption: 'Orchard trees in morning glow',
    category: 'Coconuts & Orchard',
  },
];
