import { GalleryItem, HennaProduct, ServicePackage } from '../types';

export const IMAGES = {
  heroBridal: '/src/assets/images/hero_bridal_mehendi_1797499225804.jpg',
  arabicFloral: '/src/assets/images/gallery_arabic_floral_1797499226739.jpg',
  mandalaMinimal: '/src/assets/images/gallery_mandala_minimal_1797499227540.jpg',
  bridalFeet: '/src/assets/images/gallery_bridal_feet_1797499226909.jpg',
  organicCones: '/src/assets/images/product_organic_cones_1797499228349.jpg',
  aftercareOil: '/src/assets/images/product_aftercare_oil_1797499225566.jpg',
} as const;

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'pkg-royal-bridal',
    title: 'Royal Heritage Bridal Suite',
    category: 'Bridal',
    price: 18500,
    duration: '5.5 – 6.5 Hours',
    coverage: 'Elbow-length front & back hands + mid-calf feet',
    description:
      'Syeda’s signature bespoke bridal composition crafted with triple-sifted Sojat henna, custom portrait/name motifs, architectural jharokha domes, and lotus jaal.',
    highlights: [
      'Custom pre-bridal design consultation with Syeda',
      'Complimentary Eucalyptus-Clove stain sealant & aftercare kit',
      '100% chemical-free, freshly milled organic paste',
    ],
    image: IMAGES.heroBridal,
    featured: true,
  },
  {
    id: 'pkg-classic-bridal',
    title: 'Classic Mahogany Bridal',
    category: 'Bridal',
    price: 12500,
    duration: '4 – 4.5 Hours',
    coverage: 'Forearm-length hands + ankle-length feet',
    description:
      'Balanced traditional paisley, peacock medallions, and fine honeycomb checkwork designed for deep, photo-ready mahogany stains across all wedding ceremonies.',
    highlights: [
      'Freshly rolled organic bridal cones mixed 24 hours prior',
      'Includes groom’s hidden initials & wedding date motif',
      'Detailed lemon-sugar sealing & stain care guide',
    ],
    image: IMAGES.bridalFeet,
  },
  {
    id: 'pkg-nikah-minimal',
    title: 'Modern Nikah & Mandala Bridal',
    category: 'Bridal',
    price: 9500,
    duration: '2.5 – 3 Hours',
    coverage: 'Wrist-to-mid-forearm + delicate ankle cuffs',
    description:
      'Breathable negative-space florals, symmetrical lotus mandalas, and fine finger filigree crafted for intimate Nikah ceremonies and contemporary brides.',
    highlights: [
      'High-contrast negative space framing',
      'Quick-dry artisan paste with lavender-eucalyptus aroma',
      'Ideal for minimalist ivory or sky-blue bridal ensembles',
    ],
    image: IMAGES.mandalaMinimal,
    featured: true,
  },
  {
    id: 'pkg-sangeet-indo-arabic',
    title: 'Engagement & Indo-Arabic Signature',
    category: 'Engagement & Sangeet',
    price: 5500,
    duration: '1.5 – 2 Hours',
    coverage: 'Mid-forearm front & back flowing floral trail',
    description:
      'Sweeping shaded rose vines, delicate leafy trails, and bold outlining tailored for engagement rings, sangeet nights, and reception portraits.',
    highlights: [
      'Accentuates engagement rings with delicate finger lace',
      'Rich shaded petals for dimensional depth',
      'Zero synthetic black dye — pure natural dark brown tone',
    ],
    image: IMAGES.arabicFloral,
  },
  {
    id: 'pkg-guest-troupe',
    title: 'Sangeet & Family Guest Troupe',
    category: 'Festive & Guests',
    price: 6800,
    duration: '3 Hours (2 Senior Artists)',
    coverage: 'Up to 18 guests (single-side palms & wrists)',
    description:
      'Dedicated team trained personally by Syeda for over a decade, delivering clean, swift Arabic trails, mandalas, and festive bangles for wedding guests.',
    highlights: [
      'Consistent quality supervised by studio lead',
      'Curated guest lookbook with 20 fast-apply motifs',
      'Flexible hourly extensions available on site',
    ],
    image: IMAGES.arabicFloral,
  },
  {
    id: 'pkg-festive-eid-karwa',
    title: 'Eid, Diwali & Karwa Chauth Luxury',
    category: 'Festive & Guests',
    price: 3200,
    duration: '60 – 75 Minutes',
    coverage: 'Both hands front & back up to wrist/mid-arm',
    description:
      'Festive crescent florals, delicate jaali cuffs, and rich dark-stain organic henna prepared fresh for holiday celebrations and family gatherings.',
    highlights: [
      'Rich dark stain peaking within 36 hours',
      'Skin-safe for expectant mothers and children',
      'Includes 1 complimentary aftercare oil vial',
    ],
    image: IMAGES.mandalaMinimal,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-rajasthani-heritage',
    title: 'Jharokha & Peacock Bridal Narrative',
    category: 'Rajasthani Bridal',
    image: IMAGES.heroBridal,
    stainTone: 'Deep Espresso Mahogany',
    applicationTime: '5.5 Hours',
    notes:
      'Intricate architectural archways paired with micro-checkered jaali sleeves and hidden initials along the ring finger.',
  },
  {
    id: 'gal-indo-arabic-vine',
    title: 'Flowing Indo-Arabic Rose Trail',
    category: 'Arabic & Indo-Arabic',
    image: IMAGES.arabicFloral,
    stainTone: 'Warm Roasted Chestnut',
    applicationTime: '1.5 Hours',
    notes:
      'Sweeping botanical shading across the wrist bone with airy negative space to highlight bangles and engagement rings.',
  },
  {
    id: 'gal-lotus-symmetry',
    title: 'Twin-Palm Lotus Mandala',
    category: 'Mandala & Minimal',
    image: IMAGES.mandalaMinimal,
    stainTone: 'Rich Dark Cocoa',
    applicationTime: '2 Hours',
    notes:
      'Mirror-symmetrical lotus petals that bloom into a single unified flower when both palms are brought together.',
  },
  {
    id: 'gal-silver-payal-feet',
    title: 'Payal-Framed Bridal Feet',
    category: 'Feet & Ankle',
    image: IMAGES.bridalFeet,
    stainTone: 'Deep Mahogany Brown',
    applicationTime: '2.5 Hours',
    notes:
      'Custom ankle cuffs calibrated to sit just beneath traditional silver anklets, transitioning into fine paisley toe-rings.',
  },
  {
    id: 'gal-svg-peacock-jaal',
    title: 'Mughal Jaali & Lotus Study',
    category: 'Rajasthani Bridal',
    motifType: 'peacock-jaal',
    stainTone: 'Deep Espresso',
    applicationTime: '4.5 Hours',
    notes:
      'Architectural lattice study balancing dense fine-line fill with crisp scalloped borders for high photographic clarity.',
  },
  {
    id: 'gal-svg-dome-jharokha',
    title: 'Royal Palace Jharokha Motif',
    category: 'Rajasthani Bridal',
    motifType: 'dome-jharokha',
    stainTone: 'Aged Walnut Brown',
    applicationTime: '5 Hours',
    notes:
      'Inspired by 18th-century sandstone arches, ideal as the centerpiece on bridal forearms.',
  },
  {
    id: 'gal-svg-paisley-vine',
    title: 'Khaleeji Paisley Cascade',
    category: 'Arabic & Indo-Arabic',
    motifType: 'paisley-vine',
    stainTone: 'Rich Chestnut',
    applicationTime: '60 Minutes',
    notes:
      'Bold contour strokes contrasted with feather-light internal curls for modern sangeet celebrations.',
  },
  {
    id: 'gal-svg-sacred-mandala',
    title: 'Sunburst Wrist Mandala',
    category: 'Mandala & Minimal',
    motifType: 'lotus-mandala',
    stainTone: 'Dark Cinnamon Brown',
    applicationTime: '45 Minutes',
    notes:
      'Delicate central rosette framed by dotted scallops and minimal fingertip caps.',
  },
];

export const HENNA_PRODUCTS: HennaProduct[] = [
  {
    id: 'prod-bridal-cones',
    title: 'Fresh Organic Bridal Henna Cones',
    category: 'Henna Cones',
    description:
      'Hand-rolled in fine cellophane with precision 0.4mm tips. Mixed from 2026 harvest triple-sifted Sojat henna leaves, pure essential oils, and organic sugar—zero PPD or synthetic dyes.',
    ingredients: '100% Sojat Lawsonia inermis, Cajeput & Eucalyptus oils, Cane Sugar, Filtered Water',
    shelfLife: '7 days refrigerated · 6 months frozen',
    image: IMAGES.organicCones,
    featured: true,
    variants: [
      { label: 'Pack of 6 Cones (25g each)', price: 690 },
      { label: 'Pack of 12 Cones (Bridal Box)', price: 1290 },
      { label: 'Pack of 24 Cones (Event Pack)', price: 2400 },
    ],
  },
  {
    id: 'prod-aftercare-duo',
    title: 'Clove & Eucalyptus Aftercare Duo',
    category: 'Aftercare',
    description:
      'Our studio’s 25-year secret to a dark, velvety stain. Apply the warming oil before scraping off dry paste and lock in moisture daily with our shea-beeswax soothing balm.',
    ingredients: 'Cold-pressed Sesame Oil, Madagascar Clove Bud, Eucalyptus Globulus, Raw Shea Butter',
    shelfLife: '12 months cool dry storage',
    image: IMAGES.aftercareOil,
    featured: true,
    variants: [
      { label: '30ml Oil + 30g Balm Duo', price: 850 },
      { label: '30ml Aftercare Oil Only', price: 480 },
      { label: '30g Soothing Stain Balm Only', price: 450 },
    ],
  },
  {
    id: 'prod-artist-practice-cones',
    title: 'Fine-Tip Artist & Practice Cones',
    category: 'Henna Cones',
    description:
      'Silky-smooth paste sifted four times through micro-silk mesh so the flow never clogs during intricate jaali work, mandalas, or student practice sessions.',
    ingredients: '4x Silk-Sifted Sojat Henna, Lavender Essential Oil, Organic Demerara Sugar',
    shelfLife: '6 months frozen',
    image: IMAGES.organicCones,
    variants: [
      { label: 'Pack of 10 Practice Cones', price: 890 },
      { label: 'Pack of 20 Studio Cones', price: 1650 },
    ],
  },
  {
    id: 'prod-complete-bridal-kit',
    title: 'Syeda Complete Bridal Mehendi Kit',
    category: 'Bridal Kits',
    description:
      'Everything required for an intimate home bridal or festive mehendi ceremony: freshly rolled bridal cones, lemon-sugar sealant mist, aftercare oil, balm, and care cards.',
    ingredients: 'Organic Henna Cones, Lemon-Rose Sealant, Clove Aftercare Oil, Shea Balm',
    shelfLife: 'Frozen cones 6 months · Oils 12 months',
    image: IMAGES.aftercareOil,
    featured: true,
    variants: [
      { label: 'Classic Kit (8 Cones + Full Aftercare)', price: 1650 },
      { label: 'Grand Kit (16 Cones + Full Aftercare)', price: 2650 },
    ],
  },
];

export const CLIENT_TESTIMONIALS = [
  {
    id: 'test-1',
    client: 'Amina Fatima Siddiqui',
    role: 'Bride · Hyderabad Wedding',
    quote:
      'Syeda ji designed my full bridal mehendi with our family mosque dome hidden on my forearm. Even before my Barat, the stain turned a deep espresso mahogany and stayed vibrant for nearly two weeks.',
  },
  {
    id: 'test-2',
    client: 'Meera & Kavya Deshmukh',
    role: 'Sangeet Host · 28 Guests',
    quote:
      'Her team arrived early, worked calmly through 28 family hands in under four hours, and every single cone smelled pure and herbal—not a hint of harsh chemical dye.',
  },
  {
    id: 'test-3',
    client: 'Ruksar Begum',
    role: 'Henna Artist & Cone Subscriber',
    quote:
      'After trying dozens of suppliers, Syeda’s triple-sifted Sojat cones are unmatched. The consistency glides effortlessly for micro-jaali work and my brides always ask how the stain gets so dark.',
  },
];
