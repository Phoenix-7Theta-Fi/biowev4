import { Product, Category, BlogPost, Testimonial } from './types';

export const CATEGORIES: Category[] = [
  { id: '1', title: 'Bestsellers', image: 'https://picsum.photos/200/200?random=1', link: '#' },
  { id: '2', title: 'XL Plants', image: 'https://picsum.photos/200/200?random=2', link: '#' },
  { id: '3', title: 'Easy Care', image: 'https://picsum.photos/200/200?random=3', link: '#' },
  { id: '4', title: 'Plant Care', image: 'https://picsum.photos/200/200?random=4', link: '#' },
  { id: '5', title: 'Seeds', image: 'https://picsum.photos/200/200?random=5', link: '#' },
  { id: '6', title: 'Fertilizers', image: 'https://picsum.photos/200/200?random=6', link: '#' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    title: 'Peace Lily Plant',
    price: 399,
    comparePrice: 599,
    image: 'https://picsum.photos/600/600?random=10',
    rating: 4.8,
    reviews: 398,
    tags: ['Air Purifying', 'Vastu Friendly'],
    isBestSeller: true
  },
  {
    id: 'p2',
    title: 'Areca Palm Plant XL',
    price: 1999,
    comparePrice: 2999,
    image: 'https://picsum.photos/600/600?random=11',
    rating: 4.9,
    reviews: 24,
    tags: ['Pet Friendly', 'Air Purifying'],
    badges: [{ text: 'Price Drop!', color: '#ffffff', bg: '#149253' }]
  },
  {
    id: 'p3',
    title: 'Jade Plant Mini',
    price: 199,
    comparePrice: 299,
    image: 'https://picsum.photos/600/600?random=12',
    rating: 4.7,
    reviews: 170,
    tags: ['Good Luck', 'Low Maintenance']
  },
  {
    id: 'p4',
    title: 'Snake Plant Golden',
    price: 299,
    comparePrice: 560,
    image: 'https://picsum.photos/600/600?random=13',
    rating: 4.8,
    reviews: 150,
    tags: ['Air Purifying', 'Bedroom']
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: '13 Ways to Save Your Drying or Dead Plant',
    category: 'Grow',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    excerpt: 'If you are into gardening, then the reason for you coming here is that you have a dead plant in your hand. It can happen irrespective of how much you...'
  },
  {
    id: 'b2',
    title: '10 Types of Fertilizers That Help To Grow Plants',
    category: 'Grow',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Plants prepare their food by the process of photosynthesis. In this process, plants use sunlight, carbon dioxide & water. Therefore, photosynthesis covers 95%...'
  },
  {
    id: 'b3',
    title: '15 Winter Flowers for Indian Gardens: Annuals',
    category: 'Grow',
    image: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Flowers are colorful, fragrant, and exude the joy of life. The most popular type of home gardens in India is annuals, i.e., ones that are raised from seeds...'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'Pragyasmita',
    text: "BioWe is a brand that's synonymous with trust. You know your plants will have a long life once you buy from them...",
    rating: 5
  },
  {
    id: 't2',
    author: 'Anirudh Nambiar',
    text: "During covid, all deliveries became online. BioWe did it best. They make sure we get the greenest plants.",
    rating: 5
  },
  {
    id: 't3',
    author: 'Aishwarya Roy',
    text: "After receiving this plant, it was mature, tall as promised with healthy growth. Packaging was great!",
    rating: 5
  }
];

export const BLOG_CATEGORIES = [
  {
    title: 'Gardening Basics',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=600&q=80',
    desc: 'Dive in and find everything you need to know about the basics of gardening & plant care and create the perfect home garden of your dreams!',
    link: '#'
  },
  {
    title: 'Garden Maintenance',
    image: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=600&q=80',
    desc: 'Find out how to tackle every garden maintenance problem, from pest infestations to overgrown weeds that bother your plants.',
    link: '#'
  },
  {
    title: 'Kitchen Gardening',
    image: 'https://images.unsplash.com/photo-1591857177580-dc82b914050c?auto=format&fit=crop&w=600&q=80',
    desc: "Grow the freshest produce of lush herbs and microgreen superfoods in the comfort of your own home! Here's everything there is to know.",
    link: '#'
  },
  {
    title: 'Ornamental Gardening',
    image: 'https://images.unsplash.com/photo-1598875706250-99b85327193e?auto=format&fit=crop&w=600&q=80',
    desc: 'Make the most exciting part of home gardening even better with stunning plant decor ideas and mesmerizing blooms.',
    link: '#'
  },
  {
    title: 'Green Lifestyle',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80',
    desc: 'Get festive with dreamy seasonal plants and give yourself or your loved ones the perfect green gifts of love.',
    link: '#'
  }
];

export const RECENT_ARTICLES = [
  {
    id: 'ra1',
    category: 'Green Lifestyle',
    title: '10 Auspicious plants to bring home this Diwali.',
    date: 'September 15, 2025',
    image: 'https://images.unsplash.com/photo-1583324894148-34153c8db125?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Diwali is the festival of lights and fresh beginnings. Beyond crackers, diyas, and rangoli, there’s a gentle tradition that makes homes feel alive: welcoming greenery...'
  },
  {
    id: 'ra2',
    category: 'Green Lifestyle',
    title: 'Jackie Shroff & BioWe’s Mission for a Greener Future',
    date: 'August 25, 2025',
    image: 'https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&w=800&q=80',
    excerpt: 'In a world where concrete jungles often replace lush greenery, it takes true visionaries to remind us of the beauty and necessity of plants in our lives...'
  },
  {
    id: 'ra3',
    category: 'Green Lifestyle',
    title: 'The Ultimate Guide to Buying Decorative Plants for Home Online!',
    date: 'July 10, 2025',
    image: 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=800&q=80',
    excerpt: 'There’s something magical about the presence of plants at home. They make your space feel alive, bring calm to your corners, and turn ordinary shelves into...'
  }
];

export const EDITORS_PICK = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=1000&q=80',
    category: 'Ornamental Gardening',
    title: '10 Summer Flowers and Foliage Plants to Grow'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1000&q=80',
    category: 'Garden Maintenance',
    title: 'No More Curling Plants This Summer - Here\'s How to Treat Leaf Curl!'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&w=1000&q=80',
    category: 'Green Lifestyle',
    title: '9 Indoor Screening Plants That Act as Natural Shade'
  }
];
