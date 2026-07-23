import React, { useState, useEffect } from 'react';
import { Truck, Sparkles, Tag, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';

const ANNOUNCEMENTS = [
  { icon: Truck, text: '⚡ FREE Express Shipping Across Worldwide Orders Over $100' },
  { icon: Tag, text: '🎉 Use Code KAPDA10 for 10% OFF Your First Order' },
  { icon: Sparkles, text: '✨ New Festive Silk & Lawn Collection Just Landed!' },
  { icon: ShieldCheck, text: '🔒 100% Guaranteed Authentic Fabric & Custom Tailoring Available' }
];

export function AnnouncementBar() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const CurrentIcon = ANNOUNCEMENTS[currentIndex].icon;

  return (
    <div className="bg-stone-900 text-stone-200 text-xs py-2 px-4 select-none border-b border-stone-800 font-sans tracking-wide">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <button
          onClick={() => setCurrentIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)}
          className="p-1 hover:text-white transition-colors opacity-70 hover:opacity-100"
          aria-label="Previous announcement"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center justify-center space-x-2 font-medium tracking-wider uppercase text-[11px] transition-all duration-300">
          <CurrentIcon className="w-3.5 h-3.5 text-stone-400 animate-pulse" />
          <span className="truncate">{ANNOUNCEMENTS[currentIndex].text}</span>
        </div>

        <button
          onClick={() => setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length)}
          className="p-1 hover:text-white transition-colors opacity-70 hover:opacity-100"
          aria-label="Next announcement"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
