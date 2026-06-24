import React from 'react';
import { usePanchang } from '../../context/PanchangContext';
import { Award } from 'lucide-react';

export default function NakshatraCard({ nakshatra }) {
  const { language } = usePanchang();

  if (!nakshatra) return null;

  return (
    <div className="bg-[#FFF8E7] border border-[#F5A623] rounded-2xl p-5 shadow-sm space-y-3 font-sans text-xs relative overflow-hidden">
      <div className="flex items-center justify-between border-b border-border-color/30 pb-2">
        <h4 className="text-sm font-bold text-saffron-900 font-serif flex items-center gap-1.5">
          <Award className="w-4 h-4 text-saffron-900" />
          <span>{language === 'hi' ? nakshatra.nameHi || nakshatra.name : nakshatra.name}</span>
        </h4>
        <span className="px-2 py-0.5 rounded bg-saffron-900/10 text-saffron-900 font-bold text-[10px]">
          {language === 'hi' ? `पद ${nakshatra.pada}` : `Pada ${nakshatra.pada}`}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-y-2 gap-x-4 leading-normal text-text-primary">
        <div>
          <span className="text-text-secondary font-semibold block">{language === 'hi' ? 'स्वामी ग्रह' : 'Ruling Lord'}</span>
          <span className="font-bold">{language === 'hi' ? nakshatra.rulerHi || nakshatra.ruler : nakshatra.ruler}</span>
        </div>
        <div>
          <span className="text-text-secondary font-semibold block">{language === 'hi' ? 'आराध्य देव' : 'Presiding Deity'}</span>
          <span className="font-bold">{language === 'hi' ? nakshatra.deityHi || nakshatra.deity : nakshatra.deity}</span>
        </div>
        <div>
          <span className="text-text-secondary font-semibold block">{language === 'hi' ? 'प्रतीक' : 'Symbol'}</span>
          <span className="font-bold">{language === 'hi' ? nakshatra.symbolHi || nakshatra.symbol : nakshatra.symbol}</span>
        </div>
        <div>
          <span className="text-text-secondary font-semibold block">{language === 'hi' ? 'गण' : 'Gana (Nature)'}</span>
          <span className="font-bold">{language === 'hi' ? nakshatra.ganaHi || nakshatra.gana : nakshatra.gana}</span>
        </div>
      </div>
    </div>
  );
}
