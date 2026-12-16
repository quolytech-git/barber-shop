export type ProductCategory =
  | 'Combs & Brushes'
  | 'Clippers & Trimmers'
  | 'Beard & Hair Oils'
  | 'Pomades & Styling'
  | 'Pro Kits';

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  brand: string;
  subtitle: string;
  category: ProductCategory;
  price: number;
  compareAtPrice?: number;
  badge?: 'NEW' | 'SALE' | 'BESTSELLER' | 'PRO';
  featuredOnHome: boolean;
  image: string;
  hoverImage: string;
  shortDescription: string;
  fullDescription: string;
  variants: string[];
  specs: {
    size: string;
    material: string;
    origin: string;
  };
  deliveryInfo: string;
  guaranteeInfo: string;
}

export const PRODUCT_CATEGORIES: {
  name: ProductCategory;
  startingPrice: string;
  tagline: string;
  image: string;
}[] = [
  {
    name: 'Combs & Brushes',
    startingPrice: '€12.99 AND UP',
    tagline: 'Handcrafted walnut combs & boar bristle brushes',
    image: '/images/product-comb.jpg',
  },
  {
    name: 'Clippers & Trimmers',
    startingPrice: '€69.00 AND UP',
    tagline: 'Cordless zero-gap gold trimmers & foil shavers',
    image: '/images/tools-flatlay.jpg',
  },
  {
    name: 'Beard & Hair Oils',
    startingPrice: '€14.99 AND UP',
    tagline: 'Cold-pressed cedarwood & argan grooming elixirs',
    image: '/images/product-elixir.jpg',
  },
  {
    name: 'Pomades & Styling',
    startingPrice: '€16.50 AND UP',
    tagline: 'Matte clays, sea-salt sprays & architectural pastes',
    image: '/images/product-clay.jpg',
  },
  {
    name: 'Pro Kits',
    startingPrice: '€54.00 AND UP',
    tagline: 'Atelier gift boxes & Tirana travel grooming rolls',
    image: '/images/product-pomade-trio.jpg',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'prod-1',
    slug: 'arber-walnut-comb',
    name: 'KREHËR WALNUT [PRO]',
    brand: 'ARBËRCLASS',
    subtitle: 'by Arbër Barbershop',
    category: 'Combs & Brushes',
    price: 12.99,
    compareAtPrice: 17.99,
    badge: 'NEW',
    featuredOnHome: true,
    image: '/images/product-comb.jpg',
    hoverImage: '/images/service-1-cut.jpg',
    shortDescription:
      'Anti-static handcrafted walnut wood wide-tooth comb shaped for thick waves, curls, and dense beards.',
    fullDescription:
      'Carved from seasoned European walnut and finished with natural beeswax, the Krehër Walnut glides effortlessly through coarse or curly hair without snagging or generating static frizz. Balanced in the palm for daily beard shaping and blow-dry control.',
    variants: ['Dark Walnut', 'Smoked Ebony'],
    specs: {
      size: '17.5 cm × 5.2 cm × 0.8 cm',
      material: '100% Seasoned European Walnut & Beeswax Polish',
      origin: 'Crafted for Arbër Tirana Atelier',
    },
    deliveryInfo:
      'Same-day courier delivery inside Tirana. 24–48h express shipping across Albania & Kosovo, 3–5 business days across Europe. Free returns within 30 days.',
    guaranteeInfo:
      '100% Atelier Satisfaction Guarantee — tested daily on the chairs of Arbër Barbershop on Rruga Myslym Shyri.',
  },
  {
    id: 'prod-2',
    slug: 'gold-atelier-trimmer',
    name: 'ARBËR GOLD - BEARD TRIMMER',
    brand: 'TIRANA PRO TOOLS',
    subtitle: 'by Arbër Barbershop',
    category: 'Clippers & Trimmers',
    price: 79.0,
    compareAtPrice: 99.0,
    badge: 'BESTSELLER',
    featuredOnHome: true,
    image: '/images/tools-flatlay.jpg',
    hoverImage: '/images/service-3-detail.jpg',
    shortDescription:
      'All-metal champagne gold cordless skeleton trimmer with zero-gap T-blade and 7,200 RPM rotary motor.',
    fullDescription:
      'Engineered to deliver razor-crisp neck lines, hairline architecture, and dry beard fades at home. Features a titanium-coated DLC T-blade that stays cool during prolonged passes, USB-C fast charging, and a weighted knurled brass grip.',
    variants: ['Champagne Gold', 'Obsidian Matte'],
    specs: {
      size: '15.2 cm × 4.0 cm • Weight: 268g',
      material: 'Brushed Brass Chassis & Titanium DLC Blade',
      origin: 'Pro Atelier Series',
    },
    deliveryInfo:
      'Ships in a padded magnetic collector box with 4 precision guards, charging dock, and blade oil. Free express shipping in Albania.',
    guaranteeInfo:
      '2-Year Official Atelier Hardware Warranty + complimentary blade alignment at our Tirana studio.',
  },
  {
    id: 'prod-3',
    slug: 'illyria-beard-elixir',
    name: 'ILLYRIA GOLD BEARD ELIXIR',
    brand: 'ARBËR APOTHECARY',
    subtitle: 'by Arbër Barbershop',
    category: 'Beard & Hair Oils',
    price: 19.99,
    compareAtPrice: 24.99,
    badge: 'NEW',
    featuredOnHome: true,
    image: '/images/product-elixir.jpg',
    hoverImage: '/images/portfolio-6.jpg',
    shortDescription:
      'Cold-pressed Moroccan argan, sweet almond, and Mediterranean cedarwood elixir for soft, lustrous beard growth.',
    fullDescription:
      'Formulated in small apothecary batches to eliminate skin dryness beneath thick beards while imparting a refined woody-amber scent with subtle bergamot top notes. Absorbs cleanly in seconds with zero greasy residue.',
    variants: ['50 ml Dropper', '100 ml Studio Size'],
    specs: {
      size: '50 ml / 1.7 fl oz UV Amber Glass',
      material: '100% Cold-Pressed Botanical Oils, Paraben-Free',
      origin: 'Botanical Reserve Formula',
    },
    deliveryInfo:
      'Dispatched same day before 16:00 CET. Carefully cushioned in recyclable dark craft packaging.',
    guaranteeInfo:
      'Dermatologically gentle formula — zero silicones, zero mineral oil, 30-day unopened return guarantee.',
  },
  {
    id: 'prod-4',
    slug: 'tirana-matte-clay',
    name: 'TIRANA MATTE CLAY POMADE',
    brand: 'ARBËR APOTHECARY',
    subtitle: 'by Arbër Barbershop',
    category: 'Pomades & Styling',
    price: 18.5,
    badge: 'BESTSELLER',
    featuredOnHome: true,
    image: '/images/product-clay.jpg',
    hoverImage: '/images/hero-card-client.jpg',
    shortDescription:
      'High-hold, zero-shine kaolin & bentonite clay for effortless textured crops, quiffs, and natural volume.',
    fullDescription:
      'Our #1 chair finishing product in Tirana. Delivers reworkable architectural hold that survives humidity and helmet wear while washing out effortlessly with warm water.',
    variants: ['100g Matte Jar', '200g Salon Tin'],
    specs: {
      size: '100g / 3.5 oz Heavy Frosted Jar',
      material: 'Kaolin Clay, Beeswax & Bentonite',
      origin: 'Arbër Tirana Signature',
    },
    deliveryInfo:
      'Ships within 24 hours with tracking across Albania, Balkans, and EU.',
    guaranteeInfo:
      '100% water-soluble — never clogs pores or leaves white flaking.',
  },
  {
    id: 'prod-5',
    slug: 'curvy-carbon-comb',
    name: 'CURVY CARBON FADE COMB',
    brand: 'ARBËRCLASS',
    subtitle: 'by Arbër Barbershop',
    category: 'Combs & Brushes',
    price: 14.99,
    badge: 'PRO',
    featuredOnHome: false,
    image: '/images/product-comb.jpg',
    hoverImage: '/images/portfolio-2.jpg',
    shortDescription:
      'Ergonomic curved carbon-fiber fade comb engineered for clipper-over-comb precision and sharp tapers.',
    fullDescription:
      'Heat-resistant up to 230°C and ultra-rigid without flexing under clippers. The gentle arc contours naturally to the parietal ridge for seamless fade gradients.',
    variants: ['Matte Carbon Black', 'Champagne Ivory'],
    specs: {
      size: '21.0 cm × 4.5 cm',
      material: 'Aerospace Carbon-Polymer Blend',
      origin: 'Pro Tool Collection',
    },
    deliveryInfo: 'Ships within 24 hours across Albania & Europe.',
    guaranteeInfo: 'Unbreakable daily salon durability guarantee.',
  },
  {
    id: 'prod-6',
    slug: 'imperial-beard-balm',
    name: 'IMPERIAL SHEA BEARD BALM',
    brand: 'ARBËR APOTHECARY',
    subtitle: 'by Arbër Barbershop',
    category: 'Beard & Hair Oils',
    price: 21.0,
    compareAtPrice: 26.0,
    badge: 'SALE',
    featuredOnHome: false,
    image: '/images/product-balm.jpg',
    hoverImage: '/images/portfolio-7.jpg',
    shortDescription:
      'Whipped shea butter & sandalwood conditioning balm to tame stray beard hairs and lock in all-day shape.',
    fullDescription:
      'Bridges the gap between hydration and sculpting control. Melts instantly between warm palms to calm coarse bristles and keep cheek lines sharp all day.',
    variants: ['Sandalwood & Oud', 'Fresh Eucalyptus'],
    specs: {
      size: '75 ml Amber Pump / Jar',
      material: 'Unrefined Shea, Jojoba & Beeswax',
      origin: 'Arbër Tirana Reserve',
    },
    deliveryInfo: 'Express local courier in Tirana & tracked regional delivery.',
    guaranteeInfo: '100% natural conditioning formula with 30-day guarantee.',
  },
  {
    id: 'prod-7',
    slug: 'shqiponja-pro-clipper',
    name: 'SHQIPONJA PRO CORDLESS CLIPPER',
    brand: 'TIRANA PRO TOOLS',
    subtitle: 'by Arbër Barbershop',
    category: 'Clippers & Trimmers',
    price: 119.0,
    compareAtPrice: 139.0,
    badge: 'PRO',
    featuredOnHome: false,
    image: '/images/tools-flatlay.jpg',
    hoverImage: '/images/hero-portrait.jpg',
    shortDescription:
      'Brushless 8,000 RPM taper clipper with 5-detent click lever, 4-hour lithium battery, and quiet whisper housing.',
    fullDescription:
      'The daily workhorse of Arbër Barbershop. Cuts effortlessly through dense hair without snagging, paired with 8 magnetic premium guards from #0.5 to #6.',
    variants: ['Black & Gold Edition', 'Brushed Steel'],
    specs: {
      size: '17.8 cm • 240 min Battery Runtime',
      material: 'Forged Aluminum Body & Japanese Steel Blade',
      origin: 'Tirana Master Series',
    },
    deliveryInfo: 'Free insured express shipping + heavy travel dock included.',
    guaranteeInfo: '2-Year Motor & Battery Replacement Warranty.',
  },
  {
    id: 'prod-8',
    slug: 'dajti-foil-shaver',
    name: 'DAJTI DUAL-FOIL FINISHER',
    brand: 'TIRANA PRO TOOLS',
    subtitle: 'by Arbër Barbershop',
    category: 'Clippers & Trimmers',
    price: 69.0,
    badge: 'NEW',
    featuredOnHome: false,
    image: '/images/service-3-detail.jpg',
    hoverImage: '/images/portfolio-8.jpg',
    shortDescription:
      'Hypoallergenic gold-titanium dual-foil shaver for bald skin fades and irritation-free zero finishes.',
    fullDescription:
      'Ultra-thin staggered gold foils glide flush against the scalp and neck without razor burn, creating seamless glass-skin fades in seconds.',
    variants: ['Gold Foil Matte'],
    specs: {
      size: '12.0 cm × 6.2 cm • Weight: 175g',
      material: 'Gold-Plated Hypoallergenic Titanium Foils',
      origin: 'Pro Atelier Series',
    },
    deliveryInfo: 'Includes velvet pouch, cleaning brush, and USB-C cable.',
    guaranteeInfo: '2-Year Warranty + replaceable foil heads always in stock.',
  },
  {
    id: 'prod-9',
    slug: 'balkan-pomade-trio',
    name: 'ATELIER STYLING TRIO SET',
    brand: 'ARBËR APOTHECARY',
    subtitle: 'by Arbër Barbershop',
    category: 'Pro Kits',
    price: 54.0,
    compareAtPrice: 66.0,
    badge: 'SALE',
    featuredOnHome: false,
    image: '/images/product-pomade-trio.jpg',
    hoverImage: '/images/portfolio-5.jpg',
    shortDescription:
      'Three signature apothecary styling jars: Matte Clay, Satin Texture Cream, and Classic High-Sheen Pomade.',
    fullDescription:
      'Complete wardrobe of hair textures for every occasion — matte editorial texture on weekdays, slick classic shine for black-tie evenings.',
    variants: ['3 × 100g Collector Box'],
    specs: {
      size: '300g Total (3 × 100g Jars)',
      material: 'Water-Soluble Botanical Waxes & Clays',
      origin: 'Arbër Tirana Signature',
    },
    deliveryInfo: 'Delivered in an embossed black & gold gift presentation box.',
    guaranteeInfo: '100% Atelier Satisfaction Guarantee.',
  },
  {
    id: 'prod-10',
    slug: 'adriatic-sea-salt-mist',
    name: 'ADRIATIC SEA-SALT TEXTURE SPRAY',
    brand: 'ARBËR APOTHECARY',
    subtitle: 'by Arbër Barbershop',
    category: 'Pomades & Styling',
    price: 16.5,
    badge: 'NEW',
    featuredOnHome: false,
    image: '/images/product-elixir.jpg',
    hoverImage: '/images/portfolio-4.jpg',
    shortDescription:
      'Lightweight Adriatic mineral pre-styler that builds instant grit, lift, and natural separation before blow-drying.',
    fullDescription:
      'Enriched with kelp extract and aloe vera so hair gains effortless coastal volume without ever drying brittle.',
    variants: ['150 ml Mist Bottle'],
    specs: {
      size: '150 ml / 5.0 fl oz Atomizer',
      material: 'Adriatic Sea Minerals, Aloe & Panthenol',
      origin: 'Coastal Botanical Blend',
    },
    deliveryInfo: 'Same-day dispatch from Tirana flagship.',
    guaranteeInfo: 'Alcohol-free, color-safe formula.',
  },
  {
    id: 'prod-11',
    slug: 'boar-bristle-wave-brush',
    name: 'ROYAL BOAR BRISTLE BRUSH',
    brand: 'ARBËRCLASS',
    subtitle: 'by Arbër Barbershop',
    category: 'Combs & Brushes',
    price: 22.0,
    badge: 'BESTSELLER',
    featuredOnHome: false,
    image: '/images/product-comb.jpg',
    hoverImage: '/images/service-2-shave.jpg',
    shortDescription:
      'Medium-firm natural boar bristle palm brush that distributes beard oils evenly and exfoliates skin.',
    fullDescription:
      'Ergonomic oiled beechwood handle paired with densely tufted first-cut bristles to polish hair cuticles and train crisp waves or full beards.',
    variants: ['Medium Firm', 'Soft Finish'],
    specs: {
      size: '11.5 cm × 6.5 cm',
      material: 'Beechwood & 100% Natural Boar Bristle',
      origin: 'Crafted for Arbër Tirana',
    },
    deliveryInfo: 'Ships nationwide in 24 hours.',
    guaranteeInfo: 'Lifetime bristle retention warranty.',
  },
  {
    id: 'prod-12',
    slug: 'tirana-gentleman-kit',
    name: 'THE TIRANA GENTLEMAN KIT',
    brand: 'ARBËR ATELIER',
    subtitle: 'by Arbër Barbershop',
    category: 'Pro Kits',
    price: 94.0,
    compareAtPrice: 118.0,
    badge: 'PRO',
    featuredOnHome: false,
    image: '/images/tools-flatlay.jpg',
    hoverImage: '/images/service-2-shave.jpg',
    shortDescription:
      'Complete luxury grooming bundle: Gold Beard Trimmer, Illyria Beard Elixir, Krehër Walnut Comb, and Tirana Matte Clay.',
    fullDescription:
      'Everything required to maintain a barbershop-fresh look between appointments. Housed in a water-resistant matte black travel case with gold hardware.',
    variants: ['Full 4-Piece Kit + Travel Bag'],
    specs: {
      size: '26 cm × 16 cm × 8 cm Leatherette Case',
      material: 'Full Hardware + Botanical Care Bundle',
      origin: 'Arbër Tirana Flagship',
    },
    deliveryInfo: 'Complimentary priority courier delivery across Albania & EU.',
    guaranteeInfo: '2-Year Hardware Warranty + 30-Day Gift Guarantee.',
  },
];
