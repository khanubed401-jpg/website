import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CategoryType } from '../types';

import heroImg from '../assets/images/kapda_hero_banner_1784843512740.jpg';
import lawnImg from '../assets/images/kapda_lawn_collection_1784843549742.jpg';
import pretImg from '../assets/images/kapda_stitched_pret_1784843563049.jpg';

interface CategoryGridProps {
  onSelectCategory: (category: CategoryType) => void;
}

const CATEGORY_CARDS: { title: string; category: CategoryType; image: string; count: string; tag: string }[] = [
  {
    title: 'Lawn & Cotton Suits',
    category: 'Lawn & Cotton',
    image: lawnImg,
    count: '32 Items',
    tag: 'Summer Special'
  },
  {
    title: 'Stitched Ready-To-Wear',
    category: 'Stitched Prêt',
    image: pretImg,
    count: '24 Items',
    tag: 'Quick Delivery'
  },
  {
    title: 'Sarees & Bridal Lehengas',
    category: 'Sarees & Lehengas',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800',
    count: '18 Items',
    tag: 'Royal Heritage'
  },
  {
    title: 'Festive Velvet & Silk',
    category: 'Festive Velvet & Silk',
    image: heroImg,
    count: '28 Items',
    tag: 'Luxury Edition'
  },
  {
    title: "Men's Kurta & Waistcoats",
    category: "Men's Collection",
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800',
    count: '15 Items',
    tag: 'Festive Menswear'
  },
  {
    title: 'Western & Fusion Wear',
    category: 'Western Wear',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800',
    count: '14 Items',
    tag: 'Modern Chic'
  }
];

export function CategoryGrid({ onSelectCategory }: CategoryGridProps) {
  return (
    <section className="py-12 bg-stone-50 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 pb-4 border-b border-stone-200 gap-4">
          <div>
            <span className="text-stone-400 text-xs font-bold uppercase tracking-widest flex items-center space-x-1.5 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-stone-500" />
              <span>CURATED COLLECTIONS</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-light italic serif text-stone-900">
              Shop By Category
            </h2>
          </div>
          <p className="text-xs text-stone-500 max-w-md">
            Explore our handcrafted luxury lawn, silk ensembles, stitched kurtis, and designer ethnic wear tailored for every occasion.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {CATEGORY_CARDS.map((cat) => (
            <div
              key={cat.title}
              onClick={() => onSelectCategory(cat.category)}
              className="group relative h-64 sm:h-80 overflow-hidden cursor-pointer bg-stone-200 border border-stone-200"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out brightness-95"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

              {/* Tag Badge */}
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 bg-white text-stone-900 text-[10px] font-bold uppercase tracking-widest border border-stone-200">
                  {cat.tag}
                </span>
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-bold tracking-widest uppercase text-stone-300 block mb-0.5">
                  {cat.count}
                </span>
                <h3 className="text-lg sm:text-xl font-medium text-white group-hover:underline transition-all">
                  {cat.title}
                </h3>

                <div className="mt-2 flex items-center space-x-1 text-xs font-bold uppercase tracking-widest text-stone-300 group-hover:text-white transition-colors">
                  <span>Explore Catalog</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
