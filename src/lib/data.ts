import type { Product } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const products: Product[] = [
  {
    id: 'classic-runner',
    name: 'Classic Runner',
    brand: 'SepatuBrand',
    description:
      'A timeless classic for your daily run. Featuring a lightweight foam midsole and a breathable mesh upper, this shoe provides comfort and support mile after mile. The durable rubber outsole offers excellent traction on various surfaces.',
    price: 480000,
    sizes: [8, 9, 10, 11, 12],
    images: [PlaceHolderImages[0], PlaceHolderImages[1]],
    category: 'Running',
  },
  {
    id: 'urban-explorer',
    name: 'Urban Explorer',
    brand: 'City Kicks',
    description:
      'The perfect blend of style and comfort for your city adventures. With a sleek leather upper and a cushioned footbed, these sneakers will keep you looking and feeling great all day long. The versatile design pairs well with any casual outfit.',
    price: 495000,
    sizes: [7, 8, 9, 10, 11],
    images: [PlaceHolderImages[2], PlaceHolderImages[3]],
    category: 'Lifestyle',
  },
  {
    id: 'sky-jumper-pro',
    name: 'Sky Jumper Pro',
    brand: 'Hoops Co.',
    description:
      'Dominate the court with the Sky Jumper Pro. Engineered for explosive performance, this basketball shoe features a high-top design for ankle support, responsive cushioning for impact protection, and a herringbone traction pattern for superior grip.',
    price: 499000,
    sizes: [9, 10, 11, 12, 13],
    images: [PlaceHolderImages[4], PlaceHolderImages[5]],
    category: 'Basketball',
  },
  {
    id: 'stealth-runner-x',
    name: 'Stealth Runner X',
    brand: 'SepatuBrand',
    description:
      'Experience the ultimate in minimalist running. The Stealth Runner X is incredibly lightweight and flexible, promoting a natural running form. The sock-like upper hugs your foot for a secure, comfortable fit.',
    price: 450000,
    sizes: [8, 9, 10, 11],
    images: [PlaceHolderImages[6], PlaceHolderImages[7]],
    category: 'Running',
  },
  {
    id: 'everyday-canvas',
    name: 'Everyday Canvas',
    brand: 'City Kicks',
    description:
      'Your go-to shoe for everyday wear. This classic canvas sneaker is simple, comfortable, and endlessly versatile. It features a durable canvas upper and a flexible vulcanized rubber sole. A must-have for any wardrobe.',
    price: 350000,
    sizes: [7, 8, 9, 10, 11, 12],
    images: [PlaceHolderImages[8], PlaceHolderImages[9]],
    category: 'Lifestyle',
  },
  {
    id: 'court-king-v2',
    name: 'Court King V2',
    brand: 'Hoops Co.',
    description:
      'Unleash your inner king on the court. The Court King V2 offers a secure lockdown fit, enhanced energy return, and a durable outsole designed for both indoor and outdoor play. Make a statement with every move.',
    price: 490000,
    sizes: [10, 11, 12, 13, 14],
    images: [PlaceHolderImages[10], PlaceHolderImages[11]],
    category: 'Basketball',
  },
  {
    id: 'trail-blazer',
    name: 'Trail Blazer',
    brand: 'SepatuBrand',
    description:
      'Conquer any trail with confidence. The Trail Blazer features a rugged, high-traction outsole, a waterproof upper to keep your feet dry, and a reinforced toe cap for protection against rocks and debris.',
    price: 475000,
    sizes: [8, 9, 10, 11, 12],
    images: [PlaceHolderImages[12], PlaceHolderImages[13]],
    category: 'Running',
  },
  {
    id: 'retro-vibe-88',
    name: 'Retro Vibe 88',
    brand: 'City Kicks',
    description:
      'Throw it back with the Retro Vibe 88. Inspired by classic 80s sneakers, this shoe combines a vintage look with modern comfort. The premium suede and leather upper adds a touch of luxury to your casual style.',
    price: 425000,
    sizes: [7, 8, 9, 10, 11],
    images: [PlaceHolderImages[14], PlaceHolderImages[15]],
    category: 'Lifestyle',
  },
  {
    id: 'field-predator',
    name: 'Field Predator',
    brand: 'Goal Kickers',
    description: 'Designed for precision and power on the football pitch. The Field Predator features a synthetic upper with texturing for enhanced ball control, and a stud configuration built for firm ground.',
    price: 485000,
    sizes: [8, 9, 10, 11, 12],
    images: [PlaceHolderImages[16], PlaceHolderImages[17]],
    category: 'Football',
  },
  {
    id: 'sprint-striker',
    name: 'Sprint Striker',
    brand: 'Goal Kickers',
    description: 'Leave defenders in the dust with the Sprint Striker. Its lightweight construction and streamlined design are built for speed. The outsole provides aggressive traction for quick cuts and acceleration.',
    price: 465000,
    sizes: [7, 8, 9, 10, 11],
    images: [PlaceHolderImages[18], PlaceHolderImages[19]],
    category: 'Football',
  },
];

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}
