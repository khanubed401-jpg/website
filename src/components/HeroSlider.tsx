import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { CategoryType } from '../types';

import heroImg from '../assets/images/kapda_hero_banner_1784843512740.jpg';
import lawnImg from '../assets/images/kapda_lawn_collection_1784843549742.jpg';
import pretImg from '../assets/images/kapda_stitched_pret_1784843563049.jpg';

interface HeroSliderProps {
  onShopCategory: (category: CategoryType) => void;
}

const SLIDES = [
  {
    id: 1,
    title: 'Gilded Royal Silk Festive Edition',
    subtitle: 'Exquisite Silk, Organza & Hand-Cut Embellishments',
    tagline: 'FESTIVE COLLECTION 2026',
    category: 'Festive Velvet & Silk' as CategoryType,
    badge: 'UP TO 30% OFF',
    image: heroImg,
    ctaText: 'Explore Silk Suits'
  },
  {
    id: 2,
    title: 'Blooming Summer Lawn Edition',
    subtitle: 'Breathable Swiss Cotton Lawn with Crinkle Chiffon Dupattas',
    tagline: 'SUMMER EDITION',
    category: 'Lawn & Cotton' as CategoryType,
    badge: 'NEW ARRIVALS',
    image: lawnImg,
    ctaText: 'Shop Lawn Collection'
  },
  {
    id: 3,
    title: 'Designer Stitched Ready-To-Wear',
    subtitle: 'Flawlessly Tailored Kurtis, Co-ords & Formal Prêt Wear',
    tagline: 'READY TO WEAR',
    category: 'Stitched Prêt' as CategoryType,
    badge: 'EXPRESS TAILORING',
    image: pretImg,
    ctaText: 'Browse Ready-To-Wear'
  }
];

export function HeroSlider({ onShopCategory }: HeroSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[currentSlide];

  return (
    <div className="relative bg-stone-900 overflow-hidden text-white font-sans">
      {/* Background Banner Image with Gradient Overlay */}
      <div className="relative h-[460px] sm:h-[520px] md:h-[560px] w-full overflow-hidden">
        <img
          src={slide.image}
          alt={slide.title}
          className="w-full h-full object-cover object-center transform scale-105 transition-all duration-1000 ease-out brightness-90 opacity-80"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-900/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-transparent"></div>

        {/* Content Container */}
        <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="max-w-xl space-y-4 text-left animate-fadeIn">
            
            {/* Tagline & Badge */}
            <div className="flex items-center space-x-3">
              <span className="px-2.5 py-1 bg-white text-stone-900 text-[10px] font-bold uppercase tracking-widest shadow-sm">
                {slide.badge}
              </span>
              <span className="text-stone-300 text-xs font-bold tracking-widest uppercase flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5 text-stone-400" />
                <span>{slide.tagline}</span>
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light italic serif text-stone-100 leading-tight">
              {slide.title}
            </h1>

            {/* Subtitle */}
            <p className="text-xs sm:text-sm text-stone-300 font-sans max-w-lg leading-relaxed">
              {slide.subtitle}
            </p>

            {/* Call to action buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onShopCategory(slide.category)}
                className="bg-white text-stone-900 hover:bg-stone-100 px-6 py-3 font-bold text-xs uppercase tracking-widest transition-all shadow-md flex items-center space-x-2 group cursor-pointer"
              >
                <span>{slide.ctaText}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onShopCategory('All')}
                className="bg-transparent hover:bg-white/10 text-white border border-white/40 px-5 py-3 font-bold text-xs uppercase tracking-widest transition-all cursor-pointer"
              >
                Explore All
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="absolute bottom-6 right-6 flex items-center space-x-2 z-10">
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
            className="p-2.5 rounded-full bg-stone-900/80 hover:bg-stone-800 text-stone-200 border border-stone-700/50 transition-all cursor-pointer"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <div className="flex items-center space-x-1.5 px-2">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 transition-all cursor-pointer ${
                  currentSlide === idx ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % SLIDES.length)}
            className="p-2.5 rounded-full bg-stone-900/80 hover:bg-stone-800 text-stone-200 border border-stone-700/50 transition-all cursor-pointer"
            aria-label="Next slide"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Feature Strip from Sleek Interface Design */}
      <footer className="h-12 bg-stone-900 text-white flex items-center justify-center gap-6 sm:gap-12 text-[10px] uppercase font-bold tracking-[0.2em] shrink-0 border-t border-stone-800 overflow-x-auto no-scrollbar px-4">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <Truck className="w-3.5 h-3.5 text-stone-400" />
          <span>Free Worldwide Shipping</span>
        </div>
        <div className="flex items-center gap-2 whitespace-nowrap">
          <ShieldCheck className="w-3.5 h-3.5 text-stone-400" />
          <span>Secure Payments</span>
        </div>
        <div className="flex items-center gap-2 whitespace-nowrap">
          <RefreshCw className="w-3.5 h-3.5 text-stone-400" />
          <span>14-Day Returns</span>
        </div>
        <div className="flex items-center gap-2 whitespace-nowrap">
          <Sparkles className="w-3.5 h-3.5 text-stone-400" />
          <span>Custom Tailoring</span>
        </div>
      </footer>
    </div>
  );
}
