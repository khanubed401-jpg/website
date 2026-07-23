import { Product } from '../types';

import heroImg from '../assets/images/kapda_hero_banner_1784843512740.jpg';
import lawnImg from '../assets/images/kapda_lawn_collection_1784843549742.jpg';
import pretImg from '../assets/images/kapda_stitched_pret_1784843563049.jpg';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'kb-101',
    name: 'Gilded Emerald Silk Ensemble',
    subtitle: 'Luxury Heavy Embroidered 3-Piece Silk Suit',
    price: 135,
    originalPrice: 175,
    category: 'Festive Velvet & Silk',
    fabric: 'Raw Silk & Organza Dupatta',
    pieceCount: '3 Piece',
    sizes: ['S', 'M', 'L', 'XL', 'Custom Stitching'],
    colors: [
      { name: 'Emerald Green', hex: '#0a5c36' },
      { name: 'Royal Ruby', hex: '#800020' },
      { name: 'Midnight Navy', hex: '#001f3f' }
    ],
    images: [
      heroImg,
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000'
    ],
    rating: 4.9,
    reviewCount: 48,
    isNew: true,
    isBestseller: true,
    discountPercent: 23,
    description: 'Immerse yourself in opulence with our Gilded Emerald Silk Ensemble. Intricately embellished with gold tilla, sequin accents, and resham threadwork on fine raw silk fabric. Paired with hand-patted organza embroidered dupatta and matching silk pants.',
    details: [
      'Embroidered Raw Silk Front & Back (3 yards)',
      'Hand-embellished Neckline Patch with tilla and sequins',
      'Organza Embroidered Dupatta with four-sided scalloped borders',
      'Dyed Silk Trouser Fabric (2.5 yards)',
      'Breathable, premium high-density weave'
    ],
    careInstructions: [
      'Dry clean only',
      'Do not iron directly over hand embellishments',
      'Store in a cotton garment bag away from direct sunlight'
    ],
    stitchingAvailable: true,
    inStock: true,
    stockCount: 12,
    sku: 'KB-SILK-101'
  },
  {
    id: 'kb-102',
    name: 'Blooming Meadow Lawn Suite',
    subtitle: 'Printed & Embroidered Summer Premium Lawn',
    price: 65,
    originalPrice: 85,
    category: 'Lawn & Cotton',
    fabric: 'Swiss Lawn & Chiffon',
    pieceCount: '3 Piece',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Unstitched'],
    colors: [
      { name: 'Pastel Mint', hex: '#b2e2d8' },
      { name: 'Soft Peach', hex: '#ffdab9' },
      { name: 'Blush Pink', hex: '#f4c2c2' }
    ],
    images: [
      lawnImg,
      'https://images.unsplash.com/photo-1563178406-4cdc2923acbc?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1000'
    ],
    rating: 4.8,
    reviewCount: 92,
    isNew: true,
    isBestseller: true,
    discountPercent: 24,
    description: 'Refresh your summer wardrobe with the Blooming Meadow Lawn Suit. Features breathable 100% fine Swiss Lawn with delicate floral print motifs, embroidered neckline patch, and a lightweight printed crinkle chiffon dupatta.',
    details: [
      'Digital Printed Swiss Lawn Kameez (3 Meters)',
      'Delicate Embroidered Organza Neckline & Hem Borders',
      'Digital Printed Crinkle Chiffon Dupatta (2.5 Meters)',
      'Dyed Soft Cotton Trouser (2.5 Meters)',
      'Ultra-lightweight and sweat-wicking for hot climates'
    ],
    careInstructions: [
      'Gentle machine wash or hand wash in cold water',
      'Line dry in shade to preserve print contrast',
      'Medium iron heat'
    ],
    stitchingAvailable: true,
    inStock: true,
    stockCount: 25,
    sku: 'KB-LAWN-102'
  },
  {
    id: 'kb-103',
    name: 'Artisanal Brass Stitched Kurti',
    subtitle: 'Ready-To-Wear Designer Cotton Prêt',
    price: 49,
    originalPrice: 60,
    category: 'Stitched Prêt',
    fabric: '100% Jacquard Cotton',
    pieceCount: '1 Piece',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Mustard Amber', hex: '#ffbf00' },
      { name: 'Terracotta Red', hex: '#e2725b' },
      { name: 'Olive Sage', hex: '#808000' }
    ],
    images: [
      pretImg,
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=1000'
    ],
    rating: 4.7,
    reviewCount: 34,
    isNew: false,
    isBestseller: true,
    discountPercent: 18,
    description: 'Chic, comfortable, and tailored to perfection. This ready-to-wear Jacquard Cotton Kurti features wooden button accents, subtle schiffli lace trimmings on sleeves, and a tailored straight collar.',
    details: [
      'Ready-To-Wear Stitched Tunic / Kurti',
      'Self-weave textured Jacquard cotton fabric',
      'A-line relaxed fit with side slits',
      'Schiffli lace work on sleeves and neckline'
    ],
    careInstructions: [
      'Hand wash recommended',
      'Do not bleach',
      'Warm iron inside out'
    ],
    stitchingAvailable: false,
    inStock: true,
    stockCount: 18,
    sku: 'KB-PRET-103'
  },
  {
    id: 'kb-104',
    name: 'Crimson Velvet Heritage Saree',
    subtitle: 'Hand-Embroidered Designer Silk Saree',
    price: 195,
    originalPrice: 240,
    category: 'Sarees & Lehengas',
    fabric: 'Velvet & Tissue Organza',
    pieceCount: 'Saree Set',
    sizes: ['Free Size + Custom Blouse'],
    colors: [
      { name: 'Crimson Burgundy', hex: '#800020' },
      { name: 'Midnight Black', hex: '#111111' },
      { name: 'Royal Sapphire', hex: '#0f52ba' }
    ],
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000'
    ],
    rating: 5.0,
    reviewCount: 29,
    isNew: true,
    isBestseller: true,
    discountPercent: 19,
    description: 'Exude timeless royal elegance with our Crimson Velvet Heritage Saree. Featuring zarosi embroidery and zari thread borders along plush micro-velvet fabric. Complete with an unstitched brocade blouse piece with sweetheart neckline stencil.',
    details: [
      'Full 5.5 Meter Velvet & Tissue Saree Drape',
      'Heavy Zardozi hand-crafted border border motif',
      'Includes 1 Meter Unstitched Silk Brocade Blouse Piece',
      'Petticoat lining satin fabric included'
    ],
    careInstructions: [
      'Dry clean exclusively',
      'Hang in padded hanger'
    ],
    stitchingAvailable: true,
    inStock: true,
    stockCount: 6,
    sku: 'KB-SAREE-104'
  },
  {
    id: 'kb-105',
    name: 'Imperial White Kurta Set',
    subtitle: 'Men’s Embroidered Raw Silk Kurta & Pajama',
    price: 89,
    originalPrice: 110,
    category: "Men's Collection",
    fabric: 'Pure Cotton Silk',
    pieceCount: '2 Piece',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Pearl White', hex: '#f8f9fa' },
      { name: 'Midnight Navy', hex: '#112233' },
      { name: 'Charcoal Grey', hex: '#333333' }
    ],
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=1000'
    ],
    rating: 4.9,
    reviewCount: 51,
    isNew: false,
    isBestseller: true,
    discountPercent: 19,
    description: 'Refined menswear for festive celebrations and weddings. Crafted from breathable raw cotton silk featuring subtle Mandarin collar threadwork embroidery, matching slim-fit churidar pajama, and concealed button placket.',
    details: [
      'Stitched Men’s Kurta with Mandarin Band Collar',
      'Tone-on-tone fine neck embroidery',
      'Includes matching elasticated Churidar Pajama',
      'Dual side seam pockets'
    ],
    careInstructions: [
      'Dry clean or soft hand wash',
      'Warm iron'
    ],
    stitchingAvailable: false,
    inStock: true,
    stockCount: 15,
    sku: 'KB-MEN-105'
  },
  {
    id: 'kb-106',
    name: 'Sapphire Bloom Unstitched 3PC',
    subtitle: 'Digital Printed Cotton Satin Unstitched Suit',
    price: 58,
    originalPrice: 75,
    category: 'Unstitched Suits',
    fabric: 'Cotton Satin & Net Dupatta',
    pieceCount: '3 Piece',
    sizes: ['Unstitched Fabric', 'Custom Tailoring'],
    colors: [
      { name: 'Deep Sapphire', hex: '#0f52ba' },
      { name: 'Maroon Wine', hex: '#6b0d0d' }
    ],
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000',
      heroImg
    ],
    rating: 4.6,
    reviewCount: 42,
    isNew: true,
    isBestseller: false,
    discountPercent: 22,
    description: 'An enchanting fusion of geometric patterns and deep sapphire florals. Premium unstitched cotton satin fabric with heavy embroidered organza sleeve cuffs and a gold foil printed net dupatta.',
    details: [
      'Cotton Satin Shirt Fabric (3.25 Yards)',
      'Embroidered Organza Sleeves & Daman Lace',
      'Gold Foil Printed Soft Net Dupatta (2.5 Yards)',
      'Solid Cotton Trouser (2.5 Yards)'
    ],
    careInstructions: [
      'Hand wash gently in cold water',
      'Do not twist or wring'
    ],
    stitchingAvailable: true,
    inStock: true,
    stockCount: 20,
    sku: 'KB-UNST-106'
  },
  {
    id: 'kb-107',
    name: 'Ethereal Pastels Tiered Maxi Dress',
    subtitle: 'Modern Indo-Western Chiffon Flowing Dress',
    price: 79,
    originalPrice: 99,
    category: 'Western Wear',
    fabric: 'Georgette Chiffon & Lining',
    pieceCount: '1 Piece',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Lavender Breeze', hex: '#e6e6fa' },
      { name: 'Sky Blue', hex: '#87ceeb' },
      { name: 'Dusty Rose', hex: '#dcae96' }
    ],
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=1000'
    ],
    rating: 4.8,
    reviewCount: 19,
    isNew: true,
    isBestseller: false,
    discountPercent: 20,
    description: 'Breathe effortless glamour into evening soirees with this flowing tiered georgette dress. Features a smocked waist band, balloon sleeves with elastic cuffs, and delicate crystal button keyhole back.',
    details: [
      'Stitched Floor-Length Tiered Maxi',
      'Soft inner silk lining for modesty and comfort',
      'Flexible elastic waist cincher',
      'Lightweight flowy flair'
    ],
    careInstructions: [
      'Machine wash cold on gentle cycle',
      'Steam iron'
    ],
    stitchingAvailable: false,
    inStock: true,
    stockCount: 14,
    sku: 'KB-WEST-107'
  },
  {
    id: 'kb-108',
    name: 'Majestic Royal Bridal Lehenga',
    subtitle: 'Hand-Crafted Raw Silk & Tilla Work Lehenga Set',
    price: 320,
    originalPrice: 390,
    category: 'Sarees & Lehengas',
    fabric: 'Pure Raw Silk & Net',
    pieceCount: 'Lehenga Set',
    sizes: ['Custom Tailoring Only'],
    colors: [
      { name: 'Bridal Crimson', hex: '#990000' },
      { name: 'Marigold Gold', hex: '#e1ad01' }
    ],
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1000',
      heroImg
    ],
    rating: 5.0,
    reviewCount: 15,
    isNew: false,
    isBestseller: true,
    discountPercent: 18,
    description: 'The pinnacle of artisan bridal couture. Our Majestic Royal Lehenga is densely worked with antique dabka, kora, gotta patti, and Swarovski crystal stone motifs. Includes flared lehenga skirt, choli top, and dual bridal dupattas.',
    details: [
      'Heavy Hand-embellished Raw Silk Lehenga Skirt (16 Kali Flare)',
      'Matching Stitched/Unstitched Choli Top',
      'Primary Embroidered Velvet Border Dupatta',
      'Secondary Lightweight Net Head Dupatta'
    ],
    careInstructions: [
      'Specialist dry clean only',
      'Store wrapped in unbleached muslin cloth'
    ],
    stitchingAvailable: true,
    inStock: true,
    stockCount: 3,
    sku: 'KB-LEH-108'
  },
  {
    id: 'kb-109',
    name: 'Marigold Lawn Summer Co-Ord',
    subtitle: '2-Piece Stitched Summer Cotton Lawn Set',
    price: 52,
    originalPrice: 65,
    category: 'Stitched Prêt',
    fabric: '100% Breathable Cotton Lawn',
    pieceCount: '2 Piece',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Sunshine Yellow', hex: '#ffcc00' },
      { name: 'Teal Blue', hex: '#008080' }
    ],
    images: [
      lawnImg,
      pretImg
    ],
    rating: 4.8,
    reviewCount: 38,
    isNew: true,
    isBestseller: false,
    discountPercent: 20,
    description: 'Vibrant, easy-going summer elegance. Features a relaxed tunic top with embroidered pocket detail and matching cropped culottes trouser pants in soft 100% combed lawn cotton.',
    details: [
      'Stitched Short Tunic Shirt',
      'Stitched Matching Straight Culottes with side pockets',
      '100% Premium Lawn Cotton Thread'
    ],
    careInstructions: [
      'Cold water wash',
      'Hang dry'
    ],
    stitchingAvailable: false,
    inStock: true,
    stockCount: 22,
    sku: 'KB-PRET-109'
  },
  {
    id: 'kb-110',
    name: 'Midnight Velvet Embroidered Suit',
    subtitle: 'Micro Velvet 3PC Formal Evening Wear',
    price: 155,
    originalPrice: 190,
    category: 'Festive Velvet & Silk',
    fabric: 'Plush Micro Velvet & Pashmina',
    pieceCount: '3 Piece',
    sizes: ['S', 'M', 'L', 'XL', 'Custom Stitching'],
    colors: [
      { name: 'Midnight Navy', hex: '#0b132b' },
      { name: 'Deep Burgundy', hex: '#4a0e17' },
      { name: 'Forest Jade', hex: '#1b4332' }
    ],
    images: [
      heroImg,
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000'
    ],
    rating: 4.9,
    reviewCount: 45,
    isNew: true,
    isBestseller: true,
    discountPercent: 18,
    description: 'Designed for autumn and winter weddings. Plush 9000 Micro Velvet with intricate silver tilla handwork along the collar, sleeves, and daman, complemented by a warm soft pashmina woven shawl.',
    details: [
      'Micro Velvet Embroidered Front & Back Shirt (3 yards)',
      'Heavy Embroidered Sleeve Border Strips',
      'Woven Jacquard Pashmina Shawl Dupatta (2.5 yards)',
      'Dyed Raw Silk Trouser Fabric'
    ],
    careInstructions: [
      'Dry clean recommended',
      'Steam iron only'
    ],
    stitchingAvailable: true,
    inStock: true,
    stockCount: 9,
    sku: 'KB-VEL-110'
  },
  {
    id: 'kb-111',
    name: 'Classic Black Designer Waistcoat',
    subtitle: 'Men’s Embroidered Jamawar Waistcoat Jacket',
    price: 45,
    originalPrice: 55,
    category: "Men's Collection",
    fabric: 'Textured Jamawar Silk',
    pieceCount: '1 Piece',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Jet Black', hex: '#000000' },
      { name: 'Golden Beige', hex: '#d4af37' }
    ],
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1000'
    ],
    rating: 4.8,
    reviewCount: 27,
    isNew: false,
    isBestseller: false,
    discountPercent: 18,
    description: 'Elevate your festive look with this structured Jamawar silk waistcoat jacket. Features antique brass buttons, pocket square slot, and silk lining.',
    details: [
      'Tailored Men’s Festive Waistcoat',
      'Metallic custom buttons',
      'Smooth inner satin lining'
    ],
    careInstructions: [
      'Dry clean'
    ],
    stitchingAvailable: false,
    inStock: true,
    stockCount: 16,
    sku: 'KB-MEN-111'
  },
  {
    id: 'kb-112',
    name: 'Rose Gold Organza Fantasy',
    subtitle: '3-Piece Unstitched Tissue Organza Festive Suit',
    price: 110,
    originalPrice: 140,
    category: 'Unstitched Suits',
    fabric: 'Tissue Organza & Raw Silk',
    pieceCount: '3 Piece',
    sizes: ['Unstitched Fabric', 'Custom Stitching'],
    colors: [
      { name: 'Rose Gold', hex: '#b76e79' },
      { name: 'Champagne Gold', hex: '#f7e7ce' }
    ],
    images: [
      pretImg,
      heroImg
    ],
    rating: 4.9,
    reviewCount: 31,
    isNew: true,
    isBestseller: false,
    discountPercent: 21,
    description: 'Soft sheen tissue organza shirt embellished with intricate foil printing, pearls, and cutwork borders. Comes with embroidered organza dupatta and silk trouser fabric.',
    details: [
      'Foil Printed Tissue Organza Front & Back',
      'Cutwork Organza Sleeve & Border Patches',
      'Pearl-embellished Organza Dupatta',
      'Raw Silk Trouser Fabric'
    ],
    careInstructions: ['Dry clean only'],
    stitchingAvailable: true,
    inStock: true,
    stockCount: 8,
    sku: 'KB-UNST-112'
  }
];
