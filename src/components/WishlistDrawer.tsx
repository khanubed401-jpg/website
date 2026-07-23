import React from 'react';
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { Product, CurrencyCode } from '../types';
import { formatPrice } from '../data/currencies';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistedProducts: Product[];
  currency: CurrencyCode;
  onRemoveFromWishlist: (product: Product) => void;
  onMoveToCart: (product: Product) => void;
}

export function WishlistDrawer({
  isOpen,
  onClose,
  wishlistedProducts,
  currency,
  onRemoveFromWishlist,
  onMoveToCart
}: WishlistDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end animate-fadeIn font-sans">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between overflow-hidden border-l border-stone-200">
        
        {/* Header */}
        <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-stone-900 text-white">
          <div className="flex items-center space-x-2">
            <Heart className="w-5 h-5 text-white fill-white" />
            <h3 className="font-light italic serif text-lg">Saved Suits ({wishlistedProducts.length})</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-300 hover:text-white transition-colors"
            aria-label="Close wishlist"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 divide-y divide-stone-100">
          {wishlistedProducts.length === 0 ? (
            <div className="py-16 text-center text-stone-500 space-y-3">
              <Heart className="w-12 h-12 text-stone-300 mx-auto" />
              <p className="font-light italic serif text-lg text-stone-900">Your wishlist is empty</p>
              <p className="text-xs text-stone-400">Save your favorite lawn suits and silk ensembles for later.</p>
              <button
                onClick={onClose}
                className="mt-2 px-5 py-3 bg-stone-900 text-white font-bold text-xs uppercase tracking-widest hover:bg-stone-800"
              >
                Browse Catalog
              </button>
            </div>
          ) : (
            wishlistedProducts.map((p) => (
              <div key={p.id} className="pt-4 first:pt-0 flex space-x-3 text-xs">
                <img
                  src={p.images[0]}
                  alt={p.name}
                  className="w-16 h-20 object-cover border border-stone-200 shrink-0"
                  referrerPolicy="no-referrer"
                />

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between">
                      <h4 className="font-bold text-stone-900 line-clamp-1">{p.name}</h4>
                      <button
                        onClick={() => onRemoveFromWishlist(p)}
                        className="text-stone-400 hover:text-rose-600 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] text-stone-500 font-bold uppercase tracking-widest mt-0.5">{p.category} • {p.pieceCount}</p>
                    <span className="font-bold text-stone-900 block mt-1">
                      {formatPrice(p.price, currency)}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      onMoveToCart(p);
                      onRemoveFromWishlist(p);
                    }}
                    className="mt-2 w-full py-2 bg-stone-900 text-white hover:bg-stone-800 font-bold text-[11px] uppercase tracking-widest transition-colors flex items-center justify-center space-x-1"
                  >
                    <ShoppingBag className="w-3 h-3" />
                    <span>Move To Bag</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-stone-200 bg-stone-50 text-center">
          <button
            onClick={onClose}
            className="w-full py-3 bg-stone-200 text-stone-800 font-bold text-xs uppercase tracking-widest hover:bg-stone-300 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
