export type AppPage = 'home' | 'services' | 'stage-preview' | 'booking';

export type StageThemeId =
  | 'traditional-red-gold'
  | 'elegant-white-floral'
  | 'royal-burgundy'
  | 'colourful-celebration';

export interface StageThemeConfig {
  id: StageThemeId;
  name: string;
  subtitle: string;
  description: string;
  drapePrimary: string;
  drapeSecondary: string;
  pillarColor: string;
  pillarAccent: string;
  carpetColor: string;
  floralColors: [string, string, string];
  foliageColor: string;
  ambientLight: string;
  keyLight: string;
  uplightColor: string;
  uplightIntensity: number;
  archStyle: 'temple' | 'floral-cloud' | 'royal-scallop' | 'festive-garland';
}

export const STAGE_THEMES: StageThemeConfig[] = [
  {
    id: 'traditional-red-gold',
    name: 'Traditional Red & Gold',
    subtitle: 'Auspicious Muhurtham Palette',
    description:
      'Deep vermilion silk drapes, marigold and crimson rose garlands, brass temple pillars, and warm oil-lamp glow.',
    drapePrimary: '#8E1624',
    drapeSecondary: '#D9A74A',
    pillarColor: '#C5923E',
    pillarAccent: '#7A121E',
    carpetColor: '#7A111D',
    floralColors: ['#E67E22', '#C02942', '#F4C430'],
    foliageColor: '#2D5A36',
    ambientLight: '#FFF0D6',
    keyLight: '#FFD28A',
    uplightColor: '#FF9E44',
    uplightIntensity: 2.2,
    archStyle: 'temple',
  },
  {
    id: 'elegant-white-floral',
    name: 'Elegant White & Floral',
    subtitle: 'Ivory Silk & Orchid Pavilion',
    description:
      'Pleated ivory drapes with champagne swags, lush white jasmine and blush orchid arches, and serene warm uplighting.',
    drapePrimary: '#F7F1E5',
    drapeSecondary: '#D9B36C',
    pillarColor: '#EFE7D8',
    pillarAccent: '#D9B36C',
    carpetColor: '#B5485D',
    floralColors: ['#FFFDF9', '#E9B5C4', '#A85678'],
    foliageColor: '#3D6B44',
    ambientLight: '#FFF9F0',
    keyLight: '#FFE6C4',
    uplightColor: '#FFDCA8',
    uplightIntensity: 1.9,
    archStyle: 'floral-cloud',
  },
  {
    id: 'royal-burgundy',
    name: 'Royal Burgundy',
    subtitle: 'Velvet Reception Heritage',
    description:
      'Rich wine-burgundy velvet curtains, antique champagne-gold filigree arch, blush and deep-rose clusters, and candlelight ambience.',
    drapePrimary: '#5C1124',
    drapeSecondary: '#D9B36C',
    pillarColor: '#D9B36C',
    pillarAccent: '#3B0916',
    carpetColor: '#4A0D1C',
    floralColors: ['#9E2A47', '#F2D2D8', '#E5B96B'],
    foliageColor: '#274E30',
    ambientLight: '#FFEBD6',
    keyLight: '#FFCC80',
    uplightColor: '#E89B4C',
    uplightIntensity: 2.4,
    archStyle: 'royal-scallop',
  },
  {
    id: 'colourful-celebration',
    name: 'Colourful Celebration',
    subtitle: 'Festive Sangeet & Balloon Reception',
    description:
      'Vibrant saffron, magenta, peacock-teal, and marigold floral cascades celebrating joyful music and family gatherings.',
    drapePrimary: '#B8255F',
    drapeSecondary: '#E89B25',
    pillarColor: '#F3E5CF',
    pillarAccent: '#1F6F6D',
    carpetColor: '#8E1D4C',
    floralColors: ['#F28C28', '#D6337A', '#F5D033'],
    foliageColor: '#2B6E44',
    ambientLight: '#FFF4E2',
    keyLight: '#FFD99E',
    uplightColor: '#FF7EA8',
    uplightIntensity: 2.1,
    archStyle: 'festive-garland',
  },
];

export type ServiceSceneId =
  | 'wedding-arrangements'
  | 'catering'
  | 'food-counters'
  | 'decoration'
  | 'entertainment'
  | 'photography'
  | 'reception';

export interface ServiceShowcaseItem {
  id: ServiceSceneId;
  title: string;
  tamilTitle: string;
  catalogueName: string;
  tagline: string;
  description: string;
  highlights: string[];
  availability: 'Available in Bulk & Individual Orders';
  accentColor: string;
}

export const SERVICE_SHOWCASE_ITEMS: ServiceShowcaseItem[] = [
  {
    id: 'wedding-arrangements',
    title: 'Wedding Arrangements',
    tamilTitle: 'கல்யாண வீடு முழு ஏற்பாடுகள்',
    catalogueName: 'Complete & Individual Wedding Contracts',
    tagline: 'Everything arranged together or individually on order',
    description:
      'Complete celebration planning under proprietor H. Barnabass—combining bridal swing & mandap setups, stage decoration, dining, live counters, music, and guest hospitality.',
    highlights: [
      'Complete wedding packages & individual bookings',
      'Bridal swing & mandap stage setups',
      'Coordinated Trichy event execution',
    ],
    availability: 'Available in Bulk & Individual Orders',
    accentColor: '#7A1931',
  },
  {
    id: 'catering',
    title: 'Catering & Ceremonial Fruits',
    tamilTitle: 'கேட்டரிங் சர்வீஸ் & பழ வகைகள்',
    catalogueName: 'Catering Service & Ceremonial Fruit Baskets',
    tagline: 'Traditional banana-leaf feasts & festive fruit spreads',
    description:
      'Full South Indian banana-leaf catering service paired with ceremonial fruit baskets and fruit salad counters arranged cleanly for weddings and family gatherings.',
    highlights: [
      'Traditional banana-leaf feast service',
      'Ceremonial fruit baskets (விழாவிற்கான பழ வகைகள்)',
      'Freshly plated fruit salad & water service',
    ],
    availability: 'Available in Bulk & Individual Orders',
    accentColor: '#2E5A36',
  },
  {
    id: 'food-counters',
    title: 'Food & Refreshment Counters',
    tamilTitle: 'Le Scoopé ஐஸ்கிரீம் & லைவ் ஸ்டால்கள்',
    catalogueName: 'Le Scoopé Ice Cream, Welcome Juice, Chaat & Snacks',
    tagline: 'Signature live stalls loved by guests of all ages',
    description:
      'Our signature Le Scoopé ice cream counters alongside Welcome Juice, Jigarthanda, Pani Puri, Popcorn, Cotton Candy (Panju Mittai), and Beeda live stalls.',
    highlights: [
      'Le Scoopé™ Ice Cream & Jigarthanda',
      'Welcome Juice, Fruit Salad & Beeda',
      'Popcorn, Cotton Candy & Pani Puri live stalls',
    ],
    availability: 'Available in Bulk & Individual Orders',
    accentColor: '#D9822B',
  },
  {
    id: 'decoration',
    title: 'Decoration & Balloons',
    tamilTitle: 'டெக்கரேஷன் & பலூன் அலங்காரம்',
    catalogueName: 'Stage Decoration & Balloon Arrangements',
    tagline: 'Floral mandaps, swing stages & festive balloon decor',
    description:
      'Floral arches, bridal swing stages, hall backdrop drapes, and vibrant balloon arrangements tailored for weddings, receptions, and birthday celebrations.',
    highlights: [
      'Traditional & floral wedding stage arches',
      'Festive balloon arrangements (பலூன்)',
      'Warm stage & entrance lighting',
    ],
    availability: 'Available in Bulk & Individual Orders',
    accentColor: '#A64B63',
  },
  {
    id: 'entertainment',
    title: 'Music & Drums',
    tamilTitle: 'மேள தாளம் & செண்டை மேளம்',
    catalogueName: 'Mela Thalam & Chenda Melam',
    tagline: 'Auspicious rhythms & energetic traditional ensembles',
    description:
      'Traditional Mela Thalam for auspicious muhurtham moments and high-energy Chenda Melam ensembles to welcome the couple and energize wedding processions.',
    highlights: [
      'Traditional Mela Thalam (மேள தாளம்)',
      'Ceremonial Chenda Melam (செண்டை மேளம்)',
      'Coordinated procession & stage timing',
    ],
    availability: 'Available in Bulk & Individual Orders',
    accentColor: '#B87A28',
  },
  {
    id: 'photography',
    title: 'Photography & Printing',
    tamilTitle: 'போட்டோகிராபி & பிரிண்டிங்',
    catalogueName: 'Photography, Related Media & Printing',
    tagline: 'Capturing every ritual & printing celebration essentials',
    description:
      'Event photography and related coverage paired with custom celebration printing services so every invitation, banner, and memory stays cohesive.',
    highlights: [
      'Wedding & event photography (போட்டோகிராபி)',
      'Related photo/video arrangements',
      'Custom printing services (பிரிண்டிங்)',
    ],
    availability: 'Available in Bulk & Individual Orders',
    accentColor: '#4A2C40',
  },
  {
    id: 'reception',
    title: 'Reception & Welcome',
    tamilTitle: 'வரவேற்பு பெண்கள் & வெல்கம் டால்ஸ்',
    catalogueName: 'Welcome Girls & Welcome Mascot Dolls',
    tagline: 'Joyful, gracious welcome for every guest',
    description:
      'Warm hospitality at the entrance featuring attentive Welcome Girls (hostesses), playful Welcome Dolls (mascot characters) for children & photo moments, and Welcome Juice service.',
    highlights: [
      'Attentive Welcome Girls (வரவேற்பு பெண்கள்)',
      'Playful Welcome Dolls (வெல்கம் டால்ஸ்)',
      'Entrance kuthuvilakku & welcome drinks',
    ],
    availability: 'Available in Bulk & Individual Orders',
    accentColor: '#5C1124',
  },
];

export type VisitingCardCategory =
  | 'All'
  | 'Ice Cream & Live Counters'
  | 'Catering & Fruits'
  | 'Decoration & Print'
  | 'Music, Welcome & Photo';

export interface VisitingCardService {
  id: string;
  tamilName: string;
  englishName: string;
  category: Exclude<VisitingCardCategory, 'All'>;
  sceneId: ServiceSceneId;
  description: string;
  badge?: string;
}

export const VISITING_CARD_SERVICES: VisitingCardService[] = [
  {
    id: 'Ice Cream (Le Scoopé)',
    tamilName: 'ஐஸ்கிரீம் (Le Scoopé)',
    englishName: 'Le Scoopé Ice Cream',
    category: 'Ice Cream & Live Counters',
    sceneId: 'food-counters',
    description: 'Signature Le Scoopé™ Taste of Happiness ice cream service for weddings & receptions.',
    badge: 'Signature',
  },
  {
    id: 'Catering Service',
    tamilName: 'கேட்டரிங் சர்வீஸ்',
    englishName: 'Catering Service',
    category: 'Catering & Fruits',
    sceneId: 'catering',
    description: 'Traditional South Indian banana-leaf feasts and full-course event catering.',
    badge: 'Core Service',
  },
  {
    id: 'Decoration',
    tamilName: 'டெக்கரேஷன்',
    englishName: 'Stage & Mandap Decoration',
    category: 'Decoration & Print',
    sceneId: 'decoration',
    description: 'Floral mandap arches, bridal swing stages, silk drapes, and warm event lighting.',
    badge: 'Core Service',
  },
  {
    id: 'Welcome Juice',
    tamilName: 'வெல்கம் ஜூஸ்',
    englishName: 'Welcome Juice Counter',
    category: 'Ice Cream & Live Counters',
    sceneId: 'food-counters',
    description: 'Chilled, refreshing welcome drinks served graciously as guests arrive at the hall.',
  },
  {
    id: 'Beeda',
    tamilName: 'பீடா',
    englishName: 'Beeda (Paan) Stall',
    category: 'Ice Cream & Live Counters',
    sceneId: 'food-counters',
    description: 'Traditional sweet & celebratory after-feast Beeda counter.',
  },
  {
    id: 'Fruit Salad',
    tamilName: 'புரூட் சாலட்',
    englishName: 'Fruit Salad Counter',
    category: 'Ice Cream & Live Counters',
    sceneId: 'food-counters',
    description: 'Freshly prepared colourful fruit salad bowls served chilled at live stalls.',
  },
  {
    id: 'Popcorn',
    tamilName: 'பாப்கார்ன்',
    englishName: 'Popcorn Stall',
    category: 'Ice Cream & Live Counters',
    sceneId: 'food-counters',
    description: 'Warm, crisp popcorn counter ideal for evening receptions and kids.',
  },
  {
    id: 'Panju Mittai (Cotton Candy)',
    tamilName: 'பஞ்சுமிட்டாய்',
    englishName: 'Cotton Candy (Panju Mittai)',
    category: 'Ice Cream & Live Counters',
    sceneId: 'food-counters',
    description: 'Live spun cotton candy bringing nostalgic festive joy to children and families.',
  },
  {
    id: 'Pani Puri',
    tamilName: 'பானிபூரி',
    englishName: 'Pani Puri Live Counter',
    category: 'Ice Cream & Live Counters',
    sceneId: 'food-counters',
    description: 'Crisp live Pani Puri chaat station served fresh throughout evening functions.',
  },
  {
    id: 'Jigarthanda',
    tamilName: 'ஜிகர்தண்டா',
    englishName: 'Jigarthanda Counter',
    category: 'Ice Cream & Live Counters',
    sceneId: 'food-counters',
    description: 'Classic rich South Tamil Nadu Jigarthanda refreshment counter.',
  },
  {
    id: 'Printing',
    tamilName: 'பிரிண்டிங்',
    englishName: 'Printing Services',
    category: 'Decoration & Print',
    sceneId: 'photography',
    description: 'Wedding invitations, welcome boards, and event printing coordinated seamlessly.',
  },
  {
    id: 'Balloon Decoration',
    tamilName: 'பலூன்',
    englishName: 'Balloon Decoration',
    category: 'Decoration & Print',
    sceneId: 'decoration',
    description: 'Vibrant balloon arches, columns, and clusters for receptions, birthdays & showers.',
  },
  {
    id: 'Mela Thalam',
    tamilName: 'மேள தாளம்',
    englishName: 'Mela Thalam',
    category: 'Music, Welcome & Photo',
    sceneId: 'entertainment',
    description: 'Auspicious traditional South Indian music & percussion ensemble for weddings.',
  },
  {
    id: 'Chenda Melam',
    tamilName: 'செண்டை மேளம்',
    englishName: 'Chenda Melam',
    category: 'Music, Welcome & Photo',
    sceneId: 'entertainment',
    description: 'Grand, energetic Chenda Melam troupe for bridal welcomes and processions.',
  },
  {
    id: 'Ceremonial Fruits',
    tamilName: 'விழாவிற்கான பழ வகைகள்',
    englishName: 'Ceremonial Fruit Varieties & Baskets',
    category: 'Catering & Fruits',
    sceneId: 'catering',
    description: 'Auspicious seasonal fruit assortments and decorative fruit baskets for rituals.',
  },
  {
    id: 'Welcome Dolls',
    tamilName: 'வெல்கம் டால்ஸ்',
    englishName: 'Welcome Dolls (Mascots)',
    category: 'Music, Welcome & Photo',
    sceneId: 'reception',
    description: 'Cheerful costumed welcome dolls greeting guests and delighting children at the entrance.',
  },
  {
    id: 'Welcome Girls',
    tamilName: 'வரவேற்பு பெண்கள்',
    englishName: 'Welcome Girls (Hostesses)',
    category: 'Music, Welcome & Photo',
    sceneId: 'reception',
    description: 'Gracious welcome hostesses assisting guests at the mandapam entrance and reception.',
  },
  {
    id: 'Photography & Related',
    tamilName: 'போட்டோகிராபி மற்றும் இதர வகைகள்',
    englishName: 'Photography & Related Services',
    category: 'Music, Welcome & Photo',
    sceneId: 'photography',
    description: 'Wedding photography, video coverage, and related celebration documentation.',
  },
];

export interface SelectableBookingService {
  id: string;
  label: string;
  tamilLabel: string;
  category: 'Core' | 'Counters & Music';
}

export const BOOKING_SERVICES: SelectableBookingService[] = VISITING_CARD_SERVICES.map(
  (item) => ({
    id: item.id,
    label: item.englishName,
    tamilLabel: item.tamilName,
    category:
      item.category === 'Catering & Fruits' || item.category === 'Decoration & Print'
        ? 'Core'
        : 'Counters & Music',
  })
);

export const BUSINESS_CONTACT = {
  brandName: "Antony's Kalyana Veedu",
  brandTamil: "Antony's கல்யாண வீடு",
  iceCreamBrand: 'Le Scoopé™',
  iceCreamTagline: 'Taste Of Happiness',
  proprietor: 'H. Barnabass',
  proprietorRole: 'Event Planner',
  tamilTagline: 'உங்கள் திருப்தியே ! எங்களின் லாபம் !!',
  orderNoteTamil:
    'ஆர்டரின் பெயரில் மொத்தமாகவும், தனித்தனியாகவும் சிறப்பாக செய்து தரப்படும்...',
  orderNoteEnglish:
    'All services arranged to order — both as complete event packages and individually.',
  city: 'Trichy - 23 (Tiruchirappalli)',
  address: '74, Kaliamman Kovil Street, Near IPA Church, Kajamalai, Trichy - 23',
  phonePrimaryDisplay: '+91 98424 23456',
  phonePrimaryRaw: '919842423456',
  phoneSecondaryDisplay: '+91 98424 78910',
  phoneSecondaryRaw: '919842478910',
  mapEmbedUrl:
    'https://www.google.com/maps?q=74+Kaliamman+Kovil+Street+Kajamalai+Tiruchirappalli+620023&output=embed',
};

export interface StoryStage {
  stageNumber: number;
  code: string;
  title: string;
  headline: string;
  description: string;
  highlight: string;
}

export const STORY_STAGES: StoryStage[] = [
  {
    stageNumber: 1,
    code: 'STAGE 1 — THE CELEBRATION',
    title: 'The Celebration',
    headline: 'A sacred mandap awakens in warm brass light.',
    description:
      'Turned temple pillars, glowing kuthuvilakku lamps, and auspicious florals set the rhythm of a Trichy family wedding.',
    highlight: 'Mandap architecture & ceremonial entrance',
  },
  {
    stageNumber: 2,
    code: 'STAGE 2 — THE ARRANGEMENTS',
    title: 'The Arrangements',
    headline: 'Drapes, floral arches, balloons, and lighting tailored to your hall.',
    description:
      'From crimson-and-gold muhurtham backdrops to ivory orchid reception stages and balloon arches, every visual element is composed around your venue.',
    highlight: 'Bespoke themes & floral craft',
  },
  {
    stageNumber: 3,
    code: 'STAGE 3 — THE SERVICES',
    title: 'The Services',
    headline: 'From banana-leaf feasts to Le Scoopé ice cream & Chenda Melam.',
    description:
      'Traditional catering, Welcome Juice, Jigarthanda, Pani Puri, Popcorn, Panju Mittai, Beeda, Mela Thalam, Welcome Dolls, Welcome Girls, and Photography.',
    highlight: 'Complete visiting card service suite',
  },
  {
    stageNumber: 4,
    code: 'STAGE 4 — THE EXPERIENCE',
    title: 'The Experience',
    headline: 'Book a complete wedding package or pick individual counters.',
    description:
      'True to our promise—“ஆர்டரின் பெயரில் மொத்தமாகவும், தனித்தனியாகவும் சிறப்பாக செய்து தரப்படும்”—choose full event management or individual services.',
    highlight: 'Bulk or individual orders',
  },
  {
    stageNumber: 5,
    code: 'STAGE 5 — THE BOOKING',
    title: 'The Booking',
    headline: 'Connect directly with H. Barnabass on WhatsApp.',
    description:
      'Select your services and stage concept, then message 98424 23456 or 98424 78910 directly to confirm dates and bespoke pricing.',
    highlight: 'Direct WhatsApp consultation',
  },
];
