import { CategoryInfo } from '../types';
import crochetMarketToteImg from '../assets/images/crochet_market_tote_1795878492725.jpg';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'baby-crochet',
    title: 'Baby Crochet',
    shortDescription: "Sweet handmade creations for life's little moments.",
    longDescription:
      'Wrap your sweetest little treasures in pure comfort. Our baby crochet collection features soft merino blankets, delicate booties with satin ribbon details, classic cardigans, vintage bonnets, and nursery keepsakes designed to become cherished family heirlooms.',
    image: '/images/patons_polka_dot_blanket.jpg',
    subcategories: [
      'Baby Blankets',
      'Baby Clothes',
      'Baby Booties',
      'Baby Hats & Bonnets',
      'Baby Toys',
      'Nursery Decor',
    ],
  },
  {
    id: 'amigurumi',
    title: 'Amigurumi Patterns',
    shortDescription: 'Meet your next adorable handmade companion.',
    longDescription:
      'Discover an enchanting world of soft crochet creatures. From whimsical woodland bunnies and classic teddy bears to charming dolls and miniature botanical friends, each amigurumi pattern is crafted with clear round-by-round guidance and seamless assembly tips.',
    image: '/images/cat_amigurumi_animals.jpg',
    subcategories: [
      'Crochet Animals',
      'Crochet Dolls',
      'Teddy Bears',
      'Cute Characters',
      'Food Amigurumi',
      'Seasonal Amigurumi',
    ],
  },
  {
    id: 'crochet-bags',
    title: 'Crochet Bags',
    shortDescription: 'Stylish handmade totes, market bags, and everyday carryalls.',
    longDescription:
      'Carry handmade artistry wherever you go. Explore our curated collection of durable cotton market totes, retro granny square shoulder bags, minimalist crossbody pouches, structured raffia beach bags, and everyday carryalls crafted with clear instructions and sturdy strap techniques.',
    image: crochetMarketToteImg,
    subcategories: [
      'Tote Bags',
      'Market Bags',
      'Crossbody Bags',
      'Granny Square Bags',
      'Clutches & Pouches',
      'Beach Bags',
      'Backpacks',
    ],
  },
  {
    id: 'tutorials',
    title: 'Crochet Tutorials',
    shortDescription: 'Learn, practice, and grow your crochet skills.',
    longDescription:
      'Whether you are holding a hook for the very first time or mastering complex lace stitches and invisible decreases, our masterclass guides, photo breakdowns, and essential tips will elevate your crochet artistry.',
    image: '/images/cat_crochet_tutorial.jpg',
    subcategories: [
      'Beginner Tutorials',
      'Crochet Stitches',
      'Advanced Techniques',
      'Step-by-Step Projects',
      'Tips & Tricks',
    ],
  },
];
