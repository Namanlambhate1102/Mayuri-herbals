export type Product = {
  id: string;
  name: string;
  category: string;
  price?: number;
  unit?: string;
  description: string;
  image: string;
  badge?: string;
  rating?: number;
  /** Packshot photo: show the whole image instead of cropping it */
  pack?: boolean;
};

export const products: Product[] = [
  {
    id: 'mayuri-hair-oil',
    name: 'Mayuri Hair Oil',
    category: 'Hair Care',
    description:
      'Traditional Ayurvedic hair care, made to keep the scalp clean and the hair strong. 100% Ayurvedic, with no dandruff and hairfall promised on the pack.',
    image: '/products/hair-oil.jpg',
    pack: true,
    badge: 'New',
  },
  {
    id: 'mayuri-henna-black',
    name: 'Mayuri Henna, Natural Black',
    category: 'Hair Care',
    description:
      'Premium quality henna powder with Ayurvedic conditioners: aritha, bhringraj, shikakai and hibiscus. A natural black that colours and conditions together.',
    image: '/products/henna-black.jpg',
    pack: true,
    badge: 'ISO 9001:2015',
  },
  {
    id: 'noor-nikhar',
    name: 'Noor Nikhar Foot Care Cream',
    category: 'Skin Care',
    unit: '20 g',
    description:
      'Intensive moisturising foot cream with aloe vera and vitamin E. An advanced formula for soft, comfortable feet.',
    image: '/products/foot-cream.jpg',
    pack: true,
    badge: 'Advanced formula',
  },
  {
    id: 'ashwagandha',
    name: 'Ashwagandha Root Capsules',
    category: 'Wellness',
    price: 24,
    unit: '60 capsules',
    description:
      'KSM-grade ashwagandha root, shade-dried and stone-ground to calm the mind and build steady resilience against daily stress.',
    image:
      'https://images.pexels.com/photos/7615621/pexels-photo-7615621.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'Bestseller',
    rating: 4.9,
  },
  {
    id: 'bhringraj-oil',
    name: 'Bhringraj Hair Oil',
    category: 'Hair Care',
    price: 19,
    unit: '100 ml',
    description:
      'Slow-infused bhringraj, amla and coconut oil, warmed over three days the traditional way to nourish roots and deepen natural shine.',
    image:
      'https://images.pexels.com/photos/27742136/pexels-photo-27742136.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'Bestseller',
    rating: 4.8,
  },
  {
    id: 'saffron-gel',
    name: 'Saffron & Aloe Gel',
    category: 'Skin Care',
    price: 22,
    unit: '50 g',
    description:
      'Kashmiri saffron threads folded into cold-pressed aloe vera to brighten, cool and deeply hydrate tired skin.',
    image:
      'https://images.pexels.com/photos/14798289/pexels-photo-14798289.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'New',
    rating: 4.9,
  },
  {
    id: 'tulsi-drops',
    name: 'Tulsi Immunity Drops',
    category: 'Wellness',
    price: 16,
    unit: '30 ml',
    description:
      'Holy basil extract with ginger and mulethi, harvested at dawn when the leaves carry their fullest aroma and potency.',
    image:
      'https://images.pexels.com/photos/39332708/pexels-photo-39332708.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.7,
  },
  {
    id: 'triphala',
    name: 'Triphala Churna',
    category: 'Wellness',
    price: 14,
    unit: '100 g',
    description:
      'Three fruits — amalaki, bibhitaki and haritaki — sun-dried and blended in the classical 1:2:4 ratio for gentle daily detox.',
    image:
      'https://images.pexels.com/photos/6694166/pexels-photo-6694166.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.8,
  },
  {
    id: 'kumkumadi',
    name: 'Kumkumadi Face Serum',
    category: 'Skin Care',
    price: 32,
    unit: '30 ml',
    description:
      'Twenty-six herbs steeped in sesame oil with pure kesar, our nightly ritual for a luminous, even-toned complexion.',
    image:
      'https://images.pexels.com/photos/7795661/pexels-photo-7795661.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'New',
    rating: 5.0,
  },
  {
    id: 'herbal-tea',
    name: 'Rasayana Herbal Tea',
    category: 'Teas',
    price: 18,
    unit: '20 servings',
    description:
      'A soothing infusion of brahmi, rose, fennel and cardamom — brewed to settle the senses and kindle slow, clear energy.',
    image:
      'https://images.pexels.com/photos/4871226/pexels-photo-4871226.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.7,
  },
  {
    id: 'neem-oil',
    name: 'Neem & Tea Tree Oil',
    category: 'Hair Care',
    price: 17,
    unit: '100 ml',
    description:
      'Wild-harvested neem leaves and tea tree in a cooling base that keeps the scalp calm, clean and comfortably balanced.',
    image:
      'https://images.pexels.com/photos/7797449/pexels-photo-7797449.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    rating: 4.6,
  },
];

export const productCategories = ['All', 'Wellness', 'Skin Care', 'Hair Care', 'Teas'];

export const testimonials = [
  {
    quote:
      'I have tried every hair oil on the market. Nothing has come close to the Bhringraj oil — within a month my hair felt alive again.',
    name: 'Ananya Desai',
    location: 'Pune',
  },
  {
    quote:
      'The ashwagandha capsules have become a quiet anchor in my mornings. Calm, steady energy that actually lasts through the day.',
    name: 'Rohit Menon',
    location: 'Bengaluru',
  },
  {
    quote:
      'You can smell the quality the moment you open a jar. Everything feels considered, from the packaging to the herbs themselves.',
    name: 'Meera Krishnan',
    location: 'Chennai',
  },
  {
    quote:
      'The saffron gel is pure luxury at an honest price. My skin has never looked this even or felt this soft.',
    name: 'Fatima Sheikh',
    location: 'Hyderabad',
  },
];
