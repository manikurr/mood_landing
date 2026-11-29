export interface StudioHoursRow {
  days: string;
  hours: string;
}

export interface StudioInfo {
  name: string;
  tagline: string;
  floor: string;
  building: string;
  neighborhood: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  email: string;
  emailHref: string;
  parkingNote: string;
  privateSuiteNote: string;
  hours: StudioHoursRow[];
}

export interface StudioSpecialist {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  bio: string;
}

export interface ServiceMenuItem {
  id: string;
  category: string;
  name: string;
  durationMins: number;
  price: number;
  description: string;
}

export interface ExtraProduct {
  id: string;
  name: string;
  subtitle: string;
  price: number;
}

export interface StudioPackage {
  id: string;
  title: string;
  duration: string;
  price: number;
  savings: string;
  includes: string[];
  serviceIds: string[];
}

export interface PromoCodeEntry {
  code: string;
  discountPercent: number;
  label: string;
  minGuests: number;
}

export interface StudioFaq {
  q: string;
  a: string;
}

export const STUDIO_INFO: StudioInfo = {
  name: 'Mood Studio',
  tagline: 'Hair Couture, Nail Architecture, Dermal Care & Executive Barbering',
  floor: '14th Floor, GTC Tower',
  building: 'Global Trade Centre (GTC), Waiyaki Way & Chiromo Lane',
  neighborhood: 'Westlands, Nairobi, Kenya',
  phone: '+254 709 482 100',
  phoneHref: 'tel:+254709482100',
  whatsapp: '+254 709 482 100',
  email: 'concierge@moodstudio.co.ke',
  emailHref: 'mailto:concierge@moodstudio.co.ke',
  parkingNote:
    'Complimentary 3-hour validated basement parking on GTC Level B2. Take the Retail & Wellness lift bank directly to Floor 14.',
  privateSuiteNote:
    'Discreet, curtain-screened private styling and hijab-friendly suites are available at no additional charge upon request.',
  hours: [
    { days: 'Monday to Friday', hours: '9:00 AM - 8:00 PM' },
    { days: 'Saturday', hours: '9:00 AM - 8:00 PM' },
    { days: 'Sunday & Public Holidays', hours: '10:00 AM - 6:00 PM' },
  ],
};

export const STUDIO_SPECIALISTS: StudioSpecialist[] = [
  {
    id: 'any-specialist',
    name: 'First Available Master Specialist',
    role: 'Matched to Your Selected Treatments',
    specialty: 'All Suites',
    experience: 'Senior Roster',
    bio: 'Automatically pairs each service in your visit with our lead specialist in hair, nails, skin, or barbering.',
  },
  {
    id: 'flani-poetic',
    name: 'Flani Poetic',
    role: 'Creative Hair Director',
    specialty: 'Hair Styling',
    experience: '11 Years Experience',
    bio: 'Editorial silk presses, precision textured cuts, custom wig architecture, and damage-free bridal styling.',
  },
  {
    id: 'zawadi-kamau',
    name: 'Zawadi Kamau',
    role: 'Master Colorist & Bond Specialist',
    specialty: 'Hair Color',
    experience: '9 Years Experience',
    bio: 'Certified Olaplex and Davines colorist specializing in lived-in balayage, copper glosses, and curl-safe lightening.',
  },
  {
    id: 'neema-omondi',
    name: 'Neema Omondi',
    role: 'Lead Nail & Dermal Aesthetician',
    specialty: 'Nails',
    experience: '8 Years Experience',
    bio: 'BIAB builder gel structure, minimalist nail art, brow lamination, and barrier-repair facial rituals.',
  },
  {
    id: 'kariuki-mwangi',
    name: 'Kariuki Mwangi',
    role: 'Head Executive Barber',
    specialty: 'Barbershop',
    experience: '10 Years Experience',
    bio: 'Razor skin fades, eucalyptus hot-towel straight-razor shaves, and botanical beard conditioning.',
  },
];

export const SERVICE_CATEGORIES: string[] = [
  'Hair Cut',
  'Hair Styling',
  'Hair Color',
  'Hair Treatment',
  'Barbershop',
  'Facials',
  'Nails',
];

export const SERVICE_MENU_ITEMS: ServiceMenuItem[] = [
  {
    id: 'precision-cut',
    category: 'Hair Cut',
    name: 'Precision Cut & Silk Finish',
    durationMins: 60,
    price: 2500,
    description: 'Consultation, Davines botanical wash, scalp acupressure, tailored cut, and tension blow-dry.',
  },
  {
    id: 'curly-sculpt-cut',
    category: 'Hair Cut',
    name: 'Curl-by-Curl Dry Sculpt & Hydration',
    durationMins: 75,
    price: 3500,
    description: 'Dry shape cut for coils and curls followed by steam hydration and diffused definition.',
  },
  {
    id: 'trim-conditioning',
    category: 'Hair Cut',
    name: 'Split-End Dusting & Conditioning',
    durationMins: 45,
    price: 2000,
    description: 'Health-preserving micro-trim paired with a Davines NOUNOU nourishing mask.',
  },
  {
    id: 'fringe-sculpt',
    category: 'Hair Cut',
    name: 'Express Fringe & Face-Frame Shape',
    durationMins: 25,
    price: 850,
    description: 'Between-visit neckline, curtain bang, or face-framing refresh.',
  },
  {
    id: 'signature-silk-press',
    category: 'Hair Styling',
    name: 'Signature Thermal Silk Press',
    durationMins: 90,
    price: 3000,
    description: 'Humidity-shielded blowout and ceramic press with heat-protectant amino complex.',
  },
  {
    id: 'bridal-editorial-updo',
    category: 'Hair Styling',
    name: 'Bridal & Red-Carpet Architectural Updo',
    durationMins: 90,
    price: 5500,
    description: 'Bespoke pinned silhouette engineered to hold from morning ceremony through evening reception.',
  },
  {
    id: 'seamless-extensions',
    category: 'Hair Styling',
    name: 'Seamless Microlink / Tape-In Installation',
    durationMins: 150,
    price: 6500,
    description: 'Tension-free extension placement, custom blending cut, and gloss finish (hair priced by length).',
  },
  {
    id: 'knotless-braids',
    category: 'Hair Styling',
    name: 'Luxury Knotless Waist-Length Braids',
    durationMins: 180,
    price: 5000,
    description: 'Scalp-soothing peppermint prep, neat parting, and featherlight knotless finish.',
  },
  {
    id: 'full-balayage-gloss',
    category: 'Hair Color',
    name: 'Dimensional Balayage & Olaplex Gloss',
    durationMins: 165,
    price: 8500,
    description: 'Hand-painted sunlit dimension protected at every stage with Olaplex No.1 & No.2 bond builders.',
  },
  {
    id: 'root-touch-up',
    category: 'Hair Color',
    name: 'Ammonia-Free Root Coverage & Blowout',
    durationMins: 90,
    price: 3800,
    description: 'Luminous grey coverage or root match using gentle Davines Mask with Vibrachrom.',
  },
  {
    id: 'dimensional-highlights',
    category: 'Hair Color',
    name: 'Foil Highlights & Custom Toner',
    durationMins: 150,
    price: 6500,
    description: 'Multi-tonal placement balanced with a custom-mixed cool or warmshine toner.',
  },
  {
    id: 'toner-shine-refresh',
    category: 'Hair Color',
    name: 'Translucent Espresso / Honey Gloss Refresh',
    durationMins: 45,
    price: 2500,
    description: 'Restores mirror-like shine and neutralizes brassiness between major color appointments.',
  },
  {
    id: 'olaplex-bond-repair',
    category: 'Hair Treatment',
    name: 'Complete Olaplex Stand-Alone Bond Ritual',
    durationMins: 60,
    price: 4000,
    description: 'Two-step molecular disulfide bond reconstruction for heat, color, or chemically stressed hair.',
  },
  {
    id: 'hydration-steam-spa',
    category: 'Hair Treatment',
    name: 'Ozone Micro-Mist Hydration Spa',
    durationMins: 50,
    price: 2800,
    description: 'Opens the hair cuticle gently with warm ozone mist so botanical lipids penetrate deeply.',
  },
  {
    id: 'scalp-detox-ritual',
    category: 'Hair Treatment',
    name: 'Rosemary & Clay Scalp Detoxification',
    durationMins: 45,
    price: 2500,
    description: 'Exfoliates buildup, stimulates micro-circulation, and calms dry or sensitive scalps.',
  },
  {
    id: 'keratin-caviar-smooth',
    category: 'Hair Treatment',
    name: 'Amazon Keratin Protein + Caviar Smoothing',
    durationMins: 150,
    price: 9000,
    description: 'Formaldehyde-free frizz elimination and curl softening lasting up to 12 weeks.',
  },
  {
    id: 'executive-skin-fade',
    category: 'Barbershop',
    name: 'Executive Precision Fade & Wash',
    durationMins: 45,
    price: 1800,
    description: 'Scissor-over-comb or zero skin fade, energizing scalp wash, and matte natural finish.',
  },
  {
    id: 'hot-towel-shave',
    category: 'Barbershop',
    name: 'Eucalyptus Hot-Towel Shave & Express Facial',
    durationMins: 50,
    price: 2500,
    description: 'Three warm aromatherapy towels, rich lather shave, cold stone pore seal, and balm.',
  },
  {
    id: 'beard-sculpt-oil',
    category: 'Barbershop',
    name: 'Beard Architecture & Cold-Pressed Oil',
    durationMins: 30,
    price: 1200,
    description: 'Razor line-up, graduated beard shaping, and warm argan-cedarwood conditioning.',
  },
  {
    id: 'full-grooming-package',
    category: 'Barbershop',
    name: 'The GTC Chairman Grooming Ritual',
    durationMins: 80,
    price: 3500,
    description: 'Precision haircut, beard sculpt, black-clay detox mask, ear/brow tidy, and shoulder massage.',
  },
  {
    id: 'radiance-glow-facial',
    category: 'Facials',
    name: 'Vitamin C & Enzyme Radiance Facial',
    durationMins: 60,
    price: 4500,
    description: 'Brightens dull city skin with gentle papaya enzymes, lymphatic drainage, and hyaluronic infusion.',
  },
  {
    id: 'deep-pore-ritual',
    category: 'Facials',
    name: 'Ultrasonic Deep Pore Purifying Facial',
    durationMins: 70,
    price: 4200,
    description: 'Steam extraction, high-frequency antibacterial wand, soothing niacinamide mask, and LED therapy.',
  },
  {
    id: 'classic-lash-set',
    category: 'Facials',
    name: 'Featherlight Cashmere Lash Extensions',
    durationMins: 90,
    price: 5000,
    description: 'Custom eye-mapped 1:1 or soft hybrid lash set designed for effortless daily wear.',
  },
  {
    id: 'brow-lamination-tint',
    category: 'Facials',
    name: 'Architectural Brow Lamination & Tint',
    durationMins: 45,
    price: 2500,
    description: 'Fluffs, aligns, and tints brows with keratin nourishment for 6 to 8 weeks of structure.',
  },
  {
    id: 'gel-builder-manicure',
    category: 'Nails',
    name: 'BIAB Structured Gel Builder Manicure',
    durationMins: 60,
    price: 2500,
    description: 'Russian cuticle care, strengthening builder overlay for natural nail growth, and mirror gel.',
  },
  {
    id: 'luxury-spa-pedicure',
    category: 'Nails',
    name: '14th-Floor Botanical Throne Pedicure',
    durationMins: 65,
    price: 3000,
    description: 'Warm mineral soak, callus smoothing, sugar cane scrub, paraffin heel wrap, and gel polish.',
  },
  {
    id: 'acrylic-sculpted-set',
    category: 'Nails',
    name: 'Bespoke Sculpted Gel-X / Acrylic Extensions',
    durationMins: 90,
    price: 4200,
    description: 'Lightweight custom-shaped nail extensions with French tip or subtle chrome finish.',
  },
  {
    id: 'nail-art-strengthen',
    category: 'Nails',
    name: 'Japanese Nail Recovery & Minimalist Art',
    durationMins: 45,
    price: 2000,
    description: 'Keratin-rich nail bed buffing and hand-painted micro-line art.',
  },
];

export const EXTRA_PRODUCTS: ExtraProduct[] = [
  {
    id: 'signature-creme',
    name: 'Davines OI All In One Milk (135ml)',
    subtitle: 'Take-home Roucou oil leave-in for silkiness & heat protection',
    price: 2800,
  },
  {
    id: 'olaplex-no3-home',
    name: 'Olaplex No.3 Hair Perfector (100ml)',
    subtitle: 'Take-home weekly molecular bond maintenance treatment',
    price: 3600,
  },
  {
    id: 'scalp-neck-melt',
    name: '15-Minute Warm Basalt Neck & Scalp Melt',
    subtitle: 'In-chair tension release added seamlessly to your appointment',
    price: 1200,
  },
  {
    id: 'vip-refreshment-valet',
    name: 'Complimentary GTC Parking Validation & Tea Service',
    subtitle: '3-hour Level B2 parking stamp + iced hibiscus or Kenyan espresso',
    price: 0,
  },
];

export const STUDIO_PACKAGES: StudioPackage[] = [
  {
    id: 'pkg-executive-reset',
    title: 'The Westlands Executive Reset',
    duration: '120 Minutes',
    price: 6800,
    savings: 'Save KES 1,200',
    includes: [
      'Signature Thermal Silk Press or Chairman Barber Cut',
      'BIAB Structured Gel Builder Manicure',
      '15-Minute Warm Basalt Neck & Scalp Melt',
      'Kenyan Single-Origin Espresso & 3-Hour GTC Parking',
    ],
    serviceIds: ['signature-silk-press', 'gel-builder-manicure'],
  },
  {
    id: 'pkg-glow-revival',
    title: 'Crown & Radiance Revival',
    duration: '150 Minutes',
    price: 9200,
    savings: 'Save KES 1,600',
    includes: [
      'Complete Olaplex Stand-Alone Bond Ritual & Blowout',
      'Vitamin C & Enzyme Radiance Facial',
      'Architectural Brow Lamination & Tint',
      'Private Curtain-Screened Sanctuary Suite on Request',
    ],
    serviceIds: ['olaplex-bond-repair', 'radiance-glow-facial', 'brow-lamination-tint'],
  },
  {
    id: 'pkg-bridal-morning',
    title: 'Bridal & Dowry Private Suite',
    duration: 'Half-Day Suite',
    price: 18500,
    savings: 'Includes Trial Consultation',
    includes: [
      'Bridal Architectural Updo or Seamless Extensions Styling',
      'BIAB Manicure & Botanical Throne Pedicure',
      'Featherlight Cashmere Lash Extensions',
      'Dedicated Private Lounge & Champagne/Mocktail Service',
    ],
    serviceIds: ['bridal-editorial-updo', 'gel-builder-manicure', 'luxury-spa-pedicure'],
  },
];

export const PROMO_CODES: Record<string, PromoCodeEntry> = {
  FIRSTMOOD: {
    code: 'FIRSTMOOD',
    discountPercent: 10,
    label: '10% First-Visit Sanctuary Welcome',
    minGuests: 1,
  },
  BRIDAL15: {
    code: 'BRIDAL15',
    discountPercent: 15,
    label: '15% Group & Bridal Party Privilege (3+ Guests)',
    minGuests: 3,
  },
};

export const STUDIO_FAQS: StudioFaq[] = [
  {
    q: 'Where do I park at GTC Building and which lift reaches Mood Studio?',
    a: 'Enter Global Trade Centre (GTC) off Chiromo Lane or Waiyaki Way in Westlands and park on Basement Level B2 near the Retail & Wellness lobby. Take the Retail lift bank directly to the 14th Floor. Bring your ticket to our concierge desk for 3 hours of complimentary validated parking.',
  },
  {
    q: 'Do you offer private styling for hijab-wearing guests or VIP clients?',
    a: 'Yes. We have a serene, enclosed private styling and wash suite at no extra charge. Simply check the private-suite preference during booking or notify our concierge upon arrival.',
  },
  {
    q: 'Which payment methods do you accept at the studio?',
    a: 'We accept M-Pesa Buy Goods / STK Push, Visa, Mastercard, American Express, and corporate wellness accounts. No online card charge is taken before your appointment unless booking a full-studio bridal buyout.',
  },
  {
    q: 'What is your rescheduling and late-arrival policy?',
    a: 'Life in Nairobi traffic happens. You can reschedule or cancel free of charge up to 24 hours before your slot, and we hold appointments for a 15-minute grace window.',
  },
];
