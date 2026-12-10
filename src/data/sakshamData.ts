export type PortfolioCategoryId =
  | 'all'
  | 'wall-calendars'
  | 'desk-tabletop'
  | 'panchang-sheets'
  | 'specialty-finishes';

export interface PortfolioWork {
  id: string;
  title: string;
  category: Exclude<PortfolioCategoryId, 'all'>;
  categoryLabel: string;
  clientSector: string;
  paperStock: string;
  bindingMethod: string;
  finishSpec: string;
  dimensions: string;
  featuredInSlider?: boolean;
  primaryImage?: string;
  galleryImages?: string[];
  visualTheme:
    | 'wall-botanical'
    | 'wall-heritage'
    | 'wall-architectural'
    | 'desk-tent'
    | 'desk-executive'
    | 'desk-wood-base'
    | 'panchang-bilingual'
    | 'panchang-tin-rim'
    | 'pocket-card'
    | 'finish-gold-foil'
    | 'finish-blind-emboss'
    | 'finish-spot-uv';
  summary: string;
  capabilities: string[];
}

export interface PrintFormatSpec {
  id: string;
  formatName: string;
  tagColor: string;
  textColor: string;
  recommendedPaper: string;
  standardSizes: string;
  bindingOptions: string;
  finishingOptions: string;
  idealFor: string;
  turnaround: string;
  editorialNote: string;
}

export interface StudioProcessItem {
  id: string;
  stepTitle: string;
  caption: string;
  department: string;
  metric: string;
  image: string;
  relatedCategory: PortfolioCategoryId;
}

export const PORTFOLIO_IMAGES = {
  printingPress: '/src/assets/images/hero_calendar_printing_press_1796878317894.jpg',
  deskConference: '/src/assets/images/hero_custom_desk_calendar_1796878321777.jpg',
  wallSeries: '/src/assets/images/portfolio_wall_calendar_series_1796878319716.jpg',
  tabletopTent: '/src/assets/images/portfolio_tabletop_tent_calendar_1796878319141.jpg',
  pocketPanchang: '/src/assets/images/portfolio_pocket_panchang_calendar_1796878320799.jpg',
  foilSamples: '/src/assets/images/portfolio_foil_finishing_samples_1796878321637.jpg',
};

export const PORTFOLIO_CATEGORIES: {
  id: PortfolioCategoryId;
  title: string;
  shortTitle: string;
  description: string;
}[] = [
  {
    id: 'all',
    title: 'Selected Print Portfolio',
    shortTitle: 'All Works',
    description:
      'A curated showcase of custom corporate, cultural, and institutional calendars printed in-house.',
  },
  {
    id: 'wall-calendars',
    title: 'Multi-Sheet Wall Calendars',
    shortTitle: 'Wall Calendars',
    description:
      'Large-format spiral, center-pinned, and wiro-bound hanging calendars engineered for vivid wall presence.',
  },
  {
    id: 'desk-tabletop',
    title: 'Executive Desk & Tabletop Calendars',
    shortTitle: 'Desk & Tabletop',
    description:
      'Sturdy A-frame tent calendars and custom wooden-base monthly cards built for daily workspace visibility.',
  },
  {
    id: 'panchang-sheets',
    title: 'Panchang, Tin-Rim & Pocket Editions',
    shortTitle: 'Panchang & Sheet',
    description:
      'High-clarity bilingual almanacs, tin-mounted poster calendars, and compact pocket editions for mass outreach.',
  },
  {
    id: 'specialty-finishes',
    title: 'Foil Stamping, Embossing & Spot UV',
    shortTitle: 'Specialty Finishes',
    description:
      'Bespoke tactile covers featuring metallic hot-foil stamping, blind debossing, and Pantone-calibrated inks.',
  },
];

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: 'sc-wall-01',
    title: 'Heritage & Botanical 12-Sheet Wall Series',
    category: 'wall-calendars',
    categoryLabel: 'Wall Calendars',
    clientSector: 'Architecture & Hospitality',
    paperStock: '170 GSM Matte Art Paper + 300 GSM Cover',
    bindingMethod: 'Copper Wire-O Spiral with Thumb-Cut Hanger',
    finishSpec: 'Aqueous Matte Seal · 4-Color CMYK',
    dimensions: '13 × 19 Inches (Vertical)',
    featuredInSlider: true,
    primaryImage: PORTFOLIO_IMAGES.wallSeries,
    galleryImages: [
      PORTFOLIO_IMAGES.wallSeries,
      PORTFOLIO_IMAGES.printingPress,
      PORTFOLIO_IMAGES.foilSamples,
    ],
    visualTheme: 'wall-botanical',
    summary:
      'Multi-page wall calendar series featuring fine botanical, architectural, and textile illustrations printed with crisp dot gain control on low-glare matte stock.',
    capabilities: [
      '170 GSM archival-feel matte art sheets preventing ink show-through',
      'Heavy-gauge copper wire-o binding with precision semi-circular hanger cut',
      'Custom monthly grid typography matched to client brand guidelines',
    ],
  },
  {
    id: 'sc-desk-01',
    title: 'Executive Ivory A-Frame Tabletop Calendar',
    category: 'desk-tabletop',
    categoryLabel: 'Desk & Tabletop',
    clientSector: 'Banking & Advisory Firms',
    paperStock: '300 GSM Textured Natural Ivory Board',
    bindingMethod: 'Brushed Brass Twin-Loop Wire-O',
    finishSpec: '2-Color Pantone + Blind Letterpress Impression',
    dimensions: '8.5 × 6.5 Inches (Landscape Tent)',
    featuredInSlider: true,
    primaryImage: PORTFOLIO_IMAGES.tabletopTent,
    galleryImages: [
      PORTFOLIO_IMAGES.tabletopTent,
      PORTFOLIO_IMAGES.deskConference,
      PORTFOLIO_IMAGES.foilSamples,
    ],
    visualTheme: 'desk-tent',
    summary:
      'Minimalist executive desk tent built on a rigid 900 GSM kappa-board easel wrapped in cream linen paper, paired with 13 textured ivory monthly cards.',
    capabilities: [
      'Rigid tri-fold self-standing base engineered against desk warping',
      'Double-loop brass wire-o spine for effortless 360-degree page flipping',
      'Custom corporate holiday and fiscal milestone date highlighting',
    ],
  },
  {
    id: 'sc-desk-02',
    title: 'Corporate Strategy & Milestone Desk Planner',
    category: 'desk-tabletop',
    categoryLabel: 'Desk & Tabletop',
    clientSector: 'Technology & Enterprise Consulting',
    paperStock: '250 GSM Uncoated Munken Smooth',
    bindingMethod: 'Graphite Twin-Wire / Solid Beechwood Stand',
    finishSpec: 'Crisp Offset CMYK + Write-Friendly Uncoated Surface',
    dimensions: '9 × 6 Inches',
    featuredInSlider: true,
    primaryImage: PORTFOLIO_IMAGES.deskConference,
    galleryImages: [PORTFOLIO_IMAGES.deskConference, PORTFOLIO_IMAGES.tabletopTent],
    visualTheme: 'desk-executive',
    summary:
      'Functional monthly desk calendar featuring dedicated margin notes grids and brand showcase panels tailored for leadership and client conference tables.',
    capabilities: [
      'Uncoated pen-friendly paper stock suited for daily handwritten notes',
      'Optional solid hardwood slotted desk block for loose-leaf monthly cards',
      'Consistent Pantone brand-color calibration across large print runs',
    ],
  },
  {
    id: 'sc-panchang-01',
    title: 'Bilingual Almanac & Tin-Mounted Wall Editions',
    category: 'panchang-sheets',
    categoryLabel: 'Panchang & Sheet',
    clientSector: 'Retail Networks, Jewelers & Trusts',
    paperStock: '90–130 GSM Maplitho & Gloss Art Paper',
    bindingMethod: 'Galvanized Tin-Rim Mounting & Center-Pin',
    finishSpec: 'High-Contrast 4-Color Offset with Varnish Coat',
    dimensions: '15 × 20 Inches / 18 × 23 Inches',
    featuredInSlider: true,
    primaryImage: PORTFOLIO_IMAGES.pocketPanchang,
    galleryImages: [PORTFOLIO_IMAGES.pocketPanchang, PORTFOLIO_IMAGES.printingPress],
    visualTheme: 'panchang-bilingual',
    summary:
      'High-legibility multilingual calendars combining Devanagari, Marathi, and English numerals with festival markings, tithi details, and prominent sponsor branding.',
    capabilities: [
      'Micro-sharp Devanagari and English typesetting for dense almanac tables',
      'Automated tin-rim crimping with reinforced hanging loop for 12-month durability',
      'Scalable high-speed offset runs from 1,000 to 100,000+ copies',
    ],
  },
  {
    id: 'sc-finish-01',
    title: 'Gold Foil, Blind Embossed & Spot UV Editions',
    category: 'specialty-finishes',
    categoryLabel: 'Specialty Finishes',
    clientSector: 'Luxury Real Estate & Corporate Gifting',
    paperStock: '350 GSM Imported Dyed Black & Navy Board',
    bindingMethod: 'Concealed Hardcase & Custom Slipcase',
    finishSpec: 'Hot Metallic Gold Foil · Multi-Level Emboss · Raised Spot UV',
    dimensions: 'Custom Bespoke Sizing',
    featuredInSlider: true,
    primaryImage: PORTFOLIO_IMAGES.foilSamples,
    galleryImages: [
      PORTFOLIO_IMAGES.foilSamples,
      PORTFOLIO_IMAGES.printingPress,
      PORTFOLIO_IMAGES.tabletopTent,
    ],
    visualTheme: 'finish-gold-foil',
    summary:
      'Tactile presentation covers crafted for flagship annual gifting—combining Pantone-matched ink swatches, metallic hot-foil stamping, and precision die-cut embossing.',
    capabilities: [
      'Custom brass dies etched for sharp metallic foil & deep blind embossing',
      'Velvet soft-touch lamination paired with high-gloss raised Spot UV accents',
      'Pantone swatch proofing prior to full production sign-off',
    ],
  },
  {
    id: 'sc-wall-02',
    title: 'Architectural Monograph 6-Leaf Wall Calendar',
    category: 'wall-calendars',
    categoryLabel: 'Wall Calendars',
    clientSector: 'Infrastructure & Design Studios',
    paperStock: '210 GSM Natural Matte Art Card',
    bindingMethod: 'Matte Black Wire-O with Concealed Wall Cleat',
    finishSpec: 'Anti-Scuff Matte Lamination',
    dimensions: '14 × 20 Inches',
    visualTheme: 'wall-architectural',
    summary:
      'Bi-monthly large-format architectural showcase highlighting high-contrast structural photography with minimalist date columns.',
    capabilities: [
      'Duotone and rich neutral greyscale ink balancing without color cast',
      'Rigid backing board for flat wall hanging throughout the year',
    ],
  },
  {
    id: 'sc-wall-03',
    title: 'Cultural Heritage Tapestry Wall Edition',
    category: 'wall-calendars',
    categoryLabel: 'Wall Calendars',
    clientSector: 'Museums, Emporiums & Educational Trusts',
    paperStock: '170 GSM Satin Coated Art Paper',
    bindingMethod: 'Centre-Stitched Booklet with Punched Eyelet',
    finishSpec: 'Satin Aqueous Dispersion Coating',
    dimensions: '12 × 18 Inches (Open 12 × 24)',
    visualTheme: 'wall-heritage',
    summary:
      'Full-bleed cultural exhibition calendar featuring woven textile and miniature art reproductions with curated bilingual commentary.',
    capabilities: [
      'True-to-original pigment reproduction using 200 LPI stochastic screening',
      'Reinforced brass hanging eyelet preventing tear over 12 months',
    ],
  },
  {
    id: 'sc-desk-03',
    title: 'Minimalist Wooden-Block Card Calendar',
    category: 'desk-tabletop',
    categoryLabel: 'Desk & Tabletop',
    clientSector: 'Boutique Agencies & Hospitality',
    paperStock: '350 GSM Uncoated Cotton-Blend Card',
    bindingMethod: '12 Loose Cards + Milled Oak / Teak Block',
    finishSpec: 'Debossed Brand Mark + Edge Gilding',
    dimensions: '6 × 4.5 Inches',
    visualTheme: 'desk-wood-base',
    summary:
      'Twelve standalone thick-stock monthly cards seated in a precision-grooved natural hardwood block—zero metal coils, pure desk sculpture.',
    capabilities: [
      'Hand-sanded natural timber block with laser-engraved client insignia',
      'Zero-plastic sustainable desk gifting presentation',
    ],
  },
  {
    id: 'sc-panchang-02',
    title: 'Single-Sheet Tin-Rimmed Poster Calendar',
    category: 'panchang-sheets',
    categoryLabel: 'Panchang & Sheet',
    clientSector: 'FMCG, Agro & Dealer Networks',
    paperStock: '130 GSM Gloss Art Paper',
    bindingMethod: 'Top & Bottom Galvanized Tin Strips',
    finishSpec: 'High-Gloss UV Protective Overprint',
    dimensions: '20 × 30 Inches',
    visualTheme: 'panchang-tin-rim',
    summary:
      'Full-year at-a-glance wall poster calendar engineered for retail outlets, warehouses, and regional dealer distribution.',
    capabilities: [
      'Grease- and humidity-resistant UV coating for commercial environments',
      'Economical bulk bundling with individual poly-sleeve or kraft roll options',
    ],
  },
  {
    id: 'sc-panchang-03',
    title: 'Die-Cut Wallet & Pocket Reference Calendars',
    category: 'panchang-sheets',
    categoryLabel: 'Panchang & Sheet',
    clientSector: 'Healthcare, Logistics & Retail',
    paperStock: '300 GSM Art Card',
    bindingMethod: 'Precision Rounded Corner Die-Cut',
    finishSpec: 'Double-Sided Matte / Gloss Lamination',
    dimensions: '3.5 × 2.1 Inches (Wallet Size)',
    visualTheme: 'pocket-card',
    summary:
      'Compact 12-month pocket cards pairing annual reference grids on the reverse with brand contact and emergency/helpline directories on the front.',
    capabilities: [
      'Clean rounded-corner die cutting with scuff-proof lamination',
      'Variable QR code & regional branch imprint customization',
    ],
  },
  {
    id: 'sc-finish-02',
    title: 'Blind-Debossed Charcoal Presentation Cover',
    category: 'specialty-finishes',
    categoryLabel: 'Specialty Finishes',
    clientSector: 'Venture Firms & Industrial Leaders',
    paperStock: '320 GSM Pulp-Dyed Slate Cover Stock',
    bindingMethod: 'Exposed Spine Smyth-Sewn / Hidden Wire-O',
    finishSpec: 'Deep Multi-Level Blind Emboss',
    dimensions: '9.5 × 7 Inches',
    visualTheme: 'finish-blind-emboss',
    summary:
      'Understated monochrome executive cover relying solely on deep sculptural paper relief without ink on the cover face.',
    capabilities: [
      'Pulp-dyed paper ensuring zero white cracking along scores and folds',
      'Custom brass counter-die tooling for crisp 3D relief',
    ],
  },
  {
    id: 'sc-finish-03',
    title: 'Raised Spot UV Monogram Corporate Edition',
    category: 'specialty-finishes',
    categoryLabel: 'Specialty Finishes',
    clientSector: 'Automotive & Luxury Retail',
    paperStock: '350 GSM Soft-Touch Matte Black Card',
    bindingMethod: 'Black Twin-Loop Wire-O',
    finishSpec: 'Soft-Touch Velvet Laminate + High-Build Spot UV',
    dimensions: '9 × 6.5 Inches',
    visualTheme: 'finish-spot-uv',
    summary:
      'High-contrast tonal cover combining a velvety matte surface with mirror-gloss raised UV typography and crest detailing.',
    capabilities: [
      'Precision screen-applied high-build UV varnish for tactile contrast',
      'Scratch-resistant matte laminate engineered for year-long handling',
    ],
  },
];

export const PRINT_FORMAT_SPECS: PrintFormatSpec[] = [
  {
    id: 'wall-spiral',
    formatName: 'Wall Spiral Calendar',
    tagColor: '#2A4A6F',
    textColor: '#FFFFFF',
    recommendedPaper: '170 GSM Matte / Gloss Art Paper (Inner) · 300 GSM Art Card (Cover)',
    standardSizes: '12 × 18 in · 13 × 19 in · 15 × 20 in · Custom',
    bindingOptions: 'Twin-Loop Wire-O (Black, White, Brass, Copper) with Center Hanger',
    finishingOptions: 'Matte / Gloss Lamination · Spot UV Cover · Metallic Foil',
    idealFor: 'Corporate gifting, architectural showcases, hospitality & lifestyle brands.',
    turnaround: '7–10 Business Days after proof approval',
    editorialNote:
      'Our most requested corporate showcase format—generous visual real estate above a crisp, readable 12-month grid.',
  },
  {
    id: 'desk-tent',
    formatName: 'Tabletop Desk Tent',
    tagColor: '#F49557',
    textColor: '#1A0000',
    recommendedPaper: '250–300 GSM Art Card or Textured Ivory · 900 GSM Rigid Stand',
    standardSizes: '8.5 × 6 in · 9 × 6.5 in · Square 7 × 7 in',
    bindingOptions: 'Top Twin-Loop Wire-O · Rigid A-Frame Self-Standing Easel',
    finishingOptions: 'Velvet Touch Lamination · Gold/Silver Foil · Brand Die-Cut Tabs',
    idealFor: 'Client desks, banking counters, executive offices, and pharma detailing.',
    turnaround: '6–9 Business Days after proof approval',
    editorialNote:
      'Engineered with a wide, stable base footprint so it sits cleanly beside keyboards and remains visible 365 days a year.',
  },
  {
    id: 'tin-sheet',
    formatName: 'Tin-Rim Sheet Calendar',
    tagColor: '#71925D',
    textColor: '#FFFFFF',
    recommendedPaper: '100–130 GSM Gloss Art Paper or Maplitho',
    standardSizes: '15 × 20 in · 18 × 23 in · 20 × 30 in',
    bindingOptions: 'Crimped Galvanized Tin Top & Bottom with Center Hanging Loop',
    finishingOptions: 'Aqueous Varnish · High-Gloss UV Coating',
    idealFor: 'Distributor networks, retail counters, FMCG, and high-volume regional outreach.',
    turnaround: '5–7 Business Days for bulk quantities',
    editorialNote:
      'Cost-effective, crisp single-sheet or 6-sheet wall format built for wide regional brand visibility.',
  },
  {
    id: 'panchang-almanac',
    formatName: 'Bilingual Panchang',
    tagColor: '#B9382C',
    textColor: '#FFFFFF',
    recommendedPaper: '90–110 GSM Bright Maplitho or 130 GSM Coated Art',
    standardSizes: '14 × 20 in · 17 × 22 in · 12-Page Monthly Wall Format',
    bindingOptions: 'Center-Pin Stitch · Tin-Mount · Top Wire-O Spiral',
    finishingOptions: 'Precision Multilingual Typesetting (Hindi, Marathi, English)',
    idealFor: 'Jewelry houses, charitable trusts, retail merchants, and cultural organizations.',
    turnaround: '7–10 Business Days',
    editorialNote:
      'Cleanly composed lunar dates, festival callouts, and auspicious timings paired with prominent header & footer branding.',
  },
  {
    id: 'wood-stand',
    formatName: 'Wooden-Block Desk Set',
    tagColor: '#6B4E84',
    textColor: '#FFFFFF',
    recommendedPaper: '350 GSM Uncoated Cotton-Blend / Textured Fedrigoni Stock',
    standardSizes: '5 × 7 in · 6 × 4.5 in (12 Loose Monthly Cards)',
    bindingOptions: 'Slotted Solid Oak / Beechwood Desk Block (Zero Metal Coil)',
    finishingOptions: 'Blind Deboss · Edge Gilding · Laser-Engraved Wood Logo',
    idealFor: 'Design agencies, boutique hotels, sustainability-focused leadership gifts.',
    turnaround: '10–12 Business Days',
    editorialNote:
      'A tactile, plastic-free desk calendar object that doubles as architectural stationery.',
  },
];

export const STUDIO_PROCESS_ITEMS: StudioProcessItem[] = [
  {
    id: 'proc-1',
    stepTitle: 'Pre-Press & Pantone Proofing',
    caption: 'Color-calibrated digital wet proofs and precision Devanagari/English grid layout checks.',
    department: 'Pre-Press Studio',
    metric: '100% Proof Sign-Off',
    image: PORTFOLIO_IMAGES.foilSamples,
    relatedCategory: 'specialty-finishes',
  },
  {
    id: 'proc-2',
    stepTitle: '4-Color Offset Press Runs',
    caption: 'High-speed sheetfed offset printing delivering razor-sharp halftones and rich ink density.',
    department: 'Press Floor',
    metric: '200 LPI Screening',
    image: PORTFOLIO_IMAGES.printingPress,
    relatedCategory: 'wall-calendars',
  },
  {
    id: 'proc-3',
    stepTitle: 'Automated Wire-O & Tin Mounting',
    caption: 'Precision punching, twin-loop wire binding, and galvanized tin-rim crimping in-house.',
    department: 'Bindery',
    metric: '360° Smooth Flip',
    image: PORTFOLIO_IMAGES.tabletopTent,
    relatedCategory: 'desk-tabletop',
  },
  {
    id: 'proc-4',
    stepTitle: 'Foil Stamping & Blind Embossing',
    caption: 'Custom-etched brass dies for metallic hot-foil accents, raised UV, and sculptural relief.',
    department: 'Finishing Wing',
    metric: 'Brass Die Tooling',
    image: PORTFOLIO_IMAGES.deskConference,
    relatedCategory: 'specialty-finishes',
  },
  {
    id: 'proc-5',
    stepTitle: 'Quality Audit & Pan-India Dispatch',
    caption: 'Sheet-by-sheet visual inspection followed by moisture-safe corrugated carton packing.',
    department: 'Logistics',
    metric: 'Pan-India Delivery',
    image: PORTFOLIO_IMAGES.pocketPanchang,
    relatedCategory: 'panchang-sheets',
  },
];
