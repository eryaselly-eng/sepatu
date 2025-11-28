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
    id: 'nike-phantom',
    name: 'Phantom GT',
    brand: 'Nike',
    description: 'Designed for precision and power on the football pitch. The Phantom GT features a synthetic upper with texturing for enhanced ball control.',
    price: 375000,
    sizes: [8, 9, 10, 11, 12],
    images: [PlaceHolderImages[16], PlaceHolderImages[17]],
    category: 'Sepak Bola',
  },
  {
    id: 'adidas-predator',
    name: 'Predator Edge',
    brand: 'Adidas',
    description: 'Leave defenders in the dust with the Predator Edge. Its lightweight construction and streamlined design are built for speed and control.',
    price: 395000,
    sizes: [7, 8, 9, 10, 11],
    images: [PlaceHolderImages[18], PlaceHolderImages[19]],
    category: 'Sepak Bola',
  },
  {
    id: 'ortuseight-catalyst',
    name: 'Catalyst Oracle',
    brand: 'Ortuseight',
    description: 'Sepatu bola dari Ortuseight yang dirancang untuk kecepatan dan kelincahan di lapangan. Dibuat dengan teknologi terkini untuk performa maksimal.',
    price: 389000,
    sizes: [8, 9, 10, 11],
    images: [PlaceHolderImages[20], PlaceHolderImages[21]],
    category: 'Sepak Bola',
  },
  {
    id: 'specs-lights-out',
    name: 'Lightspeed Reborn',
    brand: 'Specs',
    description: 'Rasakan kecepatan cahaya dengan Specs Lightspeed Reborn. Sepatu ini sangat ringan dan memberikan akselerasi eksplosif.',
    price: 399000,
    sizes: [8, 9, 10, 11, 12],
    images: [PlaceHolderImages[22], PlaceHolderImages[23]],
    category: 'Sepak Bola',
  },
  {
    id: 'mills-troya',
    name: 'Troya Agility',
    brand: 'Mills',
    description: 'Produk lokal dengan kualitas internasional. Mills Troya Agility menawarkan kenyamanan dan cengkeraman yang kuat di segala kondisi lapangan.',
    price: 329000,
    sizes: [7, 8, 9, 10, 11],
    images: [PlaceHolderImages[24], PlaceHolderImages[25]],
    category: 'Sepak Bola',
  },
  {
    id: 'mills-espada-fg',
    name: 'Espada FG',
    brand: 'Mills',
    description: 'Sepatu sepakbola MILLS "Espada" FG, dirancang untuk kecepatan dan kontrol yang luar biasa di lapangan. Kombinasi warna biru, pink, dan putih yang mencolok.',
    price: 459000,
    sizes: [8, 9, 10, 11, 12],
    images: [PlaceHolderImages[26], PlaceHolderImages[27]],
    category: 'Sepak Bola',
  },
];

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}
