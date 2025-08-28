import { Product } from '../types/product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Handcrafted Ceramic Bowl Set',
    price: 89.99,
    originalPrice: 120.00,
    image: 'https://images.unsplash.com/photo-1695740633675-d060b607f5c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMHBvdHRlcnklMjBjZXJhbWljc3xlbnwxfHx8fDE3NTYwOTY3Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Pottery',
    description: 'Beautiful set of handcrafted ceramic bowls, perfect for everyday dining or special occasions.',
    inStock: true,
    featured: true
  },
  {
    id: '2',
    name: 'Sterling Silver Pendant Necklace',
    price: 145.00,
    image: 'https://images.unsplash.com/photo-1721103418180-bcaec5a0691a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwamV3ZWxyeSUyMGhhbmRjcmFmdGVkfGVufDF8fHx8MTc1NjEwNjEwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Jewelry',
    description: 'Elegant sterling silver pendant necklace with intricate artisan detailing.',
    inStock: true,
    featured: true
  },
  {
    id: '3',
    name: 'Carved Wooden Sculpture',
    price: 250.00,
    image: 'https://images.unsplash.com/photo-1755991699037-73eb5dff62f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBjcmFmdHMlMjBhcnRpc2FufGVufDF8fHx8MTc1NjEwNjEwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Woodwork',
    description: 'Masterfully carved wooden sculpture showcasing traditional craftsmanship techniques.',
    inStock: true,
    featured: false
  },
  {
    id: '4',
    name: 'Handwoven Wool Throw',
    price: 195.00,
    originalPrice: 240.00,
    image: 'https://images.unsplash.com/photo-1560807454-c23ba0bfa2bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kd292ZW4lMjB0ZXh0aWxlc3xlbnwxfHx8fDE3NTYxMDYxMDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Textiles',
    description: 'Luxurious handwoven wool throw blanket with traditional patterns and natural dyes.',
    inStock: true,
    featured: true
  },
  {
    id: '5',
    name: 'Leather Messenger Bag',
    price: 320.00,
    image: 'https://images.unsplash.com/photo-1512414947060-048d53abb081?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGxlYXRoZXIlMjBnb29kc3xlbnwxfHx8fDE3NTU5ODM5NTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Leather Goods',
    description: 'Premium handcrafted leather messenger bag with brass hardware and vintage styling.',
    inStock: true,
    featured: false
  },
  {
    id: '6',
    name: 'Artisan Coffee Mug Set',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1695740633675-d060b607f5c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMHBvdHRlcnklMjBjZXJhbWljc3xlbnwxfHx8fDE3NTYwOTY3Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Pottery',
    description: 'Set of four handmade ceramic coffee mugs with unique glazing patterns.',
    inStock: true,
    featured: false
  },
  {
    id: '7',
    name: 'Hand-forged Silver Bracelet',
    price: 180.00,
    image: 'https://images.unsplash.com/photo-1721103418180-bcaec5a0691a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwamV3ZWxyeSUyMGhhbmRjcmFmdGVkfGVufDF8fHx8MTc1NjEwNjEwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Jewelry',
    description: 'Beautifully hand-forged silver bracelet with traditional metalworking techniques.',
    inStock: false,
    featured: false
  },
  {
    id: '8',
    name: 'Wooden Serving Platter',
    price: 85.00,
    originalPrice: 110.00,
    image: 'https://images.unsplash.com/photo-1755991699037-73eb5dff62f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBjcmFmdHMlMjBhcnRpc2FufGVufDF8fHx8MTc1NjEwNjEwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Woodwork',
    description: 'Large wooden serving platter made from sustainably sourced hardwood.',
    inStock: true,
    featured: false
  },
  {
    id: '9',
    name: 'Handwoven Pillow Covers',
    price: 65.00,
    image: 'https://images.unsplash.com/photo-1560807454-c23ba0bfa2bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kd292ZW4lMjB0ZXh0aWxlc3xlbnwxfHx8fDE3NTYxMDYxMDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Textiles',
    description: 'Set of two handwoven pillow covers with geometric patterns in natural fibers.',
    inStock: true,
    featured: false
  },
  {
    id: '10',
    name: 'Artisan Leather Wallet',
    price: 95.00,
    image: 'https://images.unsplash.com/photo-1512414947060-048d53abb081?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGxlYXRoZXIlMjBnb29kc3xlbnwxfHx8fDE3NTU5ODM5NTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Leather Goods',
    description: 'Handcrafted leather wallet with card slots and bill compartment.',
    inStock: true,
    featured: false
  },
  {
    id: '11',
    name: 'Ceramic Dinnerware Set',
    price: 280.00,
    image: 'https://images.unsplash.com/photo-1695740633675-d060b607f5c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMHBvdHRlcnklMjBjZXJhbWljc3xlbnwxfHx8fDE3NTYwOTY3Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Pottery',
    description: 'Complete dinnerware set for four, including plates, bowls, and cups.',
    inStock: true,
    featured: true
  },
  {
    id: '12',
    name: 'Gold-plated Earrings',
    price: 125.00,
    originalPrice: 155.00,
    image: 'https://images.unsplash.com/photo-1721103418180-bcaec5a0691a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwamV3ZWxyeSUyMGhhbmRjcmFmdGVkfGVufDF8fHx8MTc1NjEwNjEwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Jewelry',
    description: 'Elegant gold-plated earrings with handcrafted detailing and gemstone accents.',
    inStock: true,
    featured: false
  }
];