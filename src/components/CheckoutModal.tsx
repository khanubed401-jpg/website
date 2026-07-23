import React, { useState } from 'react';
import { 
  X, CheckCircle2, ShieldCheck, CreditCard, Lock, Truck, 
  MapPin, Phone, Mail, User, Sparkles, Printer, Copy, Check
} from 'lucide-react';
import { CartItem, CurrencyCode, Order, CustomerShippingInfo } from '../types';
import { formatPrice } from '../data/currencies';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: CurrencyCode;
  appliedCoupon: { code: string; percent: number } | null;
  onCompleteOrder: (order: Order) => void;
}

export function CheckoutModal({
  isOpen,
  onClose,
  items,
  currency,
  appliedCoupon,
  onCompleteOrder
}: CheckoutModalProps) {
  if (!isOpen) return null;

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Customer Shipping Info Form
  const [shippingInfo, setShippingInfo] = useState<CustomerShippingInfo>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States'
  });

  // Shipping Method
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');

  // Payment Method & Card Details
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod' | 'upi' | 'applepay'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');

  // Completed Order State
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [copiedTracking, setCopiedTracking] = useState(false);

  // Calculated totals
  const subtotal = items.reduce((acc, i) => acc + (i.product.price + i.stitchingPrice) * i.quantity, 0);
  const discountAmount = appliedCoupon ? (subtotal * appliedCoupon.percent) / 100 : 0;
  const shippingFee = shippingMethod === 'express' ? 25 : (subtotal >= 100 ? 0 : 10);
  const taxAmount = Math.round((subtotal - discountAmount) * 0.05);
  const totalAmount = subtotal - discountAmount + shippingFee + taxAmount;

  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();

    const newOrder: Order = {
      id: `KB-${Math.floor(100000 + Math.random() * 900000)}`,
      items,
      subtotal,
      discountAmount,
      shippingFee,
      taxAmount,
      totalAmount,
      currency,
      currencySymbol: formatPrice(1, currency).charAt(0),
      customer: shippingInfo,
      paymentMethod,
      shippingMethod,
      status: 'Processing',
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      estimatedDelivery: shippingMethod === 'express' ? '2-3 Business Days' : '4-6 Business Days',
      trackingNumber: `TRK-${Math.random().toString(36).substring(2, 10).toUpperCase()}`
    };

    setCompletedOrder(newOrder);
    onCompleteOrder(newOrder);
    setStep(4);
  };

  const copyTracking = () => {
    if (completedOrder) {
      navigator.clipboard.writeText(completedOrder.trackingNumber);
      setCopiedTracking(true);
      setTimeout(() => setCopiedTracking(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn font-sans">
      <div className="bg-white max-w-3xl w-full max-h-[92vh] overflow-y-auto relative border border-stone-200 flex flex-col">
        
        {/* Modal Header */}
        <div className="p-5 bg-stone-900 text-white flex items-center justify-between sticky top-0 z-20 border-b border-stone-800">
          <div>
            <span className="text-[10px] font-bold tracking-widest uppercase text-stone-400 block">
              SECURE 256-BIT SSL ENCRYPTED CHECKOUT
            </span>
            <h3 className="font-light italic serif text-lg text-white">
              Kapda Bazaar Checkout
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-300 hover:text-white transition-colors"
            aria-label="Close checkout"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar */}
        <div className="bg-stone-100 p-3 px-6 border-b border-stone-200 flex items-center justify-between text-xs font-bold text-stone-700">
          <div className={`flex items-center space-x-1 ${step >= 1 ? 'text-stone-900 font-extrabold' : 'text-stone-400'}`}>
            <span className="w-5 h-5 bg-stone-900 text-white text-[10px] flex items-center justify-center font-bold">1</span>
            <span className="uppercase tracking-widest text-[10px]">Shipping</span>
          </div>
          <span className="text-stone-300">→</span>
          <div className={`flex items-center space-x-1 ${step >= 2 ? 'text-stone-900 font-extrabold' : 'text-stone-400'}`}>
            <span className="w-5 h-5 bg-stone-900 text-white text-[10px] flex items-center justify-center font-bold">2</span>
            <span className="uppercase tracking-widest text-[10px]">Method</span>
          </div>
          <span className="text-stone-300">→</span>
          <div className={`flex items-center space-x-1 ${step >= 3 ? 'text-stone-900 font-extrabold' : 'text-stone-400'}`}>
            <span className="w-5 h-5 bg-stone-900 text-white text-[10px] flex items-center justify-center font-bold">3</span>
            <span className="uppercase tracking-widest text-[10px]">Payment</span>
          </div>
          <span className="text-stone-300">→</span>
          <div className={`flex items-center space-x-1 ${step === 4 ? 'text-stone-900 font-extrabold' : 'text-stone-400'}`}>
            <span className="w-5 h-5 bg-stone-900 text-white text-[10px] flex items-center justify-center font-bold">4</span>
            <span className="uppercase tracking-widest text-[10px]">Confirmed</span>
          </div>
        </div>

        {/* Checkout Content Body */}
        <div className="p-6 sm:p-8 space-y-6 flex-1">
          
          {/* STEP 1: CUSTOMER SHIPPING INFORMATION */}
          {step === 1 && (
            <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-4 text-xs">
              <h4 className="font-light italic serif text-stone-900 text-lg flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-stone-800" />
                <span>Shipping Address & Contact Info</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-stone-700 uppercase tracking-widest text-[10px] block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ayesha Rahman"
                    value={shippingInfo.fullName}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, fullName: e.target.value })}
                    className="w-full bg-stone-100 border-none p-2.5 font-bold text-stone-900 outline-none"
                  />
                </div>
                <div>
                  <label className="font-bold text-stone-700 uppercase tracking-widest text-[10px] block mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. ayesha@example.com"
                    value={shippingInfo.email}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                    className="w-full bg-stone-100 border-none p-2.5 font-bold text-stone-900 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-stone-700 uppercase tracking-widest text-[10px] block mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 000-1234"
                    value={shippingInfo.phone}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                    className="w-full bg-stone-100 border-none p-2.5 font-bold text-stone-900 outline-none"
                  />
                </div>
                <div>
                  <label className="font-bold text-stone-700 uppercase tracking-widest text-[10px] block mb-1">Country / Region *</label>
                  <select
                    value={shippingInfo.country}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, country: e.target.value })}
                    className="w-full bg-stone-100 border-none p-2.5 font-bold text-stone-900 outline-none cursor-pointer"
                  >
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Canada">Canada</option>
                    <option value="India">India</option>
                    <option value="Pakistan">Pakistan</option>
                    <option value="United Arab Emirates">United Arab Emirates</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-stone-700 uppercase tracking-widest text-[10px] block mb-1">Street Address *</label>
                <input
                  type="text"
                  required
                  placeholder="123 Luxury Avenue, Suite 400"
                  value={shippingInfo.address}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                  className="w-full bg-stone-100 border-none p-2.5 font-bold text-stone-900 outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-bold text-stone-700 uppercase tracking-widest text-[10px] block mb-1">City *</label>
                  <input
                    type="text"
                    required
                    placeholder="New York"
                    value={shippingInfo.city}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                    className="w-full bg-stone-100 border-none p-2.5 font-bold text-stone-900 outline-none"
                  />
                </div>
                <div>
                  <label className="font-bold text-stone-700 uppercase tracking-widest text-[10px] block mb-1">State / Province</label>
                  <input
                    type="text"
                    placeholder="NY"
                    value={shippingInfo.state}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value })}
                    className="w-full bg-stone-100 border-none p-2.5 font-bold text-stone-900 outline-none"
                  />
                </div>
                <div>
                  <label className="font-bold text-stone-700 uppercase tracking-widest text-[10px] block mb-1">Postal Code *</label>
                  <input
                    type="text"
                    required
                    placeholder="10001"
                    value={shippingInfo.postalCode}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, postalCode: e.target.value })}
                    className="w-full bg-stone-100 border-none p-2.5 font-bold text-stone-900 outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="px-8 py-3 bg-stone-900 text-white font-bold text-xs uppercase tracking-widest hover:bg-stone-800 transition-all"
                >
                  Continue To Shipping Speed
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: SHIPPING METHOD */}
          {step === 2 && (
            <div className="space-y-4 text-xs">
              <h4 className="font-light italic serif text-stone-900 text-lg flex items-center space-x-2">
                <Truck className="w-4 h-4 text-stone-800" />
                <span>Select Shipping Speed</span>
              </h4>

              <div className="space-y-3">
                <label
                  onClick={() => setShippingMethod('standard')}
                  className={`p-4 border flex items-center justify-between cursor-pointer transition-all ${
                    shippingMethod === 'standard'
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-200 bg-white hover:border-stone-400 text-stone-800'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingMethod === 'standard'}
                      onChange={() => setShippingMethod('standard')}
                      className="accent-stone-900"
                    />
                    <div>
                      <span className="font-bold text-sm block">Standard Air Express Delivery</span>
                      <span className={`text-[11px] ${shippingMethod === 'standard' ? 'text-stone-300' : 'text-stone-500'}`}>3 - 5 Business Days • Real-Time Tracking SMS</span>
                    </div>
                  </div>
                  <span className="font-bold text-sm">
                    {subtotal >= 100 ? 'FREE' : formatPrice(10, currency)}
                  </span>
                </label>

                <label
                  onClick={() => setShippingMethod('express')}
                  className={`p-4 border flex items-center justify-between cursor-pointer transition-all ${
                    shippingMethod === 'express'
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-200 bg-white hover:border-stone-400 text-stone-800'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingMethod === 'express'}
                      onChange={() => setShippingMethod('express')}
                      className="accent-stone-900"
                    />
                    <div>
                      <span className="font-bold text-sm block">Priority Overnight Air Courier</span>
                      <span className={`text-[11px] ${shippingMethod === 'express' ? 'text-stone-300' : 'text-stone-500'}`}>1 - 2 Business Days • Guaranteed Delivery</span>
                    </div>
                  </div>
                  <span className="font-bold text-sm">
                    {formatPrice(25, currency)}
                  </span>
                </label>
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-2.5 bg-stone-200 text-stone-800 font-bold text-xs uppercase tracking-widest"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-8 py-3 bg-stone-900 text-white font-bold text-xs uppercase tracking-widest hover:bg-stone-800 transition-all"
                >
                  Continue To Payment
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PAYMENT GATEWAY */}
          {step === 3 && (
            <form onSubmit={handleProcessPayment} className="space-y-4 text-xs">
              <h4 className="font-light italic serif text-stone-900 text-lg flex items-center space-x-2">
                <CreditCard className="w-4 h-4 text-stone-800" />
                <span>Choose Payment Gateway</span>
              </h4>

              {/* Payment Method Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 border font-bold uppercase tracking-widest text-[10px] text-center transition-all ${
                    paymentMethod === 'card' ? 'border-stone-900 bg-stone-900 text-white' : 'bg-stone-100 border-stone-200 text-stone-700'
                  }`}
                >
                  Card Payment
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-3 border font-bold uppercase tracking-widest text-[10px] text-center transition-all ${
                    paymentMethod === 'cod' ? 'border-stone-900 bg-stone-900 text-white' : 'bg-stone-100 border-stone-200 text-stone-700'
                  }`}
                >
                  Cash On Delivery
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-3 border font-bold uppercase tracking-widest text-[10px] text-center transition-all ${
                    paymentMethod === 'upi' ? 'border-stone-900 bg-stone-900 text-white' : 'bg-stone-100 border-stone-200 text-stone-700'
                  }`}
                >
                  UPI / NetBanking
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('applepay')}
                  className={`p-3 border font-bold uppercase tracking-widest text-[10px] text-center transition-all ${
                    paymentMethod === 'applepay' ? 'border-stone-900 bg-stone-900 text-white' : 'bg-stone-100 border-stone-200 text-stone-700'
                  }`}
                >
                  Apple / Google Pay
                </button>
              </div>

              {/* Card Form */}
              {paymentMethod === 'card' && (
                <div className="p-4 bg-stone-50 border border-stone-200 space-y-3">
                  <div>
                    <label className="font-bold uppercase tracking-widest text-[10px] text-stone-600 block mb-1">Cardholder Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ayesha Rahman"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full bg-white border border-stone-300 p-2.5 font-bold text-stone-900 outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-bold uppercase tracking-widest text-[10px] text-stone-600 block mb-1">Card Number *</label>
                    <input
                      type="text"
                      required
                      maxLength={19}
                      placeholder="4532 •••• •••• 8912"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-white border border-stone-300 p-2.5 font-mono font-bold text-stone-900 outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold uppercase tracking-widest text-[10px] text-stone-600 block mb-1">Expiry Date *</label>
                      <input
                        type="text"
                        required
                        placeholder="MM / YY"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-white border border-stone-300 p-2.5 font-mono font-bold text-stone-900 outline-none"
                      />
                    </div>
                    <div>
                      <label className="font-bold uppercase tracking-widest text-[10px] text-stone-600 block mb-1">CVV / CVC *</label>
                      <input
                        type="password"
                        required
                        maxLength={4}
                        placeholder="•••"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full bg-white border border-stone-300 p-2.5 font-mono font-bold text-stone-900 outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'cod' && (
                <div className="p-4 bg-stone-100 border border-stone-300 text-stone-900 font-bold">
                  💵 <strong>Cash on Delivery (COD) Selected.</strong> You will pay {formatPrice(totalAmount, currency)} in cash directly to the courier agent upon parcel delivery.
                </div>
              )}

              {/* Order Summary breakdown */}
              <div className="p-4 bg-stone-50 border border-stone-200 space-y-1.5 text-stone-700">
                <div className="flex justify-between"><span>Items Subtotal</span><span className="font-bold text-stone-900">{formatPrice(subtotal, currency)}</span></div>
                {discountAmount > 0 && <div className="flex justify-between text-stone-900 font-bold"><span>Discount</span><span>-{formatPrice(discountAmount, currency)}</span></div>}
                <div className="flex justify-between"><span>Shipping Fee</span><span>{shippingFee === 0 ? 'FREE' : formatPrice(shippingFee, currency)}</span></div>
                <div className="flex justify-between font-bold text-stone-900 text-base pt-2 border-t border-stone-200">
                  <span>Payable Total</span>
                  <span>{formatPrice(totalAmount, currency)}</span>
                </div>
              </div>

              <div className="pt-2 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-2.5 bg-stone-200 text-stone-800 font-bold text-xs uppercase tracking-widest"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="px-8 py-3.5 bg-stone-900 text-white font-bold text-xs uppercase tracking-widest hover:bg-stone-800 transition-all flex items-center space-x-2"
                >
                  <Lock className="w-4 h-4" />
                  <span>Pay {formatPrice(totalAmount, currency)} & Confirm Order</span>
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: ORDER CONFIRMED */}
          {step === 4 && completedOrder && (
            <div className="text-center space-y-6 py-4 animate-fadeIn">
              <div className="w-16 h-16 bg-stone-900 text-white flex items-center justify-center mx-auto border border-stone-900">
                <CheckCircle2 className="w-10 h-10 text-white" />
              </div>

              <div>
                <span className="px-3 py-1 bg-stone-900 text-white font-bold text-[10px] uppercase tracking-widest">
                  ORDER PLACED
                </span>
                <h3 className="text-2xl font-light italic serif text-stone-900 mt-2">
                  Thank You, {completedOrder.customer.fullName}!
                </h3>
                <p className="text-xs text-stone-500 mt-1 max-w-md mx-auto">
                  Your order <strong>#{completedOrder.id}</strong> has been received and sent to our master tailors and packing department.
                </p>
              </div>

              {/* Tracking Number Box */}
              <div className="p-4 bg-stone-100 border border-stone-200 max-w-sm mx-auto text-xs space-y-1">
                <span className="text-[10px] text-stone-500 font-bold uppercase tracking-widest block">Tracking Code</span>
                <div className="flex items-center justify-center space-x-2">
                  <span className="font-mono font-bold text-stone-900 text-base">{completedOrder.trackingNumber}</span>
                  <button
                    onClick={copyTracking}
                    className="p-1 text-stone-700 hover:text-stone-900"
                    title="Copy Tracking Number"
                  >
                    {copiedTracking ? <Check className="w-4 h-4 text-stone-900" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <span className="text-[10px] text-stone-500 block">Est. Delivery: {completedOrder.estimatedDelivery}</span>
              </div>

              {/* Invoice Summary */}
              <div className="text-left bg-stone-50 p-4 border border-stone-200 text-xs space-y-2">
                <h5 className="font-bold uppercase tracking-widest text-stone-900 border-b border-stone-200 pb-1">Order Summary</h5>
                {completedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-stone-700">
                    <span>{item.quantity}x {item.product.name} ({item.selectedSize} / {item.stitchingOption})</span>
                    <span className="font-bold">{formatPrice((item.product.price + item.stitchingPrice) * item.quantity, currency)}</span>
                  </div>
                ))}
                <div className="border-t border-stone-200 pt-1 flex justify-between font-bold text-stone-900">
                  <span>Total Paid</span>
                  <span>{formatPrice(completedOrder.totalAmount, currency)}</span>
                </div>
              </div>

              <div className="flex justify-center space-x-3 pt-2">
                <button
                  onClick={() => window.print()}
                  className="px-5 py-2.5 bg-stone-200 hover:bg-stone-300 text-stone-800 font-bold text-xs uppercase tracking-widest flex items-center space-x-1.5"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Receipt</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-stone-900 text-white hover:bg-stone-800 font-bold text-xs uppercase tracking-widest"
                >
                  Back To Shop
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
