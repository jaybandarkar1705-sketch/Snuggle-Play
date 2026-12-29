const WHATSAPP_NUMBER = '918160088776';

export const buildWhatsAppUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const SITE_INFO = {
  name: 'Snuggle & Play',
  tagline: 'Little Adventures. Big Smiles.',
  locationShort: 'Gota, Ahmedabad',
  address: 'Ground Floor, The Link, below Connplex Cinema, Gota, Ahmedabad',
  hours: 'Every day — 11:00 AM to 9:30 PM',
  ageGroup: '6 months – 12 years',
  parentPolicy: 'One parent free',
  phoneDisplay: '81600 88776',
  phoneHref: 'tel:8160088776',
  whatsappVisitUrl: buildWhatsAppUrl(
    'Hi Snuggle & Play team! We would love to plan a visit for playtime. Could you share any helpful info for visiting today?'
  ),
  whatsappBirthdayUrl: buildWhatsAppUrl(
    'Hi Snuggle & Play team! We are interested in hosting a 90-minute birthday party for 15–35 kids. Could we enquire about available slots and decoration details?'
  ),
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Ground+Floor%2C+The+Link%2C+below+Connplex+Cinema%2C+Gota%2C+Ahmedabad',
  instagramUrl: 'https://www.instagram.com/',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Activities', href: '#activities' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Birthday Parties', href: '#birthday-parties' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_CONTENT = {
  badge: 'Play • Explore • Create',
  headline: 'Little Adventures. Big Smiles.',
  supporting:
    'Where every little explorer discovers a world of fun, laughter and unforgettable memories!',
  primaryCta: { label: 'Explore Activities', href: '#activities' },
  secondaryCta: { label: 'Plan Your Visit', href: '#visit' },
};

export const ABOUT_CONTENT = {
  eyebrow: 'About Snuggle & Play',
  heading: 'Where Playtime Becomes Magic',
  lead:
    'Designed especially for children aged 6 months to 12 years, Snuggle & Play brings together soft-padded exploration, joyful movement, and hands-on creativity right in the heart of Gota, Ahmedabad.',
  body:
    'Whether your little one is crawling through gentle sensory corners or bouncing across big adventure zones, every space is thoughtfully planned so kids stay engaged and families feel completely at ease.',
  highlights: [
    {
      id: 'environment',
      title: 'Safe & Engaging Environment',
      description:
        'Soft cushioned surfaces, rounded play structures, and open sightlines crafted for carefree indoor play.',
      color: 'coral',
      icon: 'ShieldHeart',
    },
    {
      id: 'creative',
      title: 'Creative Activities',
      description:
        'Hands-on art, crafts, building, and imaginative zones that spark curiosity beyond screens.',
      color: 'sunshine',
      icon: 'Palette',
    },
    {
      id: 'family',
      title: 'Family-Friendly Experience',
      description:
        'A welcoming space for parents and caregivers to relax together—with one parent free with every child.',
      color: 'mint',
      icon: 'Users',
    },
    {
      id: 'ages',
      title: 'Fun for Different Age Groups',
      description:
        'Gentle zones for babies from 6 months alongside exciting climbs and jumps for kids up to 12 years.',
      color: 'lavender',
      icon: 'Sparkles',
    },
  ],
};

export const ACTIVITIES = [
  {
    id: 'ball-pit',
    name: 'Ball Pit',
    description:
      'Dive into a bright sea of cushioned pastel balls where toddlers and kids can splash, toss, and giggle endlessly.',
    accent: '#FF795F',
    badgeBg: 'bg-[#FF795F]/15 text-[#D9533A]',
    tag: 'Splash & Laugh',
    mediaKey: 'ballPit',
  },
  {
    id: 'slides',
    name: 'Slides',
    description:
      'Smooth wavy and curved indoor slides built for joyful drops onto thick, soft landing mats.',
    accent: '#FFD166',
    badgeBg: 'bg-[#FFD166]/30 text-[#9A6D00]',
    tag: 'Zoom & Glide',
    mediaKey: 'slides',
  },
  {
    id: 'trampoline',
    name: 'Trampoline',
    description:
      'Enclosed high-bounce trampoline fun that turns pure energy into mid-air giggles and big leaps.',
    accent: '#75CDB8',
    badgeBg: 'bg-[#75CDB8]/20 text-[#267865]',
    tag: 'Jump High',
    mediaKey: 'trampoline',
  },
  {
    id: 'climbing',
    name: 'Climbing',
    description:
      'Colorful kid-friendly climbing holds and cushioned obstacle steps that build balance and confidence.',
    accent: '#A58BEA',
    badgeBg: 'bg-[#A58BEA]/20 text-[#5C3FA8]',
    tag: 'Climb & Conquer',
    mediaKey: 'climbing',
  },
  {
    id: 'ninja-ropes',
    name: 'Ninja Ropes',
    description:
      'Playful suspended rope bridges and balance rings over padded mats for adventurous little movers.',
    accent: '#FF795F',
    badgeBg: 'bg-[#FF795F]/15 text-[#D9533A]',
    tag: 'Balance & Swing',
    mediaKey: 'ninjaRopes',
  },
  {
    id: 'art-craft',
    name: 'Art & Craft',
    description:
      'A calm, colorful creative corner with paper crafts, coloring, and hands-on making for budding artists.',
    accent: '#75CDB8',
    badgeBg: 'bg-[#75CDB8]/20 text-[#267865]',
    tag: 'Make & Imagine',
    mediaKey: 'artCraft',
  },
];

export const PRICING_PLANS = [
  {
    id: '30-min',
    duration: '30 Minutes',
    price: '₹330',
    subtitle: 'Quick Energy Burst',
    description: 'Ideal for a spontaneous stopover or a gentle first indoor play visit.',
    accent: 'coral',
    featured: false,
  },
  {
    id: '1-hour',
    duration: '1 Hour',
    price: '₹500',
    subtitle: 'Classic Play Session',
    description: 'Plenty of time to jump on trampolines, glide down slides, and explore.',
    accent: 'mint',
    featured: false,
  },
  {
    id: '2-hours',
    duration: '2 Hours',
    price: '₹650',
    subtitle: 'Extended Adventure',
    description: 'Enjoy every play zone at a relaxed pace plus time in our Art & Craft corner.',
    accent: 'sunshine',
    featured: false,
  },
  {
    id: 'unlimited',
    duration: 'Unlimited',
    price: '₹950',
    subtitle: 'Featured Package',
    description: 'Unrushed full-day playtime during opening hours so kids never miss a moment.',
    accent: 'lavender',
    featured: true,
    badge: 'All-Day Play',
  },
];

export const BIRTHDAY_CONTENT = {
  eyebrow: 'Celebrations & Parties',
  heading: 'Make Their Birthday Extra Special!',
  intro:
    'Celebrate without stress. Let the kids run, climb, bounce, and laugh while you gather family and friends in a joyful, hassle-free party setup.',
  details: [
    {
      id: 'duration',
      title: '90-Minute Party Sessions',
      detail: 'Dedicated 90-minute birthday party sessions packed with indoor play and celebration.',
      accent: 'coral',
    },
    {
      id: 'guests',
      title: '15–35 Kids',
      detail: 'Suitable for intimate groups and lively class celebrations from 15 to 35 kids.',
      accent: 'sunshine',
    },
    {
      id: 'decor',
      title: 'Decoration from ₹2,000',
      detail: 'Festive venue decoration starts at ₹2,000 to match your little one’s birthday vibe.',
      accent: 'lavender',
    },
    {
      id: 'cake',
      title: 'Bring Your Own Cake',
      detail: 'Carry the birthday cake your child loves most for the big candle-blowing moment.',
      accent: 'mint',
    },
    {
      id: 'food',
      title: 'Vegetarian & Jain Food Options',
      detail: 'Food can be arranged conveniently through nearby vegetarian/Jain restaurants.',
      accent: 'sunshine',
    },
    {
      id: 'advance',
      title: 'No Advance Payment Required',
      detail: 'Enquire and plan your child’s birthday celebration with zero advance payment required.',
      accent: 'coral',
    },
  ],
  ctaLabel: 'Enquire on WhatsApp',
};

export const GALLERY_ITEMS = [
  {
    id: 'gal-toddler',
    mediaKey: 'toddlerZone',
    title: 'Sunlit Toddler Soft-Play Corner',
    category: '6 Months – 3 Years',
    spanClass: 'md:col-span-1 md:row-span-2',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-full',
  },
  {
    id: 'gal-ball-pit',
    mediaKey: 'ballPit',
    title: 'Pastel Soft-Play Ball Pit',
    category: 'Active Play',
    spanClass: 'md:col-span-2 md:row-span-2',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-full',
  },
  {
    id: 'gal-blocks',
    mediaKey: 'blocksPlay',
    title: 'Imaginative Building Corner',
    category: 'Creative Play',
    spanClass: 'md:col-span-1',
    aspectClass: 'aspect-[4/3] md:h-full',
  },
  {
    id: 'gal-painting',
    mediaKey: 'kidsPainting',
    title: 'Colorful Art & Craft Smiles',
    category: 'Art & Craft',
    spanClass: 'md:col-span-1',
    aspectClass: 'aspect-[4/3] md:h-full',
  },
  {
    id: 'gal-toddler-pit',
    mediaKey: 'toddlerPit',
    title: 'Shared Playtime Moments',
    category: 'Toddlers & Friends',
    spanClass: 'md:col-span-1',
    aspectClass: 'aspect-[4/3] md:h-full',
  },
  {
    id: 'gal-ninja',
    mediaKey: 'ninjaRopes',
    title: 'Rope Bridges & Balance Rings',
    category: 'Ninja Ropes',
    spanClass: 'sm:col-span-2 md:col-span-2',
    aspectClass: 'aspect-[16/9] md:aspect-auto md:h-full',
  },
  {
    id: 'gal-about',
    mediaKey: 'about',
    title: 'Family Seating & Play Lounge',
    category: 'One Parent Free',
    spanClass: 'sm:col-span-2 md:col-span-1',
    aspectClass: 'aspect-[16/9] md:aspect-auto md:h-full',
  },
];
