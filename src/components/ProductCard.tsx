import React, { useState } from 'react';
import { Heart, Eye, ShoppingBag, Star, CheckCircle2, Sparkles, AlertCircle } from 'lucide-react';
import { Product, CurrencyCode, ProductColor } from '../types';
import { formatPrice } from '../data/currencies';

interface ProductCardProps {
  key?: string;
  product: Product;
  currency: CurrencyCode;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: ProductColor, stitching: 'Unstitched' | 'Standard Stitched') => void;
}

export function ProductCard({
  product,
  currency,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart
}: ProductCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'Standard');

  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  return (
    <div className="group bg-white border border-stone-200 hover:border-stone-400 transition-all duration-300 flex flex-col h-full relative font-sans">
      {/* Image Container */}
      <div 
        className="relative aspect-[3/4] bg-stone-200 overflow-hidden cursor-pointer"
        onMouseEnter={() => product.images.length > 1 && setCurrentImageIndex(1)}
        onMouseLeave={() => setCurrentImageIndex(0)}
        onClick={() => onQuickView(product)}
      >
        <img
          src={product.images[currentImageIndex] || product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          referrerPolicy="no-referrer"
        />

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col space-y-1 z-10 pointer-events-none">
          {product.discountPercent && (
            <span className="px-2 py-0.5 bg-stone-900 text-white text-[10px] font-bold uppercase tracking-tighter shadow-xs">
              {product.discountPercent}% OFF
            </span>
          )}
          {product.isNew && (
            <span className="px-2 py-0.5 bg-white text-stone-900 text-[10px] font-bold uppercase tracking-tighter border border-stone-200 shadow-xs">
              NEW
            </span>
          )}
          {product.isBestseller && (
            <span className="px-2 py-0.5 bg-stone-100 text-stone-800 text-[10px] font-bold uppercase tracking-tighter border border-stone-200 shadow-xs">
              BESTSELLER
            </span>
          )}
        </div>

        {/* Wishlist Heart Toggle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-xs transition-all z-10 ${
            isWishlisted
              ? 'bg-stone-900 text-white'
              : 'bg-white/80 text-stone-700 hover:text-stone-900 hover:bg-white'
          }`}
          aria-label="Save to wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
        </button>

        {/* Quick View Floating Button */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 hidden sm:block">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="w-full bg-white/90 backdrop-blur-xs text-stone-900 hover:bg-stone-900 hover:text-white py-2 text-xs font-bold uppercase tracking-widest border border-stone-900 transition-all flex items-center justify-center space-x-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Subtitle & Piece Count */}
          <div className="flex items-center justify-between text-[11px] text-stone-400 uppercase tracking-widest font-semibold mb-1">
            <span>{product.category}</span>
            <span>{product.pieceCount}</span>
          </div>

          {/* Title */}
          <h3 
            onClick={() => onQuickView(product)}
            className="text-sm font-medium text-stone-900 group-hover:underline transition-colors line-clamp-1 cursor-pointer"
          >
            {product.name}
          </h3>

          <p className="text-xs text-stone-500 line-clamp-1 mt-0.5">
            {product.subtitle}
          </p>

          {/* Fabric & Rating */}
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-stone-100 text-xs">
            <span className="text-[11px] text-stone-500 truncate">
              {product.fabric}
            </span>
            <div className="flex items-center space-x-1 shrink-0">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="font-bold text-stone-800">{product.rating}</span>
            </div>
          </div>

          {/* Sizes preview */}
          <div className="mt-3 flex items-center space-x-1 overflow-x-auto no-scrollbar py-0.5">
            <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider mr-1 shrink-0">Size:</span>
            {product.sizes.slice(0, 4).map((s) => (
              <button
                key={s}
                onClick={() => setSelectedSize(s)}
                className={`px-1.5 py-0.5 text-[10px] font-bold rounded-none border transition-all ${
                  selectedSize === s
                    ? 'border-stone-900 bg-stone-900 text-white'
                    : 'border-stone-200 text-stone-600 hover:border-stone-400'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing & Add to Cart */}
        <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
          <div>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-sm font-bold text-stone-900">
                {formatPrice(product.price, currency)}
              </span>
              {hasDiscount && (
                <span className="text-xs text-stone-400 line-through">
                  {formatPrice(product.originalPrice!, currency)}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={() => onAddToCart(product, selectedSize, product.colors[0], 'Unstitched')}
            className="p-2 bg-stone-900 text-white hover:bg-stone-800 rounded-full transition-all active:scale-95"
            aria-label="Add to cart"
            title="Add to Bag"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
