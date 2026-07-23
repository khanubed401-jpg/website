import React, { useState } from 'react';
import { Star, CheckCircle2, ThumbsUp, MessageSquarePlus, Filter, Sparkles, User, Camera, ShieldCheck } from 'lucide-react';
import { Review } from '../types';

interface CustomerReviewsSectionProps {
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'date' | 'helpfulCount'>) => void;
}

export function CustomerReviewsSection({ reviews, onAddReview }: CustomerReviewsSectionProps) {
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [rating, setRating] = useState(5);
  const [productName, setProductName] = useState('Gilded Emerald Silk Ensemble');
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [fitFeedback, setFitFeedback] = useState<'True to Size' | 'Runs Small' | 'Runs Large'>('True to Size');
  const [submitted, setSubmitted] = useState(false);

  const filteredReviews = reviews.filter((r) => {
    if (filterRating === 'all') return true;
    return r.rating === filterRating;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !comment) return;

    onAddReview({
      productId: 'kb-101',
      productName,
      customerName: name,
      customerLocation: location || 'Verified Buyer',
      rating,
      title: title || 'Exceptional Fabric & Tailoring',
      comment,
      verifiedPurchase: true,
      fitFeedback
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsWriteModalOpen(false);
      setName('');
      setTitle('');
      setComment('');
    }, 2000);
  };

  return (
    <section id="reviews-section" className="py-14 bg-stone-50 border-t border-stone-200 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="px-3 py-1 bg-stone-900 text-white text-[10px] font-bold uppercase tracking-widest border border-stone-800 inline-flex items-center space-x-1 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-stone-400" />
            <span>REAL BUYER TESTIMONIALS</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-light italic serif text-stone-900">
            Customer Reviews & Ratings
          </h2>
          <p className="text-xs text-stone-500 mt-2">
            See what thousands of fashion enthusiasts worldwide say about our fabric quality, custom stitching, and express global delivery.
          </p>
        </div>

        {/* Store Rating Overview Scorecard */}
        <div className="bg-white p-6 sm:p-8 border border-stone-200 mb-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          
          {/* Main Score */}
          <div className="text-center md:border-r border-stone-200 md:pr-6">
            <div className="text-5xl font-black text-stone-900">4.9</div>
            <div className="flex items-center justify-center space-x-1 my-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-stone-500">Based on 1,240+ Verified Reviews</p>
            <div className="mt-2 inline-flex items-center space-x-1 text-[10px] text-stone-900 uppercase font-bold tracking-widest bg-stone-100 px-2.5 py-1 border border-stone-200">
              <ShieldCheck className="w-3.5 h-3.5 text-stone-700" />
              <span>100% Verified Purchases</span>
            </div>
          </div>

          {/* Star Progress Bars */}
          <div className="space-y-2 text-xs font-medium text-stone-600 md:px-4">
            <div className="flex items-center space-x-2">
              <span className="w-12 text-right">5 Star</span>
              <div className="flex-1 bg-stone-100 h-2 rounded-full overflow-hidden">
                <div className="bg-stone-900 h-full w-[92%]"></div>
              </div>
              <span className="w-8 text-stone-400">92%</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-12 text-right">4 Star</span>
              <div className="flex-1 bg-stone-100 h-2 rounded-full overflow-hidden">
                <div className="bg-stone-900 h-full w-[6%]"></div>
              </div>
              <span className="w-8 text-stone-400">6%</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-12 text-right">3 Star</span>
              <div className="flex-1 bg-stone-100 h-2 rounded-full overflow-hidden">
                <div className="bg-stone-900 h-full w-[2%]"></div>
              </div>
              <span className="w-8 text-stone-400">2%</span>
            </div>
          </div>

          {/* Write a Review Button */}
          <div className="text-center md:pl-6 md:border-l border-stone-200 flex flex-col items-center justify-center space-y-3">
            <p className="text-xs text-stone-500 font-medium">Bought an outfit recently? Share your experience!</p>
            <button
              onClick={() => setIsWriteModalOpen(true)}
              className="bg-stone-900 text-white hover:bg-stone-800 px-6 py-3 text-xs font-bold uppercase tracking-widest transition-all flex items-center space-x-2"
            >
              <MessageSquarePlus className="w-4 h-4 text-stone-300" />
              <span>Write A Review</span>
            </button>
          </div>
        </div>

        {/* Rating Filter Tabs */}
        <div className="flex items-center justify-between mb-6 border-b border-stone-200 pb-3">
          <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setFilterRating('all')}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                filterRating === 'all' ? 'bg-stone-900 text-white' : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              All ({reviews.length})
            </button>
            <button
              onClick={() => setFilterRating(5)}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all flex items-center space-x-1 ${
                filterRating === 5 ? 'bg-stone-900 text-white' : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              <span>5 Stars</span>
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            </button>
            <button
              onClick={() => setFilterRating(4)}
              className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all flex items-center space-x-1 ${
                filterRating === 4 ? 'bg-stone-900 text-white' : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              <span>4 Stars</span>
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            </button>
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-6 border border-stone-200 flex flex-col justify-between hover:border-stone-400 transition-all"
            >
              <div>
                {/* Header: Customer Name & Verified Badge */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-stone-900 text-white font-bold text-xs flex items-center justify-center">
                      {rev.customerName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-stone-900">{rev.customerName}</h4>
                      <span className="text-[10px] text-stone-400 block">{rev.customerLocation}</span>
                    </div>
                  </div>

                  <span className="bg-stone-100 text-stone-800 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border border-stone-200 flex items-center space-x-1">
                    <CheckCircle2 className="w-3 h-3 text-stone-700" />
                    <span>Verified</span>
                  </span>
                </div>

                {/* Stars & Product Tag */}
                <div className="flex items-center justify-between my-2">
                  <div className="flex items-center space-x-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i < rev.rating ? 'text-amber-400 fill-amber-400' : 'text-stone-200'}`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-stone-600 font-bold uppercase tracking-wider bg-stone-100 px-2 py-0.5">
                    Fit: {rev.fitFeedback}
                  </span>
                </div>

                {/* Review Title & Body */}
                <h5 className="text-xs font-bold uppercase tracking-wider text-stone-900 mb-1">
                  "{rev.title}"
                </h5>
                <p className="text-xs text-stone-600 italic leading-relaxed">
                  "{rev.comment}"
                </p>

                {/* Customer Photos */}
                {rev.photos && rev.photos.length > 0 && (
                  <div className="mt-3 flex items-center space-x-2">
                    {rev.photos.map((p, idx) => (
                      <img
                        key={idx}
                        src={p}
                        alt="Customer upload"
                        className="w-12 h-14 object-cover border border-stone-200"
                        referrerPolicy="no-referrer"
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom Footer */}
              <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-400">
                <span className="truncate max-w-[140px]">Item: {rev.productName || 'Suit'}</span>
                <span className="flex items-center space-x-1 text-stone-500 hover:text-stone-900 cursor-pointer font-bold uppercase tracking-wider text-[10px]">
                  <ThumbsUp className="w-3 h-3" />
                  <span>Helpful ({rev.helpfulCount})</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Write Review Modal */}
      {isWriteModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white max-w-lg w-full p-6 relative border border-stone-200">
            <h3 className="text-lg font-light italic serif text-stone-900 mb-4">Write a Customer Review</h3>

            {submitted ? (
              <div className="p-6 text-center text-stone-900 space-y-2">
                <CheckCircle2 className="w-12 h-12 text-stone-900 mx-auto" />
                <h4 className="font-bold text-base">Review Added Successfully!</h4>
                <p className="text-xs text-stone-600">Thank you for sharing your feedback with the Kapda Bazaar community.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
                <div>
                  <label className="font-bold uppercase tracking-widest text-[10px] text-stone-800 block mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Saira Shah"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-stone-100 border-none p-2.5 outline-none text-stone-900 text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold uppercase tracking-widest text-[10px] text-stone-800 block mb-1">City, Country</label>
                    <input
                      type="text"
                      placeholder="e.g. Dubai, UAE"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full bg-stone-100 border-none p-2.5 outline-none text-stone-900 text-xs"
                    />
                  </div>

                  <div>
                    <label className="font-bold uppercase tracking-widest text-[10px] text-stone-800 block mb-1">Fit Accuracy</label>
                    <select
                      value={fitFeedback}
                      onChange={(e) => setFitFeedback(e.target.value as any)}
                      className="w-full bg-stone-100 border-none p-2.5 font-bold outline-none text-stone-900 text-xs"
                    >
                      <option value="True to Size">True to Size</option>
                      <option value="Runs Small">Runs Small</option>
                      <option value="Runs Large">Runs Large</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-bold uppercase tracking-widest text-[10px] text-stone-800 block mb-1">Rating</label>
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setRating(s)}
                        className="p-1"
                      >
                        <Star className={`w-5 h-5 ${s <= rating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-bold uppercase tracking-widest text-[10px] text-stone-800 block mb-1">Review Headline</label>
                  <input
                    type="text"
                    placeholder="e.g. Flawless stitching and luxurious fabric!"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-stone-100 border-none p-2.5 outline-none text-stone-900 text-xs"
                  />
                </div>

                <div>
                  <label className="font-bold uppercase tracking-widest text-[10px] text-stone-800 block mb-1">Your Experience *</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Tell other shoppers about fabric texture, color accuracy, stitching quality, and delivery speed..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full bg-stone-100 border-none p-2.5 outline-none text-stone-900 text-xs"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsWriteModalOpen(false)}
                    className="flex-1 py-3 bg-stone-100 text-stone-800 font-bold text-xs uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-stone-900 text-white font-bold text-xs uppercase tracking-widest"
                  >
                    Post Review
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
