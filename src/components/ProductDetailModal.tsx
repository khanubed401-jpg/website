import React, { useState } from 'react';
import { 
  X, Star, Heart, ShoppingBag, ShieldCheck, Truck, RefreshCw, 
  Ruler, CheckCircle2, ChevronRight, Share2, Sparkles, AlertCircle
} from 'lucide-react';
import { Product, CurrencyCode, StitchingOption, ProductColor, CustomMeasurement, Review } from '../types';
import { formatPrice } from '../data/currencies';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  currency: CurrencyCode;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (
    product: Product, 
    selectedSize: string, 
    selectedColor: ProductColor, 
    stitchingOption: StitchingOption,
    stitchingPrice: number,
    quantity: number,
    customMeasurements?: CustomMeasurement
  ) => void;
  onOpenSizeGuide: () => void;
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'date' | 'helpfulCount'>) => void;
}

export function ProductDetailModal({
  product,
  isOpen,
  onClose,
  currency,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onOpenSizeGuide,
  reviews,
  onAddReview
}: ProductDetailModalProps) {
  if (!isOpen || !product) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'Standard');
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0] || { name: 'Default', hex: '#000000' });
  const [stitchingOption, setStitchingOption] = useState<StitchingOption>('Unstitched');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'care' | 'shipping' | 'reviews'>('details');

  // Custom tailoring measurements state
  const [measurements, setMeasurements] = useState<CustomMeasurement>({
    bust: '',
    waist: '',
    hips: '',
    length: '',
    shoulder: ''
  });

  // New review form state
  const [newRating, setNewRating] = useState(5);
  const [reviewName, setReviewName] = useState('');
  const [reviewLocation, setReviewLocation] = useState('');
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [fitFeedback, setFitFeedback] = useState<'True to Size' | 'Runs Small' | 'Runs Large'>('True to Size');
  const [reviewSubmittedSuccess, setReviewSubmittedSuccess] = useState(false);

  // Calculate stitching fee
  const stitchingFee = stitchingOption === 'Standard Stitched' ? 20 : stitchingOption === 'Custom Tailoring' ? 35 : 0;
  const totalPrice = (product.price + stitchingFee) * quantity;

  const productReviews = reviews.filter(r => r.productId === product.id);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewComment) return;

    onAddReview({
      productId: product.id,
      productName: product.name,
      customerName: reviewName,
      customerLocation: reviewLocation || 'Verified Buyer',
      rating: newRating,
      title: reviewTitle || 'Beautiful Quality Suit',
      comment: reviewComment,
      verifiedPurchase: true,
      fitFeedback
    });

    setReviewSubmittedSuccess(true);
    setReviewName('');
    setReviewTitle('');
    setReviewComment('');
    setTimeout(() => setReviewSubmittedSuccess(false), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-xs animate-fadeIn font-sans">
      <div className="bg-white max-w-4xl w-full max-h-[92vh] overflow-y-auto relative border border-stone-200 flex flex-col">
        
        {/* Sticky Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-white/90 text-stone-500 hover:text-stone-900 border border-stone-200 transition-all"
          aria-label="Close product view"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Body */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 sm:p-8">
          
          {/* Left Column: Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-[3/4] bg-stone-200 overflow-hidden relative border border-stone-200">
              <img
                src={product.images[activeImageIndex] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />

              {/* Wishlist Floating Button */}
              <button
                onClick={() => onToggleWishlist(product)}
                className={`absolute top-3 right-3 p-3 rounded-full backdrop-blur-xs transition-all ${
                  isWishlisted ? 'bg-stone-900 text-white' : 'bg-white/80 text-stone-700 hover:text-stone-900 hover:bg-white'
                }`}
                aria-label="Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-white' : ''}`} />
              </button>
            </div>

            {/* Thumbnail selector */}
            {product.images.length > 1 && (
              <div className="flex items-center space-x-3 overflow-x-auto no-scrollbar py-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-16 h-20 overflow-hidden border transition-all shrink-0 ${
                      activeImageIndex === idx ? 'border-stone-900 ring-1 ring-stone-900' : 'border-stone-200 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Details & Stitching Configuration */}
          <div className="space-y-5 flex flex-col justify-between">
            <div>
              {/* Category & Piece Count */}
              <div className="flex items-center justify-between text-xs text-stone-400 font-bold uppercase tracking-widest mb-1">
                <span>{product.category}</span>
                <span className="bg-stone-100 px-2 py-0.5 text-stone-800">{product.pieceCount}</span>
              </div>

              {/* Title */}
              <h2 className="text-2xl font-light italic serif text-stone-900">
                {product.name}
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                {product.subtitle} • SKU: {product.sku}
              </p>

              {/* Rating Summary */}
              <div className="flex items-center space-x-2 mt-2">
                <div className="flex items-center space-x-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-stone-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-stone-800">{product.rating}</span>
                <span className="text-xs text-stone-400">({productReviews.length + product.reviewCount} Reviews)</span>
              </div>

              {/* Pricing Display */}
              <div className="mt-4 p-4 bg-stone-50 border border-stone-200 flex items-baseline space-x-3">
                <span className="text-2xl font-bold text-stone-900">
                  {formatPrice(totalPrice, currency)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-stone-400 line-through">
                    {formatPrice((product.originalPrice + stitchingFee) * quantity, currency)}
                  </span>
                )}
                {product.discountPercent && (
                  <span className="text-[10px] bg-stone-900 text-white font-bold uppercase tracking-widest px-2 py-0.5">
                    SAVE {product.discountPercent}%
                  </span>
                )}
              </div>

              {/* Stitching Option Selector */}
              {product.stitchingAvailable && (
                <div className="mt-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-900 uppercase tracking-widest">
                      Stitching Service Option
                    </span>
                    <span className="text-[10px] text-stone-500 font-bold uppercase tracking-widest">100% Tailored Guarantee</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setStitchingOption('Unstitched')}
                      className={`p-2.5 border text-left transition-all ${
                        stitchingOption === 'Unstitched'
                          ? 'border-stone-900 bg-stone-900 text-white'
                          : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                      }`}
                    >
                      <span className="text-xs font-bold uppercase tracking-widest block">Unstitched</span>
                      <span className="text-[10px] opacity-80 block">Base Price</span>
                    </button>

                    <button
                      onClick={() => setStitchingOption('Standard Stitched')}
                      className={`p-2.5 border text-left transition-all ${
                        stitchingOption === 'Standard Stitched'
                          ? 'border-stone-900 bg-stone-900 text-white'
                          : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                      }`}
                    >
                      <span className="text-xs font-bold uppercase tracking-widest block">Stitched</span>
                      <span className="text-[10px] opacity-80 block">+$20.00</span>
                    </button>

                    <button
                      onClick={() => setStitchingOption('Custom Tailoring')}
                      className={`p-2.5 border text-left transition-all ${
                        stitchingOption === 'Custom Tailoring'
                          ? 'border-stone-900 bg-stone-900 text-white'
                          : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                      }`}
                    >
                      <span className="text-xs font-bold uppercase tracking-widest block">Custom Fits</span>
                      <span className="text-[10px] opacity-80 block">+$35.00</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Custom Measurement Accordion */}
              {stitchingOption === 'Custom Tailoring' && (
                <div className="mt-4 p-4 bg-stone-50 border border-stone-200 text-xs space-y-3 animate-fadeIn">
                  <div className="flex items-center space-x-2 text-stone-900 font-bold uppercase tracking-widest text-[10px]">
                    <Ruler className="w-3.5 h-3.5 text-stone-700" />
                    <span>Enter Custom Measurements (Inches)</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block">Bust / Chest</label>
                      <input
                        type="text"
                        placeholder='e.g. 36"'
                        value={measurements.bust}
                        onChange={(e) => setMeasurements({ ...measurements, bust: e.target.value })}
                        className="w-full bg-white border border-stone-300 p-1.5 text-xs font-bold text-stone-900 outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block">Waist</label>
                      <input
                        type="text"
                        placeholder='e.g. 30"'
                        value={measurements.waist}
                        onChange={(e) => setMeasurements({ ...measurements, waist: e.target.value })}
                        className="w-full bg-white border border-stone-300 p-1.5 text-xs font-bold text-stone-900 outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block">Hips</label>
                      <input
                        type="text"
                        placeholder='e.g. 40"'
                        value={measurements.hips}
                        onChange={(e) => setMeasurements({ ...measurements, hips: e.target.value })}
                        className="w-full bg-white border border-stone-300 p-1.5 text-xs font-bold text-stone-900 outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block">Shirt Length</label>
                      <input
                        type="text"
                        placeholder='e.g. 42"'
                        value={measurements.length}
                        onChange={(e) => setMeasurements({ ...measurements, length: e.target.value })}
                        className="w-full bg-white border border-stone-300 p-1.5 text-xs font-bold text-stone-900 outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block">Shoulder Width</label>
                      <input
                        type="text"
                        placeholder='e.g. 14.5"'
                        value={measurements.shoulder}
                        onChange={(e) => setMeasurements({ ...measurements, shoulder: e.target.value })}
                        className="w-full bg-white border border-stone-300 p-1.5 text-xs font-bold text-stone-900 outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Standard Size Selector */}
              {stitchingOption !== 'Unstitched' && (
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-stone-900 uppercase tracking-widest">Select Size</span>
                    <button
                      onClick={onOpenSizeGuide}
                      className="text-xs text-stone-700 hover:underline flex items-center space-x-1 font-bold uppercase tracking-widest text-[10px]"
                    >
                      <Ruler className="w-3.5 h-3.5" />
                      <span>Size Guide</span>
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`px-3.5 py-1.5 text-xs font-bold border transition-all ${
                          selectedSize === s
                            ? 'border-stone-900 bg-stone-900 text-white'
                            : 'border-stone-200 text-stone-700 hover:border-stone-400'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="mt-5 flex items-center space-x-4">
                <span className="text-xs font-bold text-stone-900 uppercase tracking-widest">Quantity:</span>
                <div className="flex items-center border border-stone-300 bg-stone-100">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1.5 text-xs font-bold hover:bg-stone-200 transition-colors"
                  >
                    -
                  </button>
                  <span className="px-4 text-xs font-bold text-stone-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1.5 text-xs font-bold hover:bg-stone-200 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart CTA */}
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => {
                    onAddToCart(
                      product, 
                      selectedSize, 
                      selectedColor, 
                      stitchingOption, 
                      stitchingFee, 
                      quantity, 
                      stitchingOption === 'Custom Tailoring' ? measurements : undefined
                    );
                    onClose();
                  }}
                  className="flex-1 bg-stone-900 text-white hover:bg-stone-800 py-3.5 font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center space-x-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add To Bag • {formatPrice(totalPrice, currency)}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Product Documentation & Reviews Section */}
        <div className="border-t border-stone-200 bg-stone-50 p-6 sm:p-8">
          <div className="flex items-center space-x-6 border-b border-stone-200 pb-3 text-xs font-bold uppercase tracking-widest overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab('details')}
              className={`pb-2 transition-colors whitespace-nowrap ${
                activeTab === 'details' ? 'border-b-2 border-stone-900 text-stone-900 font-bold' : 'text-stone-400 hover:text-stone-900'
              }`}
            >
              Description & Details
            </button>
            <button
              onClick={() => setActiveTab('care')}
              className={`pb-2 transition-colors whitespace-nowrap ${
                activeTab === 'care' ? 'border-b-2 border-stone-900 text-stone-900 font-bold' : 'text-stone-400 hover:text-stone-900'
              }`}
            >
              Fabric & Care
            </button>
            <button
              onClick={() => setActiveTab('shipping')}
              className={`pb-2 transition-colors whitespace-nowrap ${
                activeTab === 'shipping' ? 'border-b-2 border-stone-900 text-stone-900 font-bold' : 'text-stone-400 hover:text-stone-900'
              }`}
            >
              Shipping & Returns
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-2 transition-colors whitespace-nowrap flex items-center space-x-1 ${
                activeTab === 'reviews' ? 'border-b-2 border-stone-900 text-stone-900 font-bold' : 'text-stone-400 hover:text-stone-900'
              }`}
            >
              <span>Customer Reviews</span>
              <span className="bg-stone-900 text-white text-[10px] px-1.5 py-0.2 font-bold">
                {productReviews.length}
              </span>
            </button>
          </div>

          <div className="pt-4 text-xs text-stone-700 leading-relaxed font-sans">
            {activeTab === 'details' && (
              <div className="space-y-3">
                <p>{product.description}</p>
                <ul className="list-disc pl-5 space-y-1 text-stone-600">
                  {product.details.map((detail, idx) => (
                    <li key={idx}>{detail}</li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'care' && (
              <ul className="list-disc pl-5 space-y-1.5 text-stone-600">
                {product.careInstructions.map((care, idx) => (
                  <li key={idx}>{care}</li>
                ))}
              </ul>
            )}

            {activeTab === 'shipping' && (
              <div className="space-y-2">
                <p><strong>Standard Express Delivery:</strong> 3-5 business days across USA, UK, India, UAE, and Pakistan.</p>
                <p><strong>Custom Stitching Time:</strong> Add 3-4 extra business days for custom tailored suits.</p>
                <p><strong>Returns:</strong> 14-day hassle-free exchange or return guarantee on unstitched fabric items.</p>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                
                {/* Write Review Form */}
                <form onSubmit={handleReviewSubmit} className="p-4 bg-white border border-stone-200 space-y-3">
                  <h4 className="font-bold text-stone-900 text-xs uppercase tracking-widest">Write a Customer Review</h4>
                  
                  {reviewSubmittedSuccess && (
                    <div className="p-3 bg-stone-100 text-stone-900 border border-stone-300 font-bold text-xs flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-stone-900" />
                      <span>Thank you! Your review has been added to the store catalog.</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-stone-600 block mb-1">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Fatima Zahra"
                        value={reviewName}
                        onChange={(e) => setReviewName(e.target.value)}
                        className="w-full bg-stone-100 border-none p-2 text-xs text-stone-900 outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-stone-600 block mb-1">Location</label>
                      <input
                        type="text"
                        placeholder="e.g. London, UK"
                        value={reviewLocation}
                        onChange={(e) => setReviewLocation(e.target.value)}
                        className="w-full bg-stone-100 border-none p-2 text-xs text-stone-900 outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-stone-600 block mb-1">Star Rating</label>
                      <div className="flex items-center space-x-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            type="button"
                            key={star}
                            onClick={() => setNewRating(star)}
                            className="p-0.5"
                          >
                            <Star className={`w-4 h-4 ${star <= newRating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'}`} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-widest text-stone-600 block mb-1">Fit Feedback</label>
                      <select
                        value={fitFeedback}
                        onChange={(e) => setFitFeedback(e.target.value as any)}
                        className="bg-stone-100 border-none p-1.5 text-xs font-bold text-stone-900 outline-none cursor-pointer"
                      >
                        <option value="True to Size">True to Size</option>
                        <option value="Runs Small">Runs Small</option>
                        <option value="Runs Large">Runs Large</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-stone-600 block mb-1">Review Comment *</label>
                    <textarea
                      required
                      rows={2}
                      placeholder="Share your experience regarding fabric texture, stitching, color accuracy, and shipping speed..."
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      className="w-full bg-stone-100 border-none p-2 text-xs text-stone-900 outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-stone-900 text-white font-bold text-xs uppercase tracking-widest hover:bg-stone-800"
                  >
                    Submit Review
                  </button>
                </form>

                {/* Existing Reviews List */}
                <div className="space-y-3">
                  {productReviews.length === 0 ? (
                    <p className="text-stone-500 text-xs italic">No reviews submitted yet. Be the first to review this outfit!</p>
                  ) : (
                    productReviews.map((rev) => (
                      <div key={rev.id} className="p-4 bg-white border border-stone-200 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-stone-900 text-xs">{rev.customerName} ({rev.customerLocation})</span>
                          <span className="text-[10px] text-stone-400">{rev.date}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${i < rev.rating ? 'text-amber-400 fill-amber-400' : 'text-stone-300'}`}
                            />
                          ))}
                          <span className="text-[10px] font-bold uppercase tracking-widest text-stone-500 ml-2">Verified Purchase • Fit: {rev.fitFeedback}</span>
                        </div>
                        <p className="text-stone-700 text-xs pt-1 italic font-sans">"{rev.comment}"</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
