import React, { useState } from 'react';
import { 
  X, Trash2, ShoppingBag, ArrowRight, Tag, Gift, Truck, 
  ShieldCheck, AlertCircle, Sparkles, Check
} from 'lucide-react';
import { CartItem, CurrencyCode } from '../types';
import { formatPrice } from '../data/currencies';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: CurrencyCode;
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  appliedCoupon: { code: string; percent: number } | null;
  onApplyCoupon: (code: string) => boolean;
  onRemoveCoupon: () => void;
  onProceedCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  currency,
  onUpdateQuantity,
  onRemoveItem,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  onProceedCheckout
}: CartDrawerProps) {
  if (!isOpen) return null;

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [isGiftWrapped, setIsGiftWrapped] = useState(false);
  const [orderNotes, setOrderNotes] = useState('');

  // Subtotal calculation
  const rawSubtotal = items.reduce((acc, item) => {
    return acc + (item.product.price + item.stitchingPrice) * item.quantity;
  }, 0);

  const giftWrapFee = isGiftWrapped ? 5 : 0;
  const discountAmount = appliedCoupon ? (rawSubtotal * appliedCoupon.percent) / 100 : 0;
  
  // Free shipping threshold = $100
  const freeShippingThreshold = 100;
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - rawSubtotal);
  const isFreeShippingUnlocked = amountToFreeShipping === 0;

  const finalShippingFee = isFreeShippingUnlocked ? 0 : 10;
  const finalTotal = rawSubtotal - discountAmount + giftWrapFee + (items.length > 0 ? finalShippingFee : 0);

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    if (!couponInput.trim()) return;

    const success = onApplyCoupon(couponInput.trim());
    if (!success) {
      setCouponError('Invalid promo code. Try KAPDA10 or WELCOME15');
    } else {
      setCouponInput('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end animate-fadeIn font-sans">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between overflow-hidden border-l border-stone-200">
        
        {/* Header */}
        <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-stone-900 text-white">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-5 h-5 text-stone-300" />
            <h3 className="font-light italic serif text-lg">Your Bag ({items.length})</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-300 hover:text-white transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Meter */}
        <div className="bg-stone-100 p-3 px-5 border-b border-stone-200 text-xs">
          <div className="flex items-center justify-between font-bold text-stone-900 mb-1">
            <span className="flex items-center space-x-1">
              <Truck className="w-4 h-4 text-stone-700" />
              <span>
                {isFreeShippingUnlocked 
                  ? '🎉 UNLOCKED FREE EXPRESS SHIPPING!' 
                  : `Add ${formatPrice(amountToFreeShipping, currency)} more for FREE Express Shipping!`}
              </span>
            </span>
          </div>
          <div className="w-full bg-stone-200 h-1.5 overflow-hidden">
            <div
              className="bg-stone-900 h-full transition-all duration-500"
              style={{ width: `${Math.min(100, (rawSubtotal / freeShippingThreshold) * 100)}%` }}
            />
          </div>
        </div>

        {/* Item List Container */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 divide-y divide-stone-100">
          {items.length === 0 ? (
            <div className="py-16 text-center text-stone-500 space-y-3">
              <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto" />
              <p className="font-light italic serif text-lg text-stone-900">Your bag is empty</p>
              <p className="text-xs text-stone-400">Discover our latest lawn & silk collections.</p>
              <button
                onClick={onClose}
                className="mt-2 px-5 py-3 bg-stone-900 text-white font-bold text-xs uppercase tracking-widest hover:bg-stone-800"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            items.map((item) => {
              const itemUnitPrice = item.product.price + item.stitchingPrice;
              const itemTotalPrice = itemUnitPrice * item.quantity;

              return (
                <div key={item.id} className="pt-4 first:pt-0 flex space-x-3 text-xs">
                  {/* Thumbnail */}
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 h-24 object-cover border border-stone-200 shrink-0"
                    referrerPolicy="no-referrer"
                  />

                  {/* Info */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="font-bold text-stone-900 line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-stone-400 hover:text-rose-600 transition-colors p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-[11px] text-stone-500 mt-0.5">
                        Size: <strong className="text-stone-900">{item.selectedSize}</strong> • Stitching: <strong className="text-stone-900">{item.stitchingOption}</strong>
                      </p>

                      {item.customMeasurements && (
                        <p className="text-[10px] text-stone-800 bg-stone-100 p-1 mt-1 font-mono">
                          Fit: B:{item.customMeasurements.bust}" W:{item.customMeasurements.waist}" L:{item.customMeasurements.length}"
                        </p>
                      )}
                    </div>

                    {/* Quantity & Item Total */}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-stone-300 bg-stone-100">
                        <button
                          onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="px-2 py-0.5 font-bold hover:bg-stone-200"
                        >
                          -
                        </button>
                        <span className="px-2 font-bold text-stone-900">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-0.5 font-bold hover:bg-stone-200"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-bold text-stone-900 text-sm">
                        {formatPrice(itemTotalPrice, currency)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Checkout Summary */}
        {items.length > 0 && (
          <div className="p-5 border-t border-stone-200 bg-stone-50 space-y-3 text-xs">
            
            {/* Promo Code Input */}
            <div>
              {appliedCoupon ? (
                <div className="flex items-center justify-between p-2 bg-stone-900 text-white font-bold text-xs">
                  <span className="flex items-center space-x-1">
                    <Tag className="w-3.5 h-3.5" />
                    <span>Coupon "{appliedCoupon.code}" ({appliedCoupon.percent}% OFF)</span>
                  </span>
                  <button onClick={onRemoveCoupon} className="text-rose-400 font-bold hover:underline">
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCouponSubmit} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Promo code (e.g. KAPDA10)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="flex-1 bg-stone-100 border-none px-3 py-2 uppercase font-bold text-stone-900 outline-none text-xs"
                  />
                  <button
                    type="submit"
                    className="bg-stone-900 text-white px-4 py-2 font-bold uppercase tracking-widest text-xs hover:bg-stone-800 transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}
              {couponError && <p className="text-[10px] text-rose-600 font-bold mt-1">{couponError}</p>}
            </div>

            {/* Gift Wrap Toggle */}
            <label className="flex items-center justify-between bg-white p-2.5 border border-stone-200 cursor-pointer font-medium text-stone-800">
              <span className="flex items-center space-x-2">
                <Gift className="w-4 h-4 text-stone-700" />
                <span className="text-xs">Add Premium Gift Packaging (+$5)</span>
              </span>
              <input
                type="checkbox"
                checked={isGiftWrapped}
                onChange={(e) => setIsGiftWrapped(e.target.checked)}
                className="accent-stone-900 cursor-pointer"
              />
            </label>

            {/* Price Calculations */}
            <div className="space-y-1.5 pt-2 border-t border-stone-200 text-stone-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-stone-900">{formatPrice(rawSubtotal, currency)}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-stone-900 font-bold">
                  <span>Promo Discount ({appliedCoupon.percent}%)</span>
                  <span>-{formatPrice(discountAmount, currency)}</span>
                </div>
              )}
              {isGiftWrapped && (
                <div className="flex justify-between">
                  <span>Gift Packaging</span>
                  <span>+{formatPrice(giftWrapFee, currency)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Estimated Shipping</span>
                <span>{isFreeShippingUnlocked ? 'FREE' : formatPrice(finalShippingFee, currency)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-stone-900 pt-2 border-t border-stone-200">
                <span>Total Amount</span>
                <span>{formatPrice(finalTotal, currency)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => {
                onClose();
                onProceedCheckout();
              }}
              className="w-full bg-stone-900 text-white hover:bg-stone-800 py-3.5 font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center space-x-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Proceed To Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
