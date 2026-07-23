export type CategoryType = 
  | 'All'
  | 'Lawn & Cotton'
  | 'Stitched Prêt'
  | 'Unstitched Suits'
  | 'Sarees & Lehengas'
  | "Men's Collection"
  | 'Western Wear'
  | 'Festive Velvet & Silk'
  | 'Sale & Clearance';

export type CurrencyCode = 'USD' | 'INR' | 'PKR' | 'GBP' | 'EUR';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rate: number; // multiplier relative to USD
  prefix: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface CustomMeasurement {
  bust: string;
  waist: string;
  hips: string;
  length: string;
  shoulder: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number; // Base USD
  originalPrice?: number;
  category: CategoryType;
  fabric: string;
  pieceCount: '1 Piece' | '2 Piece' | '3 Piece' | 'Saree Set' | 'Lehenga Set';
  sizes: string[];
  colors: ProductColor[];
  images: string[];
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isBestseller?: boolean;
  discountPercent?: number;
  description: string;
  details: string[];
  careInstructions: string[];
  stitchingAvailable: boolean;
  inStock: boolean;
  stockCount: number;
  sku: string;
}

export interface Review {
  id: string;
  productId: string;
  productName?: string;
  customerName: string;
  customerLocation: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  fitFeedback: 'True to Size' | 'Runs Small' | 'Runs Large';
  helpfulCount: number;
  photos?: string[];
}

export type StitchingOption = 'Unstitched' | 'Standard Stitched' | 'Custom Tailoring';

export interface CartItem {
  id: string; // unique cart line item ID
  product: Product;
  selectedSize: string;
  selectedColor: ProductColor;
  stitchingOption: StitchingOption;
  customMeasurements?: CustomMeasurement;
  quantity: number;
  stitchingPrice: number;
}

export interface FilterState {
  category: CategoryType;
  minPrice: number;
  maxPrice: number;
  sizes: string[];
  fabrics: string[];
  searchQuery: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
  inStockOnly: boolean;
  discountOnly: boolean;
  pieceCounts: string[];
}

export interface CustomerShippingInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  apartment?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  taxAmount: number;
  totalAmount: number;
  currency: CurrencyCode;
  currencySymbol: string;
  customer: CustomerShippingInfo;
  paymentMethod: 'card' | 'cod' | 'upi' | 'applepay';
  shippingMethod: 'standard' | 'express';
  status: 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered';
  createdAt: string;
  estimatedDelivery: string;
  trackingNumber: string;
}
