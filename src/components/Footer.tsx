import React, { useState } from 'react';
import { 
  Sparkles, Mail, ShieldCheck, Truck, Phone, MapPin, 
  CheckCircle2, ArrowRight, Instagram, Facebook, Youtube, Heart
} from 'lucide-react';

export function Footer() {
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setEmailInput('');
    }
  };

  return (
    <footer className="bg-stone-900 text-stone-200 pt-16 pb-8 border-t border-stone-800 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Newsletter Banner Box */}
        <div className="bg-stone-800 p-8 border border-stone-700 mb-12 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <span className="px-3 py-1 bg-white text-stone-900 text-[10px] font-bold uppercase tracking-widest">
              EXCLUSIVE KAPDA CLUB
            </span>
            <h3 className="text-2xl sm:text-3xl font-light italic serif text-white">
              Get 15% OFF Your First Suit Order
            </h3>
            <p className="text-xs text-stone-400 max-w-md font-sans">
              Subscribe to get secret lawn drops, festive collection early access, and custom tailoring discount codes.
            </p>
          </div>

          <div className="w-full lg:w-auto min-w-[320px]">
            {subscribed ? (
              <div className="p-4 bg-stone-700 text-white text-xs font-bold flex items-center space-x-2 border border-stone-600">
                <CheckCircle2 className="w-5 h-5 text-stone-300 shrink-0" />
                <span>Success! Promo code <strong>WELCOME15</strong> saved. Check your inbox!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="bg-stone-900 border border-stone-700 px-4 py-3 text-xs text-white placeholder-stone-500 outline-none focus:border-stone-400 flex-1"
                />
                <button
                  type="submit"
                  className="bg-white text-stone-900 hover:bg-stone-200 font-bold px-6 py-3 text-xs uppercase tracking-widest transition-all shrink-0 flex items-center justify-center space-x-1"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-stone-800 text-xs">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white text-stone-900 font-serif font-bold text-lg flex items-center justify-center">
                K
              </div>
              <span className="font-serif font-bold text-lg text-white uppercase tracking-wider">
                KAPDA BAZAAR
              </span>
            </div>
            <p className="text-stone-400 text-[11px] leading-relaxed">
              Your premier online boutique for authentic South Asian ethnic wear, lawn cotton suits, ready-to-wear kurtis, and bespoke bridal couture.
            </p>
            <div className="flex items-center space-x-3 text-stone-400">
              <a href="#" className="hover:text-white transition-colors" aria-label="Instagram"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="hover:text-white transition-colors" aria-label="Facebook"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="hover:text-white transition-colors" aria-label="YouTube"><Youtube className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Col 2: Online Collections */}
          <div className="space-y-2">
            <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-3">Online Catalog</h4>
            <ul className="space-y-2 text-stone-400 font-medium">
              <li><a href="#catalog-section" className="hover:text-white transition-colors">Swiss Lawn & Cotton Suits</a></li>
              <li><a href="#catalog-section" className="hover:text-white transition-colors">Stitched Prêt Kurtis</a></li>
              <li><a href="#catalog-section" className="hover:text-white transition-colors">Unstitched 3-Piece Suits</a></li>
              <li><a href="#catalog-section" className="hover:text-white transition-colors">Sarees & Bridal Lehengas</a></li>
              <li><a href="#catalog-section" className="hover:text-white transition-colors">Festive Velvet & Silk</a></li>
              <li><a href="#catalog-section" className="hover:text-white transition-colors">Men’s Kurta Collection</a></li>
            </ul>
          </div>

          {/* Col 3: Customer Care */}
          <div className="space-y-2">
            <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-3">Customer Service</h4>
            <ul className="space-y-2 text-stone-400 font-medium">
              <li><a href="#reviews-section" className="hover:text-white transition-colors">Customer Reviews (4.9 ★)</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Custom Tailoring Measurement Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Track Parcel Status</a></li>
              <li><a href="#" className="hover:text-white transition-colors">14-Day Return & Exchange Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Worldwide Express Shipping Rates</a></li>
            </ul>
          </div>

          {/* Col 4: Contact & Boutique Info */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-3">Boutique Support</h4>
            <p className="text-stone-400 flex items-center space-x-2">
              <Phone className="w-3.5 h-3.5 text-stone-300 shrink-0" />
              <span>WhatsApp: +1 (800) 527-321</span>
            </p>
            <p className="text-stone-400 flex items-center space-x-2">
              <Mail className="w-3.5 h-3.5 text-stone-300 shrink-0" />
              <span>support@kapdabazaar.official</span>
            </p>
            <p className="text-stone-400 flex items-start space-x-2">
              <MapPin className="w-3.5 h-3.5 text-stone-300 shrink-0 mt-0.5" />
              <span>Flagship Boutique: Fashion District, UK & USA Express Hubs</span>
            </p>
          </div>
        </div>

        {/* Bottom Copyright & Security Badges */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-400 gap-4">
          <p>© 2026 Kapda Bazaar Official Store. All Rights Reserved.</p>
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1 text-stone-300">
              <ShieldCheck className="w-3.5 h-3.5 text-white" />
              <span>256-Bit SSL Secure Checkout</span>
            </span>
            <span className="flex items-center space-x-1 text-stone-300">
              <Truck className="w-3.5 h-3.5 text-white" />
              <span>FedEx & DHL Express Delivery</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
