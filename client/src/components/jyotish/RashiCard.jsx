import React from 'react';
import { usePanchang } from '../../context/PanchangContext';
import { Sparkles } from 'lucide-react';

export default function RashiCard({ rashi }) {
  const { language } = usePanchang();

  if (!rashi) return null;

  return (
    <div className="bg-[#FFF8E7] border border-[#F5A623] rounded-2xl p-5 shadow-sm space-y-3 font-sans text-xs relative overflow-hidden">
      <div className="absolute right-2 top-2 opacity-5 pointer-events-none">
        <Sparkles className="w-16 h-16" />
      </div>

      <div className="flex items-center justify-between border-b border-border-color/30 pb-2">
        <h4 className="text-sm font-bold text-saffron-900 font-serif flex items-center gap-1.5">
          <span>{rashi.symbol}</span>
          <span>{language === 'hi' ? rashi.nameHi : rashi.name}</span>
        </h4>
        <span className="px-2 py-0.5 rounded bg-saffron-900/10 text-saffron-900 font-bold text-[10px]">
          {language === 'hi' ? 'राशि' : 'Rashi'}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-y-2 gap-x-4 leading-normal text-text-primary">
        <div>
          <span className="text-text-secondary font-semibold block">{language === 'hi' ? 'स्वामी ग्रह' : 'Ruling Lord'}</span>
          <span className="font-bold">{language === 'hi' ? rashi.lordHi || rashi.lord : rashi.lord}</span>
        </div>
        <div>
          <span className="text-text-secondary font-semibold block">{language === 'hi' ? 'तत्व' : 'Element'}</span>
          <span className="font-bold">{language === 'hi' ? rashi.elementHi || rashi.element : rashi.element}</span>
        </div>
        <div>
          <span className="text-text-secondary font-semibold block">{language === 'hi' ? 'गुण' : 'Quality'}</span>
          <span className="font-bold">{language === 'hi' ? rashi.gunaHi || rashi.guna : rashi.guna}</span>
        </div>
        <div>
          <span className="text-text-secondary font-semibold block">{language === 'hi' ? 'चिह्न' : 'Symbol'}</span>
          <span className="font-bold">{language === 'hi' ? rashi.symbolNameHi || rashi.symbolName : rashi.symbolName}</span>
        </div>
      </div>
    </div>
  );
}
