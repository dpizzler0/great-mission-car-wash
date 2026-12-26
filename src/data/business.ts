export const BUSINESS = {
  name: 'Great Mission Car Wash',
  shortName: 'Great Mission',
  tagline: '24-Hour Self-Service Car Wash in Ontario, CA',
  established: 2012,
  owner: 'Tony T.',
  addressLine1: '5511 W Mission Blvd',
  addressLine2: 'Ontario, CA 91762',
  fullAddress: '5511 W Mission Blvd, Ontario, CA 91762',
  plusCode: '3848+66 Ontario, California',
  phoneDisplay: '(909) 248-1698',
  phoneHref: 'tel:+19092481698',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Great+Mission+Car+Wash+5511+W+Mission+Blvd+Ontario+CA+91762',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=5511+W+Mission+Blvd,+Ontario,+CA+91762',
  mapsEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=-117.6898%2C34.0528%2C-117.6792%2C34.0584&layer=mapnik&marker=34.055573%2C-117.684477',
  googleShareUrl: 'https://share.google/q9jgQ350Xhs27uuxb',
  yelpUrl: 'https://www.yelp.com/biz/great-mission-car-wash-ontario-2',
  yelpPhotosUrl: 'https://www.yelp.com/biz_photos/great-mission-car-wash-ontario-2',
  ratings: {
    google: { score: '4.0', count: 311, label: 'Google' },
    yelp: { score: '3.3', count: 19, label: 'Yelp' },
  },
  hoursLabel: 'Open 24 Hours · Every Day',
  holidayNote: 'Christmas and New Year’s Eve hours may vary — call ahead if visiting on a holiday.',
};

export interface WashStep {
  id: string;
  order: number;
  name: string;
  spanish: string;
  dialLabel: string;
  swatch: string;
  swatchSoft: string;
  tool: string;
  summary: string;
  tip: string;
  quickSec: number;
  bonusSec: number;
  angleDeg: number;
}

export const WASH_STEPS: WashStep[] = [
  {
    id: 'tire-cleaner',
    order: 1,
    name: 'Tire Cleaner',
    spanish: 'Producto de limpieza para los neumáticos',
    dialLabel: 'TIRE CLEANER',
    swatch: '#334155',
    swatchSoft: '#F1F5F9',
    tool: 'High-pressure wand',
    summary: 'Low-pressure degreaser formulated for brake dust, road grime, and sidewall buildup.',
    tip: 'Hit dry tires and lower wheel wells first so the cleaner can dwell while you prep.',
    quickSec: 30,
    bonusSec: 60,
    angleDeg: -135,
  },
  {
    id: 'presoak',
    order: 2,
    name: 'Presoak',
    spanish: 'Remojo previo',
    dialLabel: 'PRESOAK',
    swatch: '#DB2777',
    swatchSoft: '#FDF2F8',
    tool: 'High-pressure wand',
    summary: 'Loosens bugs, dust, and baked-on Ontario freeway dirt across paintwork and glass.',
    tip: 'Start at the lower panels and work upward in even passes so the solution stays put.',
    quickSec: 45,
    bonusSec: 90,
    angleDeg: -90,
  },
  {
    id: 'soap',
    order: 3,
    name: 'High Pressure Soap',
    spanish: 'Jabón',
    dialLabel: 'HIGH PRESSURE SOAP',
    swatch: '#DC2626',
    swatchSoft: '#FEF2F2',
    tool: 'High-pressure wand',
    summary: 'Primary heated wash cycle combining pressurized water with deep-cleaning detergent.',
    tip: 'Hold the nozzle 12–18 inches from paint and spray from the roof down toward the wheels.',
    quickSec: 75,
    bonusSec: 150,
    angleDeg: -45,
  },
  {
    id: 'foam-brush',
    order: 4,
    name: 'Foam Brush',
    spanish: 'Cepillo de espuma',
    dialLabel: 'FOAM BRUSH',
    swatch: '#0284C7',
    swatchSoft: '#F0F9FF',
    tool: 'Foaming brush handle',
    summary: 'Thick suds for stubborn film and bug splatter. Rainbow triple foam is also featured at the bays.',
    tip: 'Blast the brush bristles with high-pressure rinse first to clear out any leftover grit.',
    quickSec: 45,
    bonusSec: 120,
    angleDeg: 0,
  },
  {
    id: 'rinse',
    order: 5,
    name: 'Rinse',
    spanish: 'Enjuague',
    dialLabel: 'RINSE',
    swatch: '#D97706',
    swatchSoft: '#FFFBEB',
    tool: 'High-pressure wand',
    summary: 'Flushes away suds, dissolved road film, and tire cleaner from seams and trim.',
    tip: 'Sweep downward along window moldings, mirrors, and grille slats so soap does not drip later.',
    quickSec: 60,
    bonusSec: 135,
    angleDeg: 45,
  },
  {
    id: 'wax',
    order: 6,
    name: 'Wax',
    spanish: 'Cera',
    dialLabel: 'WAX',
    swatch: '#059669',
    swatchSoft: '#ECFDF5',
    tool: 'High-pressure wand',
    summary: 'Adds a light hydrophobic coat to help water bead off paint and reduce dust cling.',
    tip: 'Light, continuous coverage is plenty—avoid lingering on one panel.',
    quickSec: 25,
    bonusSec: 75,
    angleDeg: 90,
  },
  {
    id: 'spot-free',
    order: 7,
    name: 'Spot Free Rinse',
    spanish: 'Enjuague final',
    dialLabel: 'SPOT FREE RINSE',
    swatch: '#0D9488',
    swatchSoft: '#F0FDFA',
    tool: 'High-pressure wand',
    summary: 'Final low-mineral rinse designed to minimize water spots as the finish dries in SoCal heat.',
    tip: 'Step back slightly for a gentle sheet rinse, then wipe rear glass with a clean microfiber towel.',
    quickSec: 20,
    bonusSec: 90,
    angleDeg: 135,
  },
  {
    id: 'stop',
    order: 8,
    name: 'Stop / Off',
    spanish: 'Alto',
    dialLabel: 'STOP',
    swatch: '#B83629',
    swatchSoft: '#FDF2F0',
    tool: 'Rotary selector',
    summary: 'Ends the active spray cycle cleanly—essential before hanging up your wand or finishing a card session.',
    tip: 'When using card or tap terminals, press the stop button on the reader when done and verify the screen clears.',
    quickSec: 0,
    bonusSec: 0,
    angleDeg: 180,
  },
];

export interface RateItem {
  label: string;
  price: string;
  note?: string;
}

export interface StationCard {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  accent: 'mission' | 'hydro' | 'sun' | 'brick';
  items: RateItem[];
  footnote: string;
}

export const STATION_CARDS: StationCard[] = [
  {
    id: 'self-serve-bays',
    badge: 'Open 24 Hours',
    title: 'Self-Serve Wash Bays',
    subtitle: 'IDX Big Time BT900 meter boxes with 8-cycle rotary selector & rainbow triple foam.',
    accent: 'mission',
    items: [
      { label: 'Meter Start (posted sticker)', price: '$2.00', note: 'Time varies by current meter rate' },
      { label: 'Bonus Time Offer (posted sign)', price: '$5.00', note: '12 min bonus posted in bay' },
      { label: 'Bills & Coins Accepted', price: '$1 / $5 / $10 / $20', note: 'Quarters accepted · no change given at bay' },
      { label: 'Card & Tap Terminals', price: 'Visa / MC / Debit', note: 'Check hold notice before tapping' },
    ],
    footnote: 'Posted bay sign: insert $5 for 12 min bonus time (15-second window to add funds). Confirm current timer rate on-site.',
  },
  {
    id: 'vacuum-island',
    badge: 'ULTRA 5-in-1',
    title: 'Vacuum, Shampoo & Scent',
    subtitle: 'Multiple vacuum islands lined along Mission Blvd for quick interior refreshes.',
    accent: 'hydro',
    items: [
      { label: 'Standard Vacuum', price: '$1.00', note: 'Posted ULTRA station label' },
      { label: 'Turbo Vacuum', price: '$1.50', note: 'Extra suction cycle' },
      { label: 'Shampoo / Spot Remover', price: '$2.00', note: 'Seats, carpets & floor mats' },
      { label: 'Fragrance Spray', price: '$1.00', note: 'Wild Cherry · French Vanilla · New Car' },
    ],
    footnote: 'Accepts dollar coins & 25¢ quarters. On-site signage lists posted rates; verify before starting.',
  },
  {
    id: 'truck-rv-catwalk',
    badge: 'Oversized Welcome',
    title: 'Truck & RV Catwalk Bay',
    subtitle: 'Raised concrete platform with stainless handrail so tall vehicles are easy to reach.',
    accent: 'sun',
    items: [
      { label: 'Lifted Trucks & SUVs', price: 'Walk-up access', note: 'Wash roofs & beds safely' },
      { label: 'RVs & Work Vans', price: 'High-clearance bay', note: 'Reaches upper trim easily' },
      { label: 'Built-in Mat Holders', price: '4 wall clamps', note: 'Clip & blast rubber floor mats' },
      { label: 'Hot Air Dryer', price: 'Motorcycles & mats', note: 'Listed for fast blow-drying' },
    ],
    footnote: 'Please keep heavy mud deposits and engine degreasing out of wash bays per posted signage.',
  },
  {
    id: 'vending-ice',
    badge: 'Convenience Corner',
    title: 'Vending, Change & Ice',
    subtitle: 'Grab wash supplies, break bills for quarters, check tire air, or pick up bagged ice.',
    accent: 'brick',
    items: [
      { label: 'Bill-to-Quarter Changers', price: '$1–$20 bills', note: 'Dispenses 25¢ quarters (or $1 coins)' },
      { label: 'AMTEC Supply Vending', price: 'Towels & care', note: 'Prices marked per slot' },
      { label: 'Kooler ICE Machine', price: '10 lb / 2×10 lb', note: 'Bagged ice only · no water service' },
      { label: 'Tire Air Hose', price: 'With gauge', note: 'Available on-site' },
    ],
    footnote: 'Bring a couple of $1s or $5s and a microfiber towel as backup during busy weekends.',
  },
];

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  source: 'Yelp' | 'Google';
  quote: string;
  highlight: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'frank-c',
    author: 'Frank C.',
    rating: 5,
    date: 'Dec 31, 2018',
    source: 'Yelp',
    highlight: 'Plenty of time for a large SUV',
    quote:
      'This very large self-service car wash facility is fantastic and is open 24/7. For inserting a $5 bill, you get 12 minutes, which is way more than enough time to soap, foam brush, tire scrub, rinse, wax, and "spot-free" rinse a large SUV with a high pressure hose.',
  },
  {
    id: 'jeannie-d',
    author: 'Jeannie D.',
    rating: 5,
    date: 'Apr 28, 2021',
    source: 'Yelp',
    highlight: 'Loves the color foam soap',
    quote:
      "For $5, you get ample of time to wash your car. Everything was easy to use and understand. I have to say I love the power washer and the color foam soap that is used. Will be back here again soon. The only thing I'd advise is to bring $5s and $1s in case you need more time and not have to go looking for change because sometimes the change machine is out.",
  },
  {
    id: 'ruth-h',
    author: 'Ruth H.',
    rating: 5,
    date: 'Recent Google review',
    source: 'Google',
    highlight: 'Clean lot & soapy brushes',
    quote:
      "You can't beat $5 do it yourself car wash. Everything works great all the time. The place is clean and the brushes always give a lot of soap.",
  },
  {
    id: 'reyna-f',
    author: 'Reyna F.',
    rating: 3,
    date: 'Recent Google review',
    source: 'Google',
    highlight: 'Clean towels & decent vacuums',
    quote:
      'they got the job done but my car still had some spots on the back window after I dried it, kinda anoying since it’s not cheap. the vacuum area was decent and the towels were clean so that was a plus, definately something I appreciated.',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  credit: string;
  date: string;
  span?: string;
  aspect?: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'exterior-wide',
    src: './assets/exterior-wide.jpg',
    alt: 'Wide daylight exterior of Great Mission Car Wash in Ontario, CA showing open wash bays, vacuum islands, palm trees, and Kooler ICE machine.',
    title: 'Wide Open Facility on W. Mission Blvd',
    caption: 'Drive-through bays, vacuum islands, and Kooler ICE right off Mission Blvd.',
    credit: 'Yuanyuan T. · Yelp',
    date: 'Jul 2023',
    span: 'md:col-span-2 md:row-span-2',
    aspect: 'aspect-[16/10] md:aspect-auto md:h-full',
  },
  {
    id: 'rainbow-foam',
    src: './assets/rainbow-foam.jpg',
    alt: 'Rainbow triple foam being sprayed onto a white sedan inside a self-service wash bay at Great Mission Car Wash.',
    title: 'Rainbow Triple Foam',
    caption: 'Thick color foam covering a white sedan in the open wash bay.',
    credit: 'Florine T. · Yelp',
    date: 'Nov 2022',
    aspect: 'aspect-[4/3] md:aspect-[4/5]',
  },
  {
    id: 'wash-bay-sedan',
    src: './assets/wash-bay-sedan.jpg',
    alt: 'Driver spraying soapy foam onto a blue sedan inside a bright bay at Great Mission Car Wash.',
    title: 'High-Pressure Bay Action',
    caption: 'Spacious open bays with plenty of elbow room around sedans and SUVs.',
    credit: 'Yuanyuan T. · Yelp',
    date: 'Jul 2023',
    aspect: 'aspect-[4/3] md:aspect-[4/5]',
  },
  {
    id: 'rv-catwalk-bay',
    src: './assets/rv-catwalk-bay.jpg',
    alt: 'Raised concrete truck and RV catwalk bay with stainless steel handrail, floor mat holders, and washing instructions board.',
    title: 'Truck & RV Catwalk Bay',
    caption: 'Elevated walkway with handrails plus 4 built-in rubber mat clamps.',
    credit: 'Great Mission Car Wash · Yelp',
    date: 'Apr 2013',
    span: 'md:col-span-2',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'storefront-sign',
    src: './assets/storefront-sign.jpg',
    alt: 'Storefront sign reading Great Mission Car Wash next to Vending and Change station, vacuum islands, and U.S. flag.',
    title: 'Storefront, Vacuums & Change Arch',
    caption: 'Clearly signed Vending & Change alcove facing the vacuum lane.',
    credit: 'Yuanyuan T. · Yelp',
    date: 'Jul 2023',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'wash-menu-board',
    src: './assets/wash-menu-board.jpg',
    alt: 'Close-up of bay wall showing Big Time meter box and color-coded bilingual Washing Instructions sign.',
    title: 'Color-Coded Bay Instructions',
    caption: 'Bilingual English/Spanish washing menu right beside the Big Time timer.',
    credit: 'Great Mission Car Wash · Yelp',
    date: 'Apr 2013',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'vending-change',
    src: './assets/vending-change.jpg',
    alt: 'AMTEC supply vending machine flanked by bill changers dispensing 25-cent quarters.',
    title: 'AMTEC Vending & Bill Changers',
    caption: 'Two quarter changers and an on-site car care vending machine.',
    credit: 'Great Mission Car Wash · Yelp',
    date: 'Mar 2013',
    aspect: 'aspect-[16/10]',
  },
  {
    id: 'kooler-ice',
    src: './assets/kooler-ice.jpg',
    alt: 'Kooler ICE bagged ice vending machine mounted in the brick bay alcove.',
    title: 'Kooler ICE Station',
    caption: 'Convenient bagged ice vending right beside the catwalk bay.',
    credit: 'Great Mission Car Wash · Yelp',
    date: 'Apr 2013',
    aspect: 'aspect-[16/10]',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What are your hours?',
    answer:
      'Great Mission Car Wash is open 24 hours a day, 7 days a week—Monday through Sunday. Holiday hours on Christmas and New Year’s Eve may differ, so feel free to call (909) 248-1698 if you plan to stop by late on a holiday.',
  },
  {
    question: 'How does pricing work in the self-serve bays?',
    answer:
      'Wash bays run on time-based IDX Big Time meter boxes. Posted machine labels show a $2.00 starting meter and a $5.00 bonus offer for 12 minutes of wash time (with a 15-second window to insert bills for the bonus; bill acceptors do not give change). Confirm current rates directly at the meter before starting.',
  },
  {
    question: 'Do you accept credit cards, debit cards, or tap-to-pay?',
    answer:
      'Yes—credit and debit cards are accepted alongside coins and cash ($1, $5, $10, and $20 bills at the bay meters), and stall readers also offer tap-to-pay. Pro tip: card/tap readers may place a pre-authorization hold (reviewers note holds up to $20), so always check the screen prompts before tapping and press Stop when you finish. Bringing a couple of $1s and $5s as backup is also smart.',
  },
  {
    question: 'Can I wash a lifted truck, van, trailer, or RV here?',
    answer:
      'Yes. We have a dedicated raised concrete catwalk bay with stainless steel handrails so you can comfortably wash the roofs of lifted trucks, SUVs, vans, and RVs. Four rubber floor mat holders are mounted right on the platform wall too.',
  },
  {
    question: 'Which wash cycles are on the rotary dial?',
    answer:
      'Each bay features a color-coded bilingual (English/Spanish) menu: Tire Cleaner, Presoak, High Pressure Soap, Foam Brush (with rainbow triple foam featured on-site), Rinse, Wax, Spot Free Rinse, and Stop.',
  },
  {
    question: 'What vacuum, drying, and vending options are on-site?',
    answer:
      'Vacuum islands feature ULTRA 5-in-1 stations (posted labels list $1.00 vacuum, $1.50 turbo vacuum, $2.00 shampoo/spot remover, and $1.00 fragrance in Wild Cherry, French Vanilla, or New Car). On-site amenities also include an AMTEC supply vending machine, quarter bill changers, a hot air dryer for motorcycles and carpets, a tire air hose with gauge, and a Kooler ICE bagged ice machine (ice only—no water refill service).',
  },
  {
    question: 'Is there a restroom on-site?',
    answer:
      'No—there is no public restroom at Great Mission Car Wash, and there is no full-service tunnel or detailing shop; this is a self-service open-bay facility.',
  },
  {
    question: 'Are there any rules about mud or engine washing?',
    answer:
      'Yes. Posted signs inside the bays ask drivers not to wash heavy mud deposits or perform engine degreasing in the stalls so the bays stay clean and ready for the next vehicle.',
  },
  {
    question: 'What if I need assistance or hit a machine issue?',
    answer:
      'Call (909) 248-1698. Because self-service bill changers and vending machines can occasionally run low during busy hours, we recommend keeping a few $1 or $5 bills and your own microfiber drying towel handy in your trunk.',
  },
];
