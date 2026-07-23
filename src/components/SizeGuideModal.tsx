import React, { useState } from 'react';
import { X, Ruler, CheckCircle2 } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SizeGuideModal({ isOpen, onClose }: SizeGuideModalProps) {
  const [unit, setUnit] = useState<'inches' | 'cm'>('inches');

  if (!isOpen) return null;

  const sizeChart = [
    { size: 'XS', bust: unit === 'inches' ? '32 - 34' : '81 - 86', waist: unit === 'inches' ? '26 - 28' : '66 - 71', hips: unit === 'inches' ? '35 - 37' : '89 - 94', length: unit === 'inches' ? '38 - 40' : '96 - 101' },
    { size: 'S', bust: unit === 'inches' ? '35 - 37' : '89 - 94', waist: unit === 'inches' ? '29 - 31' : '73 - 78', hips: unit === 'inches' ? '38 - 40' : '96 - 101', length: unit === 'inches' ? '40 - 42' : '101 - 106' },
    { size: 'M', bust: unit === 'inches' ? '38 - 40' : '96 - 101', waist: unit === 'inches' ? '32 - 34' : '81 - 86', hips: unit === 'inches' ? '41 - 43' : '104 - 109', length: unit === 'inches' ? '42 - 44' : '106 - 111' },
    { size: 'L', bust: unit === 'inches' ? '41 - 43' : '104 - 109', waist: unit === 'inches' ? '35 - 37' : '89 - 94', hips: unit === 'inches' ? '44 - 46' : '111 - 116', length: unit === 'inches' ? '44 - 45' : '111 - 114' },
    { size: 'XL', bust: unit === 'inches' ? '44 - 46' : '111 - 116', waist: unit === 'inches' ? '38 - 40' : '96 - 101', hips: unit === 'inches' ? '47 - 49' : '119 - 124', length: unit === 'inches' ? '45 - 46' : '114 - 116' },
    { size: 'XXL', bust: unit === 'inches' ? '47 - 49' : '119 - 124', waist: unit === 'inches' ? '41 - 43' : '104 - 109', hips: unit === 'inches' ? '50 - 52' : '127 - 132', length: unit === 'inches' ? '46 - 47' : '116 - 119' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn font-sans">
      <div className="bg-white max-w-2xl w-full p-6 relative max-h-[90vh] overflow-y-auto border border-stone-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-900 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2.5 bg-stone-900 text-white">
            <Ruler className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-light italic serif text-stone-900">Kapda Bazaar Size Guide</h3>
            <p className="text-xs text-stone-500">Standard Measurements for Stitched & Custom Suits</p>
          </div>
        </div>

        {/* Unit Switcher */}
        <div className="flex items-center justify-between mb-6 bg-stone-100 p-2 border border-stone-200">
          <span className="text-xs font-bold uppercase tracking-widest text-stone-700">Measurement Unit:</span>
          <div className="inline-flex bg-white border border-stone-300">
            <button
              onClick={() => setUnit('inches')}
              className={`px-3 py-1 text-xs font-bold uppercase tracking-widest transition-all ${
                unit === 'inches' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Inches (in)
            </button>
            <button
              onClick={() => setUnit('cm')}
              className={`px-3 py-1 text-xs font-bold uppercase tracking-widest transition-all ${
                unit === 'cm' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Centimeters (cm)
            </button>
          </div>
        </div>

        {/* Size Chart Table */}
        <div className="overflow-x-auto border border-stone-200 mb-6">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-900 text-white font-bold uppercase tracking-widest text-[10px]">
              <tr>
                <th className="py-3 px-4">Size</th>
                <th className="py-3 px-4">Bust ({unit})</th>
                <th className="py-3 px-4">Waist ({unit})</th>
                <th className="py-3 px-4">Hips ({unit})</th>
                <th className="py-3 px-4">Kameez Length ({unit})</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 font-medium">
              {sizeChart.map((row, idx) => (
                <tr key={row.size} className={idx % 2 === 0 ? 'bg-white' : 'bg-stone-50'}>
                  <td className="py-3 px-4 font-bold text-stone-900">{row.size}</td>
                  <td className="py-3 px-4 text-stone-700">{row.bust}</td>
                  <td className="py-3 px-4 text-stone-700">{row.waist}</td>
                  <td className="py-3 px-4 text-stone-700">{row.hips}</td>
                  <td className="py-3 px-4 text-stone-700">{row.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Custom Tailoring Tip */}
        <div className="p-4 bg-stone-100 border border-stone-200 text-xs text-stone-800 flex items-start space-x-3">
          <CheckCircle2 className="w-5 h-5 text-stone-900 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold uppercase tracking-widest text-[10px] block mb-0.5 text-stone-900">Need a precise tailored fit?</span>
            Select <strong className="text-stone-900">Custom Tailoring</strong> on any product page to enter your exact shoulder, bust, waist, hips, and sleeve measurements before adding to cart!
          </div>
        </div>

        <div className="mt-6 text-right">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-stone-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-stone-800 transition-all"
          >
            Got It, Close
          </button>
        </div>
      </div>
    </div>
  );
}
