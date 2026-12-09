export type CollectionId =
  | 'all'
  | 'krishna-path-gita-jar'
  | 'paint-by-number'
  | 'ekangas-wall-decor'
  | 'ekangas-art-supplies';

export interface ProductOption {
  name: string;
  values: string[];
}

export interface ProductReview {
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface EkangaProduct {
  id: string;
  handle: string;
  title: string;
  subtitle?: string;
  collection: Exclude<CollectionId, 'all'>;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  isBestSeller?: boolean;
  badgeText?: string;
  primaryImage?: string;
  galleryImages?: string[];
  artworkTheme:
    | 'gita-bifold'
    | 'gita-avtaram'
    | 'gita-trifold'
    | 'combo-kit'
    | 'pbn-krishna-flute'
    | 'pbn-radha-krishna'
    | 'pbn-shiv-parvati-calm'
    | 'pbn-shiv-parvati-love'
    | 'pbn-shiv-parvati-walk'
    | 'pbn-ganesha-little'
    | 'pbn-ganesha-mangal'
    | 'pbn-ganesha-shree'
    | 'pbn-kamadhenu'
    | 'pbn-rudra'
    | 'pbn-lakshmi'
    | 'pbn-kali'
    | 'wall-vrindavan'
    | 'wall-hanuman'
    | 'wall-touch'
    | 'wall-gaze'
    | 'wall-spirit'
    | 'wall-dharma'
    | 'wall-madhur'
    | 'supply-mdf'
    | 'supply-canvas-board'
    | 'supply-canvas-roll';
  options: ProductOption[];
  description: string;
  highlights: string[];
  reviews: ProductReview[];
}

export interface EmotionShlok {
  id: string;
  emotion: string;
  colorName: string;
  hex: string;
  textColor: string;
  chapterVerse: string;
  sanskrit: string;
  transliteration: string;
  english: string;
  hindi: string;
  reflection: string;
}

export interface ReelItem {
  id: string;
  title: string;
  caption: string;
  handle: string;
  views: string;
  duration: string;
  taggedProductId: string;
  theme: 'wall-decor' | 'gita-jar' | 'paint-kit' | 'avtaram' | 'combo' | 'morning-ritual';
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  excerpt: string;
  content: string[];
}

export const HERO_IMAGES = {
  wallArtBloom: '/src/assets/images/hero_wall_art_bloom_1796839961943.jpg',
  krishnapathJar: '/src/assets/images/hero_krishnapath_jar_1796839961544.jpg',
  avtaram: '/src/assets/images/product_krishnapath_avtaram_1796839963694.jpg',
  paintByNumberKrishna: '/src/assets/images/product_paint_by_number_krishna_1796839963067.jpg',
  superCombo: '/src/assets/images/promo_super_combo_box_1796839961914.jpg',
};

export const COLLECTIONS_META: {
  id: CollectionId;
  title: string;
  shortTitle: string;
  description: string;
}[] = [
  {
    id: 'all',
    title: 'All Offerings',
    shortTitle: 'All',
    description: 'Explore every Ekanga creation crafted for mindfulness, devotion, and calm.',
  },
  {
    id: 'krishna-path-gita-jar',
    title: 'Krishna Path - Gita Shlok Jars',
    shortTitle: 'Gita Shlok Jars',
    description: 'Color-coded Bhagavad Gita verses matched to your daily emotions for spiritual clarity.',
  },
  {
    id: 'paint-by-number',
    title: 'Paint By Number - Guided Painting Kits',
    shortTitle: 'Paint By Number',
    description: 'Step-by-step sacred art kits designed for meditative calm — no prior experience needed.',
  },
  {
    id: 'ekangas-wall-decor',
    title: "Ekanga's Wall Decor",
    shortTitle: 'Wall Decor',
    description: 'Archival spiritual artworks bringing warmth, reverence, and poise into modern interiors.',
  },
  {
    id: 'ekangas-art-supplies',
    title: "Ekanga's Art Supplies",
    shortTitle: 'Art Supplies',
    description: 'Artist-grade primed cotton canvases and smooth MDF boards ready for your sacred strokes.',
  },
];

export const EKANGA_PRODUCTS: EkangaProduct[] = [
  {
    id: '9117550018774',
    handle: 'krishna-path-gita-jar-64-shlok',
    title: 'Krishna Path - Bi-fold Gita Jar',
    collection: 'krishna-path-gita-jar',
    price: 399,
    compareAtPrice: 999,
    rating: 4.9,
    reviewCount: 149,
    isBestSeller: true,
    badgeText: '-60%',
    primaryImage: HERO_IMAGES.krishnapathJar,
    galleryImages: [HERO_IMAGES.krishnapathJar, HERO_IMAGES.superCombo],
    artworkTheme: 'gita-bifold',
    options: [{ name: 'Language', values: ['English', 'Hindi', 'Marathi'] }],
    description:
      'Start each day with a powerful shloka from the Bhagavad Gita for spiritual growth, emotional clarity, and inner strength. Each of the 64 handpicked verses is rolled in color-coded parchment matched to human emotions.',
    highlights: [
      '64 Handpicked Bhagavad Gita Verses adopted from the original scripture',
      '8 Emotion-Based Color Codes (Anger, Anxiety, Sadness, Joy, Gratitude & more)',
      'Bi-fold parchment scroll format with Sanskrit shloka & clear translation',
      'Reusable apothecary glass jar with natural wooden/cork seal',
    ],
    reviews: [
      {
        author: 'Ananya Sharma',
        city: 'Pune',
        rating: 5,
        date: 'November 2026',
        comment: 'Picking a scroll every morning before work has completely grounded my routine. Gifted two more jars to my parents.',
        verified: true,
      },
      {
        author: 'Rohan Kulkarni',
        city: 'Bengaluru',
        rating: 5,
        date: 'October 2026',
        comment: 'The color coding for emotions makes it so intuitive when you feel overwhelmed. Beautiful packaging.',
        verified: true,
      },
    ],
  },
  {
    id: '9388914147542',
    handle: 'krishnapath-avtaram',
    title: 'Krishnapath Avtaram',
    subtitle: 'Collector Edition Gita Jar & Keepsake Box',
    collection: 'krishna-path-gita-jar',
    price: 1199,
    compareAtPrice: 2999,
    rating: 5.0,
    reviewCount: 5,
    isBestSeller: true,
    badgeText: '-60%',
    primaryImage: HERO_IMAGES.avtaram,
    galleryImages: [
      HERO_IMAGES.avtaram,
      HERO_IMAGES.krishnapathJar,
      HERO_IMAGES.superCombo,
      HERO_IMAGES.wallArtBloom,
    ],
    artworkTheme: 'gita-avtaram',
    options: [
      { name: 'Edition', values: ['Collector Gift Box (English)', 'Collector Gift Box (Hindi)'] },
    ],
    description:
      'Our flagship collector presentation of Krishna Path. Housed in a royal navy and gold-foil keepsake box, Krishnapath Avtaram pairs an artisanal glass Gita Shlok Jar with a handcrafted brass peacock-feather bookmark and guided reflection cards.',
    highlights: [
      'Royal navy blue & gold-foil embossed collector gift box',
      'Hand-rolled color-coded Bhagavad Gita shloka scrolls in premium glass jar',
      'Includes solid brass Morpankh (peacock feather) bookmark keepsake',
      'Ideal for housewarmings, festive gifting, and personal altar spaces',
    ],
    reviews: [
      {
        author: 'Meera Deshmukh',
        city: 'Mumbai',
        rating: 5,
        date: 'December 2026',
        comment: 'The gold-foiled box and brass peacock bookmark feel truly heirloom-grade. An unforgettable Diwali gift.',
        verified: true,
      },
      {
        author: 'Siddharth Verma',
        city: 'New Delhi',
        rating: 5,
        date: 'November 2026',
        comment: 'Worth every rupee. Sits right beside my meditation cushion.',
        verified: true,
      },
    ],
  },
  {
    id: '9343346606294',
    handle: 'krishnapath-trifold',
    title: 'Krishna Path - Tri-fold Gita Jar',
    collection: 'krishna-path-gita-jar',
    price: 449,
    compareAtPrice: 1199,
    rating: 4.9,
    reviewCount: 42,
    isBestSeller: true,
    badgeText: '-63%',
    primaryImage: HERO_IMAGES.krishnapathJar,
    galleryImages: [HERO_IMAGES.krishnapathJar, HERO_IMAGES.avtaram],
    artworkTheme: 'gita-trifold',
    options: [{ name: 'Language', values: ['English', 'Hindi'] }],
    description:
      'Featuring 64 handpicked Bhagavad Gita verses in an expanded Tri-fold parchment edition. Each scroll unfolds to reveal the original Sanskrit shloka, plain-language meaning, and a deeper life-reflection prompt.',
    highlights: [
      '64 Handpicked Bhagavad Gita Verses with expanded Tri-fold reflection layer',
      'Emotion-color coded parchment rolls for immediate spiritual resonance',
      'Includes practical daily mindfulness prompt inside every third fold',
    ],
    reviews: [
      {
        author: 'Kavita Nair',
        city: 'Kochi',
        rating: 5,
        date: 'November 2026',
        comment: 'The third fold with the practical reflection prompt helps me apply the Gita shloka to my actual day.',
        verified: true,
      },
    ],
  },
  {
    id: '9249009696982',
    handle: 'krishnapath-paint-by-numbet-kit-combo',
    title: 'Krishnapath + Paint by Number Kit (combo)',
    collection: 'paint-by-number',
    price: 799,
    compareAtPrice: 1598,
    rating: 4.9,
    reviewCount: 38,
    isBestSeller: true,
    badgeText: 'Super Combo',
    primaryImage: HERO_IMAGES.superCombo,
    galleryImages: [HERO_IMAGES.superCombo, HERO_IMAGES.paintByNumberKrishna, HERO_IMAGES.krishnapathJar],
    artworkTheme: 'combo-kit',
    options: [
      { name: 'Krishnapath Language', values: ['English', 'Hindi', 'Marathi'] },
      { name: 'Paint By Number Kits', values: ['Krishna ji flute', 'Radha krishna', 'Shiv parvati'] },
      { name: 'Canvas Size', values: ['10 X 14 Inches', '12 x 18 Inches (Preferred)'] },
    ],
    description:
      'Two rituals, one box — start your day with wisdom, end it with calm. The Krishnapath Gita Jar gives you a Bhagavad Gita shloka matched to how you feel, while the Paint by Number kit gives your hands and mind serene creative focus.',
    highlights: [
      'Complete Krishna Path Gita Shlok Jar (64 emotion-coded shlokas)',
      'Full Guided Paint by Number Kit with numbered canvas, acrylic pots & 3 brushes',
      'Save on the morning-to-evening spiritual mindfulness bundle',
    ],
    reviews: [
      {
        author: 'Priya Menon',
        city: 'Hyderabad',
        rating: 5,
        date: 'November 2026',
        comment: 'Bought this combo for a weekend digital detox. Painted Krishna ji while listening to flute music—pure bliss.',
        verified: true,
      },
    ],
  },
  {
    id: '9158408077526',
    handle: 'ekanga-art-krishna-ji-playing-flute',
    title: 'Krishna Ji Playing Flute',
    collection: 'paint-by-number',
    price: 599,
    rating: 4.8,
    reviewCount: 9,
    isBestSeller: true,
    primaryImage: HERO_IMAGES.paintByNumberKrishna,
    galleryImages: [HERO_IMAGES.paintByNumberKrishna, HERO_IMAGES.superCombo],
    artworkTheme: 'pbn-krishna-flute',
    options: [
      { name: 'Size (Inch)', values: ['10x14', '12x18 (Preferred)'] },
      { name: 'Frame', values: ['Without Frame', 'Canvas Board'] },
    ],
    description:
      'Create your own divine masterpiece—relaxing, easy, and deeply meditative. Our Krishna Ji Guided Painting Kit helps you paint a serene Vrindavan portrait step by step with zero prior art experience.',
    highlights: [
      'Pre-printed numbered linen canvas with crisp fine-line contours',
      '24 rich, non-toxic, ready-to-use numbered acrylic paint pots',
      'Set of 3 precision wooden brushes (flat & fine detail tips)',
      'Printed colour reference guide included in every box',
    ],
    reviews: [
      {
        author: 'Neha Joshi',
        city: 'Jaipur',
        rating: 5,
        date: 'October 2026',
        comment: 'I have never painted before, and the finished Krishna canvas looks gallery-worthy on my living room shelf!',
        verified: true,
      },
    ],
  },
  {
    id: '9386548000001',
    handle: 'shiv-parvati-portrait-a-walk-through-eternity-copy',
    title: 'Shiv–Parvati Portrait | A Timeless Calm',
    collection: 'paint-by-number',
    price: 599,
    rating: 5.0,
    reviewCount: 1,
    isBestSeller: true,
    artworkTheme: 'pbn-shiv-parvati-calm',
    options: [
      { name: 'Size (Inch)', values: ['10x14', '12x18 (Preferred)'] },
      { name: 'Frame', values: ['Without Frame', 'Canvas Board'] },
    ],
    description:
      'A tranquil Himalayan depiction of Lord Shiva and Mata Parvati in quiet stillness. Guided numbered zones let you unwind over calm evening sessions.',
    highlights: [
      'Pre-numbered archival cotton canvas & full acrylic pigment set',
      '3 ergonomic wooden brushes for broad washes and delicate ornament work',
      'Beginner-friendly colour map for stress-free painting',
    ],
    reviews: [
      {
        author: 'Aarav Tiwari',
        city: 'Indore',
        rating: 5,
        date: 'November 2026',
        comment: 'So soothing to paint after long work hours. Colors are vibrant and opaque.',
        verified: true,
      },
    ],
  },
  {
    id: '9386547904726',
    handle: 'ekanga-art-shiv-parvati-portrait-seated',
    title: 'Shiv–Parvati Portrait | A Reflection of Divine Love',
    collection: 'paint-by-number',
    price: 599,
    rating: 4.9,
    reviewCount: 7,
    artworkTheme: 'pbn-shiv-parvati-love',
    options: [
      { name: 'Size (Inch)', values: ['10x14', '12x18 (Preferred)'] },
      { name: 'Frame', values: ['Without Frame', 'Canvas Board'] },
    ],
    description:
      'Celebrate sacred harmony with this seated Shiv–Parvati guided painting kit. Thoughtfully mapped sections make every brushstroke effortless.',
    highlights: [
      'Includes pre-numbered canvas, 24 acrylic paints & 3 fine brushes',
      'Step-by-step reference sheet for confident color matching',
    ],
    reviews: [],
  },
  {
    id: '9386547800002',
    handle: 'ekanga-art-shiv-parvati-portrait-walking',
    title: 'Shiv–Parvati Portrait | A Walk Through Eternity',
    collection: 'paint-by-number',
    price: 599,
    rating: 4.9,
    reviewCount: 6,
    artworkTheme: 'pbn-shiv-parvati-walk',
    options: [
      { name: 'Size (Inch)', values: ['10x14', '12x18 (preferred)'] },
      { name: 'Frame', values: ['Without Frame', 'Canvas Board'] },
    ],
    description:
      'Paint Shiva and Parvati walking together beneath twilight peaks. Designed for mindful slow living and meaningful handmade home decor.',
    highlights: [
      'Numbered fine-grain canvas with rich indigo and saffron pigments',
      'Complete studio kit ready right out of the box',
    ],
    reviews: [],
  },
  {
    id: '9350885802198',
    handle: 'ekanga-art-radha-krishna-portrait',
    title: 'Radha-Krishna Portrait | A Moment Beyond Time',
    collection: 'paint-by-number',
    price: 599,
    rating: 4.9,
    reviewCount: 12,
    artworkTheme: 'pbn-radha-krishna',
    options: [
      { name: 'Size (Inch)', values: ['10x14', '12x18 (Preferred)'] },
      { name: 'Frame', values: ['Without Frame', 'Canvas Board'] },
    ],
    description:
      'An intimate floral portrait of Radha and Krishna brought to life by your own hands. Crafted for calm weekend painting rituals.',
    highlights: [
      '24 custom-blended acrylic colors + 3 detail brushes',
      'Zero painting experience required',
    ],
    reviews: [],
  },
  {
    id: '9390001000001',
    handle: 'little-ganesha-the-divine-child-of-blessings',
    title: 'Little Ganesha – The Divine Child of Blessings',
    collection: 'paint-by-number',
    price: 599,
    rating: 4.9,
    reviewCount: 8,
    artworkTheme: 'pbn-ganesha-little',
    options: [
      { name: 'Size (Inch)', values: ['10x14', '12x18 (Preferred)'] },
      { name: 'Frame', values: ['Without Frame', 'Canvas Board'] },
    ],
    description:
      'Warm, joyful Bal Ganesha portrait kit ideal for family creative afternoons, study corners, and auspicious housewarming gifts.',
    highlights: [
      'Warm marigold & sandalwood palette with 24 numbered pots',
      'Beginner-friendly contours with 3 precision brushes',
    ],
    reviews: [],
  },
  {
    id: '9390001000002',
    handle: 'mangalamurti-the-auspicious-form-of-ganesha',
    title: 'Mangalamurti – The Auspicious Form of Ganesha',
    collection: 'paint-by-number',
    price: 599,
    rating: 4.8,
    reviewCount: 4,
    artworkTheme: 'pbn-ganesha-mangal',
    options: [
      { name: 'Size (Inch)', values: ['10x14', '12x18 (Preferred)'] },
      { name: 'Frame', values: ['Without Frame', 'Canvas Board'] },
    ],
    description:
      'Regal portrait of Shree Mangalamurti framed by traditional lotus motifs. Designed to invite clarity and auspicious beginnings.',
    highlights: [
      'High-opacity acrylic colors with metallic gold highlights',
      'Choice of rolled canvas or stretched canvas board',
    ],
    reviews: [],
  },
  {
    id: '9390001000003',
    handle: 'shree-ganesh-blessings-prosperity',
    title: 'Shree Ganesh | Blessings & Prosperity',
    collection: 'paint-by-number',
    price: 599,
    rating: 5.0,
    reviewCount: 5,
    artworkTheme: 'pbn-ganesha-shree',
    options: [
      { name: 'Size (inch)', values: ['10x14', '12x18 (Preferred)'] },
      { name: 'Frame', values: ['Without Frame', 'Canvas Board'] },
    ],
    description:
      'A classic devotional artwork of Shree Ganesh radiating serene prosperity. Meditative numbered painting for every skill level.',
    highlights: ['Pre-printed numbered canvas', '24 acrylic paint pots & 3 wooden brushes'],
    reviews: [],
  },
  {
    id: '9390001000004',
    handle: 'kamadhenu-divine-mother-calf',
    title: 'Kamadhenu: Divine Mother & Calf',
    collection: 'paint-by-number',
    price: 599,
    rating: 4.9,
    reviewCount: 3,
    artworkTheme: 'pbn-kamadhenu',
    options: [
      { name: 'Size (Inch)', values: ['10x14', '12x18 (Preferred)'] },
      { name: 'Frame', values: ['Without Frame', 'Canvas Board'] },
    ],
    description:
      'Symbolizing abundance, tenderness, and sacred nourishment, this Kamadhenu guided painting kit brings peaceful rustic warmth to your home.',
    highlights: ['Warm earth and lotus tones', 'Step-by-step guided layout'],
    reviews: [],
  },
  {
    id: '9390001000005',
    handle: 'rudra-the-cosmic-force',
    title: 'Rudra- The Cosmic Force',
    collection: 'paint-by-number',
    price: 599,
    rating: 4.9,
    reviewCount: 6,
    artworkTheme: 'pbn-rudra',
    options: [
      { name: 'Size (Inch)', values: ['10x14', '12x18 (Preferred)'] },
      { name: 'Frame', values: ['Without Frame', 'Canvas Board'] },
    ],
    description:
      'Dramatic cosmic study of Adiyogi Rudra against deep starlit blues. Expressive strokes made accessible through guided numbering.',
    highlights: ['Deep indigo & silver-ash palette', 'Complete canvas, paints & brushes'],
    reviews: [],
  },
  {
    id: '9390001000006',
    handle: 'lakshmi-the-blessing-of-abundance',
    title: 'Lakshmi: The Blessing of Abundance',
    collection: 'paint-by-number',
    price: 599,
    rating: 5.0,
    reviewCount: 4,
    artworkTheme: 'pbn-lakshmi',
    options: [
      { name: 'Size (Inch)', values: ['10x14', '12x18 (Preferred)'] },
      { name: 'Frame', values: ['Without Frame', 'Canvas Board'] },
    ],
    description:
      'Paint Maa Lakshmi seated upon a blooming pink lotus in luminous crimson and gold tones. A meditative devotional project for your puja space.',
    highlights: ['Lotus crimson & ochre palette', 'Archival cotton canvas'],
    reviews: [],
  },
  {
    id: '9390001000007',
    handle: 'the-fierce-mother-goddess-kali',
    title: 'The Fierce Mother – Goddess Kali',
    collection: 'paint-by-number',
    price: 599,
    rating: 4.9,
    reviewCount: 5,
    artworkTheme: 'pbn-kali',
    options: [
      { name: 'Size (Inch)', values: ['10x14', '12x18 (Preferred)'] },
      { name: 'Frame', values: ['Without Frame', 'Canvas Board'] },
    ],
    description:
      'A powerful, protective artwork of Maa Kali embodying fearless grace and transformation. Bold contrasts guided section by section.',
    highlights: ['Deep midnight & vermilion pigments', '3 precision brushes included'],
    reviews: [],
  },
  // Wall Decor Collection (7 items)
  {
    id: '9400001000001',
    handle: 'dharma-wall-art-copy',
    title: 'A touch beyond time - Wall Art',
    collection: 'ekangas-wall-decor',
    price: 1199,
    rating: 5.0,
    reviewCount: 4,
    badgeText: 'New',
    primaryImage: HERO_IMAGES.wallArtBloom,
    galleryImages: [HERO_IMAGES.wallArtBloom],
    artworkTheme: 'wall-touch',
    options: [
      { name: 'Size (Inch)', values: ['12x18', '18x24'] },
      { name: 'Frame', values: ['Walnut Wood Frame', 'Matte Black Frame', 'Rolled Canvas'] },
    ],
    description:
      'Museum-grade giclée spiritual wall print capturing eternal divine grace in warm travertine and gold tones. Ready to elevate living rooms and meditation corners.',
    highlights: [
      '300 GSM archival matte cotton canvas with fade-resistant pigment inks',
      'Hand-finished solid wood frame options with shatterproof acrylic glass',
      'Ready-to-hang brass hardware installed',
    ],
    reviews: [],
  },
  {
    id: '9400001000002',
    handle: 'the-melody-of-vrindavan-wall-art',
    title: 'The Melody of Vrindavan - Wall Art',
    collection: 'ekangas-wall-decor',
    price: 1199,
    rating: 4.9,
    reviewCount: 7,
    badgeText: 'New',
    primaryImage: HERO_IMAGES.wallArtBloom,
    artworkTheme: 'wall-vrindavan',
    options: [
      { name: 'Size (Inch)', values: ['12x18', '18x24'] },
      { name: 'Frame', values: ['Walnut Wood Frame', 'Matte Black Frame', 'Rolled Canvas'] },
    ],
    description:
      'Inspired by twilight flutes beneath the Kadamba groves of Vrindavan. Rich, tranquil tones tailored for serene modern Indian homes.',
    highlights: [
      'Archival museum print on textured fine-art cotton paper',
      'Moisture-resistant framing built for Indian climates',
    ],
    reviews: [],
  },
  {
    id: '9400001000003',
    handle: 'the-divine-meditation-of-hanuman',
    title: 'The Divine Meditation of Hanuman',
    collection: 'ekangas-wall-decor',
    price: 999,
    rating: 5.0,
    reviewCount: 6,
    badgeText: 'New',
    artworkTheme: 'wall-hanuman',
    options: [
      { name: 'Size (Inch)', values: ['12x18', '18x24'] },
      { name: 'Frame', values: ['Walnut Wood Frame', 'Matte Black Frame'] },
    ],
    description:
      'Lord Hanuman immersed in silent Ram-bhakti meditation. A commanding yet peaceful focal point for workspaces and home sanctuaries.',
    highlights: ['Warm saffron and charcoal composition', 'Ready to hang'],
    reviews: [],
  },
  {
    id: '9400001000004',
    handle: 'one-spirit-two-forms-wall-art-copy-1',
    title: 'The Divine Gaze - Wall Art',
    collection: 'ekangas-wall-decor',
    price: 999,
    rating: 4.9,
    reviewCount: 3,
    artworkTheme: 'wall-gaze',
    options: [
      { name: 'Size (Inch)', values: ['12x18', '18x24'] },
      { name: 'Frame', values: ['Walnut Wood Frame', 'Matte Black Frame'] },
    ],
    description:
      'Close-up contemplative study of Krishna’s compassionate gaze, rendered with delicate brushwork and soft earth hues.',
    highlights: ['Archival matte finish', 'Zero glare protective acrylic'],
    reviews: [],
  },
  {
    id: '9400001000005',
    handle: 'one-spirit-two-forms-wall-art-copy',
    title: 'One Spirit, Two Forms - Wall Art',
    collection: 'ekangas-wall-decor',
    price: 999,
    rating: 5.0,
    reviewCount: 5,
    artworkTheme: 'wall-spirit',
    options: [
      { name: 'Size (Inch)', values: ['12x18', '18x24'] },
      { name: 'Frame', values: ['Walnut Wood Frame', 'Matte Black Frame'] },
    ],
    description:
      'Ardhanarishvara / Radha-Krishna unity portrayed through balanced geometric harmony and muted organic textures.',
    highlights: ['Gallery-wrapped or framed options', 'Fade-proof archival inks'],
    reviews: [],
  },
  {
    id: '9400001000006',
    handle: 'the-melody-of-vrindavan-wall-art-copy',
    title: 'Dharma - Wall Art',
    collection: 'ekangas-wall-decor',
    price: 999,
    rating: 4.8,
    reviewCount: 2,
    artworkTheme: 'wall-dharma',
    options: [
      { name: 'Size (Inch)', values: ['12x18', '18x24'] },
      { name: 'Frame', values: ['Walnut Wood Frame', 'Matte Black Frame'] },
    ],
    description:
      'Minimalist typographic and symbolic wall art inspired by Kurukshetra’s timeless lesson on righteous duty and stillness.',
    highlights: ['Contemporary Indian minimalist aesthetic', 'Solid teak/walnut finish'],
    reviews: [],
  },
  {
    id: '9400001000007',
    handle: 'madhur-milan',
    title: 'Madhur Milan',
    collection: 'ekangas-wall-decor',
    price: 999,
    rating: 4.9,
    reviewCount: 4,
    artworkTheme: 'wall-madhur',
    options: [
      { name: 'Size (Inch)', values: ['12x18', '18x24'] },
      { name: 'Frame', values: ['Walnut Wood Frame', 'Matte Black Frame'] },
    ],
    description:
      'Warm romantic devotion of Radha and Krishna framed for serene bedroom or foyer spaces.',
    highlights: ['Warm ochre & lotus tones', 'Framed with hanging kit'],
    reviews: [],
  },
  // Art Supplies Collection (3 items)
  {
    id: '9410001000001',
    handle: 'mdf-board-pack-of-6',
    title: 'MDF Board – Pack of 6',
    collection: 'ekangas-art-supplies',
    price: 129,
    rating: 4.8,
    reviewCount: 18,
    badgeText: 'New',
    artworkTheme: 'supply-mdf',
    options: [{ name: 'Size', values: ['8x10 Inches', '10x14 Inches'] }],
    description:
      'Smooth, warp-resistant 3mm engineered MDF boards ideal for acrylic painting, resin art, mandala dotting, and Lippan craft.',
    highlights: ['Pack of 6 precision-cut smooth boards', 'Splinter-free edges', 'Ideal for mixed media'],
    reviews: [],
  },
  {
    id: '9410001000002',
    handle: 'cotton-canvas-board-pack-of-6',
    title: 'Cotton Canvas Board – Pack of 6',
    collection: 'ekangas-art-supplies',
    price: 149,
    rating: 4.9,
    reviewCount: 24,
    badgeText: 'New',
    artworkTheme: 'supply-canvas-board',
    options: [{ name: 'Size', values: ['8x10 Inches', '10x12 Inches'] }],
    description:
      'Acid-free, triple-primed 100% cotton canvas panels mounted on sturdy backing board. Ready immediately for acrylics and oils.',
    highlights: ['Triple-primed acrylic gesso surface', 'Pack of 6 studio boards', 'Acid-free 280 GSM cotton'],
    reviews: [],
  },
  {
    id: '9410001000003',
    handle: 'canvas-roll-primed',
    title: 'Cotton Canvas Roll (Primed)',
    collection: 'ekangas-art-supplies',
    price: 799,
    rating: 4.9,
    reviewCount: 11,
    badgeText: 'New',
    artworkTheme: 'supply-canvas-roll',
    options: [{ name: 'Length', values: ['3 Meters (36" Width)', '5 Meters (36" Width)'] }],
    description:
      'Professional 380 GSM medium-grain cotton duck canvas roll, double-coated with archival titanium gesso for custom large-scale spiritual artworks.',
    highlights: ['380 GSM heavy-duty 100% cotton', 'Archival titanium white gesso priming', 'Flexible for stretching'],
    reviews: [],
  },
];

export const EMOTION_SHLOKS: EmotionShlok[] = [
  {
    id: 'anxiety',
    emotion: 'Anxiety & Overthinking',
    colorName: 'Indigo Scroll',
    hex: '#2A4A6F',
    textColor: '#FFFFFF',
    chapterVerse: 'Bhagavad Gita · Chapter 2, Verse 47',
    sanskrit: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥',
    transliteration: 'Karmanye vadhikaraste ma phaleshu kadachana...',
    english:
      'You have a right to perform your prescribed duties, but you are not entitled to the fruits of your actions. Never consider yourself the cause of results, nor be attached to inaction.',
    hindi: 'तुम्हारा अधिकार केवल कर्म करने में है, फल में कभी नहीं। इसलिए फल की चिंता छोड़कर अपना श्रेष्ठ कर्म करो।',
    reflection:
      'Release the outcome you cannot control right now. Focus gently on the single honest step right in front of you.',
  },
  {
    id: 'anger',
    emotion: 'Anger & Frustration',
    colorName: 'Crimson Scroll',
    hex: '#B9382C',
    textColor: '#FFFFFF',
    chapterVerse: 'Bhagavad Gita · Chapter 2, Verse 63',
    sanskrit: 'क्रोधाद्भवति सम्मोहः सम्मोहात्स्मृतिविभ्रमः ।\nस्मृतिभ्रंशाद्बुद्धिनाशो बुद्धिनाशात्प्रणश्यति ॥',
    transliteration: 'Krodhad bhavati sammohah sammohat smriti-vibhramah...',
    english:
      'From anger arises delusion; from delusion, bewilderment of memory; from bewilderment of memory, loss of reason; and through loss of reason one loses clarity.',
    hindi: 'क्रोध से मोह उत्पन्न होता है, मोह से स्मृति भ्रमित होती है और विवेक नष्ट हो जाता है। शांत मन ही सही निर्णय लेता है।',
    reflection:
      'Pause for three slow breaths before responding. Clarity returns the moment reaction softens.',
  },
  {
    id: 'sadness',
    emotion: 'Sadness & Heaviness',
    colorName: 'Lavender Scroll',
    hex: '#6B4E84',
    textColor: '#FFFFFF',
    chapterVerse: 'Bhagavad Gita · Chapter 2, Verse 14',
    sanskrit: 'मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः ।\nआगमापायिनोऽनित्यास्तांस्तितिक्षस्व भारत ॥',
    transliteration: 'Matra-sparshas tu kaunteya shitoshna-sukha-duhkha-dah...',
    english:
      'O son of Kunti, the sensory experiences of heat and cold, pleasure and pain, come and go like seasons; they are impermanent. Endure them with steady poise.',
    hindi: 'सुख और दुःख मौसम की तरह आते-जाते रहते हैं; ये स्थायी नहीं हैं। धैर्य के साथ इन्हें सहन करो।',
    reflection:
      'This heavy season is passing, not permanent. You are the steady sky watching the clouds move by.',
  },
  {
    id: 'confusion',
    emotion: 'Confusion & Doubt',
    colorName: 'Marigold Scroll',
    hex: '#D9821E',
    textColor: '#FFFFFF',
    chapterVerse: 'Bhagavad Gita · Chapter 4, Verse 42',
    sanskrit: 'तस्मादज्ञानसम्भूतं हृत्स्थं ज्ञानासिनात्मनः ।\nछित्त्वैनं संशयं योगमातिष्ठोत्तिष्ठ भारत ॥',
    transliteration: 'Tasmad ajnana-sambhutam hrit-stham jnanasinatmanah...',
    english:
      'Therefore, with the sword of wisdom, sever this doubt born of ignorance residing in your heart. Anchor yourself in yoga and arise.',
    hindi: 'अज्ञान से उत्पन्न हृदय के इस संशय को ज्ञान की तलवार से काटकर, समत्व योग में स्थित हो जाओ और उठ खड़े हो।',
    reflection:
      'Write down the two choices facing you and ask which aligns with your long-term integrity rather than short-term fear.',
  },
  {
    id: 'fear',
    emotion: 'Fear & Uncertainty',
    colorName: 'Saffron Scroll',
    hex: '#F49557',
    textColor: '#1A0000',
    chapterVerse: 'Bhagavad Gita · Chapter 9, Verse 22',
    sanskrit: 'अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते ।\nतेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम् ॥',
    transliteration: 'Ananyash chintayanto mam ye janah paryupasate...',
    english:
      'To those who are steadfastly devoted and remember Me with undivided heart, I personally carry what they lack and preserve what they have.',
    hindi: 'जो अनन्य भाव से मेरा चिंतन करते हैं, उनके योग और क्षेम का पूरा दायित्व मैं स्वयं वहन करता हूँ।',
    reflection:
      'You do not have to carry tomorrow alone. Trust that what is meant for your growth is already being protected.',
  },
  {
    id: 'gratitude',
    emotion: 'Gratitude & Joy',
    colorName: 'Tulsi Sage Scroll',
    hex: '#71925D',
    textColor: '#FFFFFF',
    chapterVerse: 'Bhagavad Gita · Chapter 9, Verse 26',
    sanskrit: 'पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति ।\nतदहं भक्त्युपहृतमश्नामि प्रयतात्मनः ॥',
    transliteration: 'Patram pushpam phalam toyam yo me bhaktya prayacchati...',
    english:
      'Whoever offers Me with devotion a leaf, a flower, a fruit, or water — that offering of love from a pure heart I accept with joy.',
    hindi: 'जो भक्त प्रेमपूर्वक मुझे एक पत्र, पुष्प, फल या जल भी अर्पित करता है, उसे मैं अत्यंत प्रीति से स्वीकार करता हूँ।',
    reflection:
      'Devotion never asks for grand gestures. Notice one small blessing in your day and offer silent thanks.',
  },
];

export const COMMUNITY_REELS: ReelItem[] = [
  {
    id: 'reel-1',
    title: 'Wall Decor Collection in Bloom',
    caption: "Give your walls a fresh spiritual calm with Ekanga's archival framed Wall Decor.",
    handle: '@ekanga.in',
    views: '48.2K',
    duration: '0:29',
    taggedProductId: '9400001000001',
    theme: 'wall-decor',
  },
  {
    id: 'reel-2',
    title: 'Morning Shlok Ritual',
    caption: 'How I pick my color-coded Bhagavad Gita scroll every morning before opening emails.',
    handle: '@ananya.mindful',
    views: '112K',
    duration: '0:24',
    taggedProductId: '9117550018774',
    theme: 'gita-jar',
  },
  {
    id: 'reel-3',
    title: 'Weekend Paint-by-Number Calm',
    caption: 'Zero art experience needed — watch Krishna Ji Playing Flute come alive stroke by stroke.',
    handle: '@studio.vrinda',
    views: '76.4K',
    duration: '0:34',
    taggedProductId: '9158408077526',
    theme: 'paint-kit',
  },
  {
    id: 'reel-4',
    title: 'Unboxing Krishnapath Avtaram',
    caption: 'Royal navy & gold foil collector box with brass peacock feather bookmark.',
    handle: '@rohan.writes',
    views: '64.9K',
    duration: '0:41',
    taggedProductId: '9388914147542',
    theme: 'avtaram',
  },
  {
    id: 'reel-5',
    title: 'The Morning-to-Evening Combo',
    caption: 'Start with a Gita shloka, unwind with guided devotional painting. Best gift under ₹799.',
    handle: '@ekanga.in',
    views: '93.1K',
    duration: '0:27',
    taggedProductId: '9249009696982',
    theme: 'combo',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-1',
    title: 'Why Emotion-Coded Gita Shlokas Work Better Than Generic Affirmations',
    category: 'Mindfulness & Gita',
    readTime: '4 min read',
    date: 'November 2026',
    author: 'Ritik, Co-founder at Ekanga',
    excerpt:
      'Modern stress arrives with specific textures—anxiety before a deadline, frustration in traffic, quiet loneliness. Matching ancient verses to exact emotional states builds real inner resilience.',
    content: [
      'Most modern wellness tools hand us broad affirmations that feel disconnected from what we are actually experiencing in the moment. When your chest is tight with overthinking, a generic positive quote rarely lands.',
      'In designing Krishna Path, we studied the dialogues of Kurukshetra not as abstract philosophy, but as Krishna counseling a deeply overwhelmed friend. Arjuna felt fear, grief, confusion, and paralysis—the very same emotions we carry today.',
      'By organizing 64 authentic Bhagavad Gita verses into 8 distinct emotion colors, picking a scroll becomes a deliberate two-minute pause: you name what you feel, draw a matching shloka, read the Sanskrit and translation, and anchor your day in timeless clarity.',
    ],
  },
  {
    id: 'blog-2',
    title: 'The Meditative Science Behind Paint-by-Number Sacred Art',
    category: 'Creative Healing',
    readTime: '5 min read',
    date: 'October 2026',
    author: 'Rishabh, Co-founder at Ekanga',
    excerpt:
      'How repetitive brushwork within numbered boundaries quiets the default mode network and turns an ordinary Sunday evening into moving meditation.',
    content: [
      'Blank canvases can intimidate beginners. Yet when numbers gently guide your hand across lotus petals, flute contours, and serene expressions, performance anxiety disappears.',
      'Across India, thousands of Ekanga patrons use our Guided Painting Kits as a screen-free evening ritual. Thirty minutes of mixing acrylic hues and filling small numbered zones slows breathing and restores presence.',
      'Best of all, once completed, your finished canvas stays on your wall as a personal reminder of the quiet hours you spent creating it.',
    ],
  },
  {
    id: 'blog-3',
    title: 'Thoughtful Spiritual Corporate Gifting for Modern Teams',
    category: 'Gifting Guide',
    readTime: '3 min read',
    date: 'October 2026',
    author: 'Aditya, Co-founder at Ekanga',
    excerpt:
      'Moving beyond disposable festive hampers to meaningful keepsakes that sit on desks and inspire calm all year long.',
    content: [
      'Diwali hampers, onboarding kits, and milestone gifts often end up forgotten within a week. Forward-thinking teams increasingly ask for gifts that nurture mental calm and cultural roots without feeling heavy or outdated.',
      'Our Krishna Path Gita Jars and Krishnapath Avtaram collector boxes are crafted in Gwalior with custom co-branding sleeves, greeting inserts, and reliable pan-India dispatch for orders of 25 to 1,000+ units.',
    ],
  },
];

export const STORE_POLICIES: Record<string, { title: string; body: string[] }> = {
  'Store Policy': {
    title: 'Store Policy',
    body: [
      'All orders placed on Ekanga are dispatched within 24–48 business hours from our studio in Gwalior, Madhya Pradesh.',
      'We currently offer Free Shipping across India on all prepaid and Cash on Delivery (COD) orders with zero hidden charges.',
      'Every glass jar and framed artwork is packed in multi-layer protective cushioning to ensure safe doorstep delivery.',
    ],
  },
  'Return Policy': {
    title: 'Return Policy',
    body: [
      'We offer a hassle-free 7-day replacement or return window if your order arrives damaged, defective, or incomplete.',
      'Please share a quick unboxing photo or video with our support team at support@ekanga.in or +91 9302944112 within 48 hours of delivery.',
    ],
  },
  'Privacy policy': {
    title: 'Privacy Policy',
    body: [
      'Ekanga respects your privacy. Personal details including name, phone number, and shipping address are used solely to fulfill orders and deliver customer support.',
      'We never sell or rent customer information to third-party marketers. Payments are processed over encrypted PCI-compliant gateways.',
    ],
  },
  'Refund & Cancellation Policy': {
    title: 'Refund & Cancellation Policy',
    body: [
      'Orders can be cancelled before dispatch by emailing support@ekanga.in with your Order ID.',
      'Approved refunds for prepaid orders are credited back to the original payment method within 5–7 business days. COD refunds are processed via UPI or bank transfer.',
    ],
  },
  'Become Affiliate & Earn': {
    title: 'Become an Ekanga Affiliate & Earn',
    body: [
      'Share mindfulness and authentic Bhagavad Gita wisdom with your community and earn 15% commission on every order referred through your unique link.',
      'Ideal for mindfulness creators, spiritual educators, book clubs, and art lovers. Write to support@ekanga.in with subject "Affiliate Program" to receive your creator kit.',
    ],
  },
};
