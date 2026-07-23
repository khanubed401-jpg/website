import React, { useState } from 'react';
import { X, Search, PackageCheck, CheckCircle2, Clock, Truck, MapPin, Sparkles } from 'lucide-react';
import { Order, CurrencyCode } from '../types';
import { formatPrice } from '../data/currencies';

interface OrderTrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  currency: CurrencyCode;
}

export function OrderTrackingModal({
  isOpen,
  onClose,
  orders,
  currency
}: OrderTrackingModalProps) {
  if (!isOpen) return null;

  const [inputQuery, setInputQuery] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(orders[0] || null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!inputQuery.trim()) return;

    const query = inputQuery.trim().toUpperCase();
    const found = orders.find(
      (o) => o.id.toUpperCase() === query || o.trackingNumber.toUpperCase() === query || o.customer.email.toLowerCase() === query.toLowerCase()
    );

    if (found) {
      setSearchedOrder(found);
    } else {
      setErrorMsg(`No order or tracking record found matching "${inputQuery}"`);
    }
  };

  const steps = [
    { label: 'Order Confirmed', desc: 'Fabric reserved', done: true },
    { label: 'Master Tailoring', desc: 'Custom stitching & embellishment', done: true },
    { label: 'Quality Check', desc: 'Final inspection & steam press', done: searchedOrder ? searchedOrder.status !== 'Processing' : false },
    { label: 'Air Transit', desc: 'Handed over to Express Courier', done: searchedOrder ? searchedOrder.status === 'Shipped' || searchedOrder.status === 'Delivered' : false },
    { label: 'Delivered', desc: 'Handed to recipient', done: searchedOrder ? searchedOrder.status === 'Delivered' : false }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn font-sans">
      <div className="bg-white max-w-xl w-full p-6 sm:p-8 relative border border-stone-200 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-900"
          aria-label="Close tracking"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-6">
          <div className="p-3 bg-stone-900 text-white">
            <PackageCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-light italic serif text-stone-900">Track Order Status</h3>
            <p className="text-xs text-stone-500">Enter Order ID (e.g. KB-101) or Courier Tracking Code</p>
          </div>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Order ID / Tracking Number / Email"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            className="flex-1 bg-stone-100 border-none px-3.5 py-2.5 font-mono text-xs font-bold uppercase text-stone-900 outline-none"
          />
          <button
            type="submit"
            className="bg-stone-900 text-white font-bold px-5 py-2.5 text-xs uppercase tracking-widest hover:bg-stone-800 transition-colors flex items-center space-x-1"
          >
            <Search className="w-4 h-4" />
            <span>Search</span>
          </button>
        </form>

        {errorMsg && (
          <p className="text-xs text-rose-600 font-bold mb-4 p-3 bg-rose-50 border border-rose-200">{errorMsg}</p>
        )}

        {/* Active Order Details Card */}
        {searchedOrder ? (
          <div className="space-y-6">
            <div className="p-4 bg-stone-50 border border-stone-200 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-light italic serif text-stone-900 text-lg">Order #{searchedOrder.id}</span>
                <span className="px-2.5 py-0.5 bg-stone-900 text-white font-bold uppercase tracking-widest text-[10px]">
                  {searchedOrder.status}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-stone-600 pt-2 border-t border-stone-200">
                <div><span>Placed On:</span> <strong className="text-stone-900">{searchedOrder.createdAt}</strong></div>
                <div><span>Est. Delivery:</span> <strong className="text-stone-900">{searchedOrder.estimatedDelivery}</strong></div>
                <div><span>Customer:</span> <strong className="text-stone-900">{searchedOrder.customer.fullName}</strong></div>
                <div><span>Tracking #:</span> <strong className="font-mono text-stone-900">{searchedOrder.trackingNumber}</strong></div>
              </div>
            </div>

            {/* Timeline Progress */}
            <div>
              <h4 className="text-xs font-bold text-stone-900 uppercase tracking-widest mb-4">Milestone Progress</h4>
              <div className="space-y-4 relative pl-6 before:content-[''] before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-stone-200">
                {steps.map((st, idx) => (
                  <div key={idx} className="relative flex items-start space-x-3 text-xs">
                    <div className={`absolute -left-6 top-0.5 w-5 h-5 flex items-center justify-center text-[10px] font-bold ${
                      st.done ? 'bg-stone-900 text-white' : 'bg-stone-200 text-stone-500'
                    }`}>
                      {st.done ? '✓' : idx + 1}
                    </div>
                    <div>
                      <h5 className={`font-bold ${st.done ? 'text-stone-900' : 'text-stone-400'}`}>{st.label}</h5>
                      <p className="text-[11px] text-stone-500">{st.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Items Summary */}
            <div className="p-3 bg-stone-50 border border-stone-200 text-xs space-y-1">
              <span className="font-bold text-stone-900 uppercase tracking-widest text-[10px] block mb-1">Items in Parcel:</span>
              {searchedOrder.items.map((it, idx) => (
                <div key={idx} className="flex justify-between text-stone-700">
                  <span>{it.quantity}x {it.product.name} ({it.selectedSize})</span>
                  <span className="font-bold">{formatPrice((it.product.price + it.stitchingPrice) * it.quantity, currency)}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-center text-xs text-stone-500 py-6 italic">
            Place an order through secure checkout to view real-time stitching & dispatch status here!
          </p>
        )}
      </div>
    </div>
  );
}
