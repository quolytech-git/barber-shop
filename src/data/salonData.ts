export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  price: number;
  category: 'Haircut' | 'Beard' | 'Detailing' | 'Ritual';
  image: string;
  secondaryImage: string;
  highlights: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Skin Fade' | 'Beard Sculpt' | 'Classic Cut' | 'Texture & Braids';
  barber: string;
  duration: string;
  image: string;
  beforeImage?: string;
  featuredOnHome?: boolean;
  instagramHandle?: string;
  likes: string;
}

export interface BarberMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  bio: string;
  image: string;
  availability: string[];
  rating: number;
  clientsServed: string;
  featuredOnHome: boolean;
  socials: {
    instagram: string;
    tiktok: string;
    whatsapp: string;
  };
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  service: string;
  headline: string;
  quote: string;
  date: string;
  rating: number;
  type: 'text' | 'video';
  avatar: string;
  videoPreviewImage?: string;
  duration?: string;
}

export interface PricingTier {
  id: string;
  title: string;
  price: string;
  numericPrice: number;
  duration: string;
  isFeatured?: boolean;
  features: string[];
}

export interface InstagramPost {
  id: string;
  tag: string;
  caption: string;
  image: string;
  likes: string;
}

export const SALON_INFO = {
  brandName: 'ARBËR BARBER',
  displayBrand: 'Arbër Barbershop',
  shortMark: 'AB',
  tagline:
    'An expert men’s grooming atelier in Tirana that sharpens your presence and transforms you into your sharpest self.',
  city: 'Tirana, Albania',
  address: 'Rruga Myslym Shyri 42, 1001 Tiranë, Albania',
  phoneDisplay: '+355 69 420 7788',
  phoneHref: 'tel:+355694207788',
  email: 'rezervo@arberbarber.al',
  hours: 'Mon–Sat: 09:00–20:00',
  sundayHours: 'Sun: VIP Appointments Only',
  instagramHandle: '@arberbarber.al',
  instagramUrl: 'https://instagram.com',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Rruga+Myslym+Shyri,+Tirana,+Albania&output=embed',
};

export const QUOLYTECH_INFO = {
  name: 'QuolyTech®',
  shortName: 'QuolyTech',
  url: 'https://quolytech.com/',
  tagline: "Build the product. We'll keep it running.",
  iconUrl: 'https://cdn.quolytech.com/favicon.png',
};

export const HERO_PILLS = ['Skin Fade', 'Beard Sculpt', 'Hot Towel', 'Precision'] as const;

export const HOME_SERVICES: ServiceItem[] = [
  {
    id: 'precision-haircut',
    number: '01',
    title: 'Service #1',
    subtitle: 'Signature Skin Fade & Scissor Cut',
    description:
      'Adopt an impeccable style with a tailored haircut sculpted to your bone structure, hair texture, and lifestyle.',
    duration: '45 min',
    price: 15,
    category: 'Haircut',
    image: '/images/service-1-cut.jpg',
    secondaryImage: '/images/portfolio-3.jpg',
    highlights: [
      'Personal facial-structure consultation',
      'Zero-gap skin fade or scissor taper',
      'Relaxing wash & matte clay finish',
    ],
  },
  {
    id: 'royal-shave',
    number: '02',
    title: 'Service #2',
    subtitle: 'Straight Razor & Hot Towel Shave',
    description:
      'Enjoy a precise and relaxing straight-razor shave with aromatic eucalyptus steam towels for a clean, glass-smooth finish.',
    duration: '35 min',
    price: 18,
    category: 'Beard',
    image: '/images/service-2-shave.jpg',
    secondaryImage: '/images/portfolio-7.jpg',
    highlights: [
      'Double eucalyptus hot-towel compress',
      'Japanese feather-blade razor contour',
      'Cold alum stone & soothing balm',
    ],
  },
  {
    id: 'detail-lineup',
    number: '03',
    title: 'Service #3',
    subtitle: 'Sharp Edges & Line-Up Mastery',
    description:
      'Redefine your look with crisp geometric edges, beard symmetry, and subtle detailing. Walk out unmistakably fresh.',
    duration: '30 min',
    price: 12,
    category: 'Detailing',
    image: '/images/service-3-detail.jpg',
    secondaryImage: '/images/portfolio-2.jpg',
    highlights: [
      'Cordless gold-blade perimeter lineup',
      'Eyebrow & neck taper cleanup',
      'Argan beard elixir mist',
    ],
  },
];

export const EXTENDED_SERVICES: ServiceItem[] = [
  ...HOME_SERVICES,
  {
    id: 'arber-special-ritual',
    number: '04',
    title: 'Service #4',
    subtitle: 'The Arbër Royal Ritual',
    description:
      'Our flagship 60-minute transformation combining a bespoke skin fade, sculpted beard architecture, steam towel therapy, and charcoal peel.',
    duration: '60 min',
    price: 30,
    category: 'Ritual',
    image: '/images/hero-portrait.jpg',
    secondaryImage: '/images/portfolio-5.jpg',
    highlights: [
      'Tailored haircut + full beard sculpt',
      'Activated charcoal black mask detox',
      'Signature Tirana espresso on arrival',
    ],
  },
  {
    id: 'albanian-dandy',
    number: '05',
    title: 'Service #5',
    subtitle: 'Illyrian Black Dandy Experience',
    description:
      'Complete VIP head-to-shoulder grooming experience: precision cut, keratin beard conditioning, scalp massage, and styling.',
    duration: '75 min',
    price: 45,
    category: 'Ritual',
    image: '/images/portfolio-6.jpg',
    secondaryImage: '/images/service-1-cut.jpg',
    highlights: [
      'Deep scalp hydration & oil therapy',
      'Straight-razor & hot towel sequence',
      'Complimentary touch-up within 7 days',
    ],
  },
  {
    id: 'express-refresh',
    number: '06',
    title: 'Service #6',
    subtitle: 'Executive Beard & Neck Taper',
    description:
      'Designed for busy Tirana founders and travelers needing razor-sharp cheek lines, fade blending, and conditioning in 25 minutes.',
    duration: '25 min',
    price: 14,
    category: 'Beard',
    image: '/images/portfolio-8.jpg',
    secondaryImage: '/images/service-2-shave.jpg',
    highlights: [
      'Symmetrical cheek & jawline carving',
      'Warm lather neck shave',
      'Beard balm hydration lock',
    ],
  },
];

export const SERVICE_ADDONS = [
  { id: 'charcoal-mask', name: 'Activated Charcoal Peel Mask', duration: '+15 min', price: 8 },
  { id: 'hot-towel', name: 'Eucalyptus Hot Towel Steam', duration: '+10 min', price: 6 },
  { id: 'eyebrow-sculpt', name: 'Razor Eyebrow Sculpting', duration: '+5 min', price: 5 },
  { id: 'scalp-detox', name: 'Rosemary Scalp Massage', duration: '+15 min', price: 10 },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Tirana High Skin Fade & Braids',
    category: 'Texture & Braids',
    barber: 'Arbër Hoxha',
    duration: '50 min',
    image: '/images/portfolio-1.jpg',
    beforeImage: '/images/portfolio-4.jpg',
    featuredOnHome: true,
    instagramHandle: '@arberbarber.al',
    likes: '1.4k',
  },
  {
    id: 'p2',
    title: 'Precision Glove Taper & Line-Up',
    category: 'Skin Fade',
    barber: 'Dritan Kola',
    duration: '45 min',
    image: '/images/portfolio-2.jpg',
    beforeImage: '/images/portfolio-8.jpg',
    featuredOnHome: true,
    instagramHandle: '@arberbarber.al',
    likes: '980',
  },
  {
    id: 'p3',
    title: 'Scissor-Over-Comb Executive Crop',
    category: 'Classic Cut',
    barber: 'Besnik Leka',
    duration: '45 min',
    image: '/images/portfolio-3.jpg',
    beforeImage: '/images/portfolio-6.jpg',
    featuredOnHome: true,
    instagramHandle: '@arberbarber.al',
    likes: '1.1k',
  },
  {
    id: 'p4',
    title: 'Sharp Mid Fade & Temple Blend',
    category: 'Skin Fade',
    barber: 'Luan Berisha',
    duration: '40 min',
    image: '/images/portfolio-4.jpg',
    featuredOnHome: true,
    instagramHandle: '@arberbarber.al',
    likes: '842',
  },
  {
    id: 'p5',
    title: 'Textured Shear & Thinning Detail',
    category: 'Classic Cut',
    barber: 'Arbër Hoxha',
    duration: '50 min',
    image: '/images/portfolio-5.jpg',
    featuredOnHome: true,
    instagramHandle: '@arberbarber.al',
    likes: '1.3k',
  },
  {
    id: 'p6',
    title: 'Full Beard Architecture & Trim',
    category: 'Beard Sculpt',
    barber: 'Dritan Kola',
    duration: '35 min',
    image: '/images/portfolio-6.jpg',
    featuredOnHome: true,
    instagramHandle: '@arberbarber.al',
    likes: '1.6k',
  },
  {
    id: 'p7',
    title: 'Straight Razor Jawline Finish',
    category: 'Beard Sculpt',
    barber: 'Besnik Leka',
    duration: '35 min',
    image: '/images/portfolio-7.jpg',
    featuredOnHome: false,
    instagramHandle: '@arberbarber.al',
    likes: '910',
  },
  {
    id: 'p8',
    title: 'Monochrome Studio Shave Ritual',
    category: 'Beard Sculpt',
    barber: 'Luan Berisha',
    duration: '40 min',
    image: '/images/portfolio-8.jpg',
    featuredOnHome: false,
    instagramHandle: '@arberbarber.al',
    likes: '775',
  },
  {
    id: 'p9',
    title: 'Gold Clipper Drop Fade Signature',
    category: 'Skin Fade',
    barber: 'Arbër Hoxha',
    duration: '55 min',
    image: '/images/hero-portrait.jpg',
    featuredOnHome: false,
    instagramHandle: '@arberbarber.al',
    likes: '2.2k',
  },
];

export const TEAM_MEMBERS: BarberMember[] = [
  {
    id: 'arber-hoxha',
    name: 'Arbër Hoxha',
    role: 'Founder & Master Barber',
    specialty: 'Zero-Gap Skin Fades & Editorial Crops',
    experience: '11 Years',
    bio: 'Trained across Tirana, Milan, and London, Arbër founded the atelier on Myslym Shyri to unite Balkan hospitality with architectural precision.',
    image: '/images/barber-1.jpg',
    availability: ['09:30', '11:00', '14:30', '17:00', '18:30'],
    rating: 5.0,
    clientsServed: '4,800+',
    featuredOnHome: true,
    socials: {
      instagram: 'https://instagram.com',
      tiktok: 'https://tiktok.com',
      whatsapp: 'https://wa.me/355694207788',
    },
  },
  {
    id: 'dritan-kola',
    name: 'Dritan Kola',
    role: 'Beard & Razor Specialist',
    specialty: 'Straight-Razor Shaves & Beard Geometry',
    experience: '8 Years',
    bio: 'Known across Tirana for surgical beard symmetry and calming hot-towel rituals using Japanese steel feather blades.',
    image: '/images/barber-2.jpg',
    availability: ['10:00', '12:00', '15:00', '16:30', '19:00'],
    rating: 4.9,
    clientsServed: '3,400+',
    featuredOnHome: true,
    socials: {
      instagram: 'https://instagram.com',
      tiktok: 'https://tiktok.com',
      whatsapp: 'https://wa.me/355694207788',
    },
  },
  {
    id: 'besnik-leka',
    name: 'Besnik Leka',
    role: 'Senior Stylist & Texture Artisan',
    specialty: 'Scissor Work, Curly Tapers & Braids',
    experience: '9 Years',
    bio: 'Specialist in natural movement, textured scissor cuts, and long-lasting contours tailored for every hair density.',
    image: '/images/barber-3.jpg',
    availability: ['09:00', '11:30', '13:30', '16:00', '18:00'],
    rating: 5.0,
    clientsServed: '3,950+',
    featuredOnHome: true,
    socials: {
      instagram: 'https://instagram.com',
      tiktok: 'https://tiktok.com',
      whatsapp: 'https://wa.me/355694207788',
    },
  },
  {
    id: 'luan-berisha',
    name: 'Luan Berisha',
    role: 'Classic Taper & Grooming Expert',
    specialty: 'Pompadours, Executive Cuts & Black Mask',
    experience: '7 Years',
    bio: 'Blends timeless gentleman scissor tailoring with modern fade transitions for weddings, shoots, and daily confidence.',
    image: '/images/barber-4.jpg',
    availability: ['10:30', '12:30', '14:00', '17:30', '19:30'],
    rating: 4.9,
    clientsServed: '2,600+',
    featuredOnHome: false,
    socials: {
      instagram: 'https://instagram.com',
      tiktok: 'https://tiktok.com',
      whatsapp: 'https://wa.me/355694207788',
    },
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    clientName: 'Erion Krasniqi',
    service: 'Skin Fade & Beard',
    headline: 'A REAL PRO!',
    quote:
      'Hands down the sharpest fade in Tirana. Arbër checks every angle in the mirror light and the hot towel finish feels like a five-star spa.',
    date: '29/01/2026',
    rating: 5,
    type: 'text',
    avatar: '/images/hero-card-client.jpg',
  },
  {
    id: 't2',
    clientName: 'Gentian Shala',
    service: 'The "Special"',
    headline: 'TIRANA VIDEO REVIEW',
    quote:
      'Before my wedding in Tirana, the whole groom crew booked with Arbër Barbershop. Unmatched atmosphere and zero rush.',
    date: '09/02/2026',
    rating: 5,
    type: 'video',
    avatar: '/images/portfolio-4.jpg',
    videoPreviewImage: '/images/hero-portrait.jpg',
    duration: '0:42',
  },
  {
    id: 't3',
    clientName: 'Klejdi Dervishi',
    service: 'Creative Director',
    headline: 'WHAT A PLEASURE THIS SALON IS',
    quote:
      'From the espresso at reception to the gold trimmers and quiet precision, every detail screams craftsmanship. I never go anywhere else.',
    date: '15/02/2026',
    rating: 5,
    type: 'text',
    avatar: '/images/portfolio-3.jpg',
  },
  {
    id: 't4',
    clientName: 'Endrit Meta',
    service: 'Black Dandy Ritual',
    headline: 'CLIENT REEL STORY',
    quote:
      'Booked online in 30 seconds, walked into Myslym Shyri, and left looking ten times sharper for my keynote.',
    date: '03/03/2026',
    rating: 5,
    type: 'video',
    avatar: '/images/portfolio-6.jpg',
    videoPreviewImage: '/images/service-2-shave.jpg',
    duration: '0:36',
  },
  {
    id: 't5',
    clientName: 'Flori Basha',
    service: 'Haircut + Beard',
    headline: 'CONSISTENCY EVERY WEEK',
    quote:
      'Dritan remembers my exact guard and beard line every visit. Even the walnut comb and beard elixir I bought in their shop are top tier.',
    date: '11/03/2026',
    rating: 5,
    type: 'text',
    avatar: '/images/portfolio-5.jpg',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'mens-haircut',
    title: "MEN'S HAIRCUT",
    price: '15€',
    numericPrice: 15,
    duration: '45 min',
    features: [
      'Style & face-shape consultation',
      'Precision fade or scissor cut',
      'Warm wash & scalp cleanse',
      'Clean razor neck finish',
      'Matte clay styling included',
    ],
  },
  {
    id: 'haircut-beard',
    title: 'HAIRCUT + BEARD',
    price: '25€',
    numericPrice: 25,
    duration: '60 min',
    features: [
      'Bespoke haircut or skin fade',
      'Full beard sculpt & geometry',
      'Hot towel steam compress',
      'Straight-razor cheek & neck lines',
      'Argan beard oil finish',
    ],
  },
  {
    id: 'the-special',
    title: 'THE "SPECIAL"',
    price: '30€',
    numericPrice: 30,
    duration: '60 min',
    isFeatured: true,
    features: [
      'Signature master barber haircut',
      'Precision beard & razor sculpt',
      'Activated charcoal detox mask',
      'Eucalyptus double hot towel',
      'Complimentary Tirana espresso',
    ],
  },
  {
    id: 'black-dandy',
    title: 'BLACK DANDY',
    price: '45€',
    numericPrice: 45,
    duration: '75 min',
    features: [
      'Full VIP grooming ritual',
      'Scalp hydration & keratin therapy',
      'Hot-lather straight-razor shave',
      'Charcoal peel & eyebrow sculpt',
      'Clean, sharp & long-lasting finish',
    ],
  },
];

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig1',
    tag: 'WE TAKE CARE OF',
    caption: 'Precision fades & warm hospitality on Myslym Shyri.',
    image: '/images/hero-portrait.jpg',
    likes: '2.4k',
  },
  {
    id: 'ig2',
    tag: 'EXPERTS',
    caption: 'Japanese shears meets Tirana craftsmanship.',
    image: '/images/service-1-cut.jpg',
    likes: '1.8k',
  },
  {
    id: 'ig3',
    tag: 'ARBËR BARBER',
    caption: 'Hot-towel straight-razor architecture.',
    image: '/images/service-2-shave.jpg',
    likes: '2.1k',
  },
  {
    id: 'ig4',
    tag: '100% APPROVED',
    caption: 'Gold cordless detailing — razor sharp edges.',
    image: '/images/service-3-detail.jpg',
    likes: '1.9k',
  },
  {
    id: 'ig5',
    tag: 'TIRANA ATELIER',
    caption: 'Curated tools on matte black slate.',
    image: '/images/tools-flatlay.jpg',
    likes: '3.1k',
  },
  {
    id: 'ig6',
    tag: 'FRESH LOOK',
    caption: 'Walk out ready for every room you enter.',
    image: '/images/portfolio-2.jpg',
    likes: '1.5k',
  },
];
