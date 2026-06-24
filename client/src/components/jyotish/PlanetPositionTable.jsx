import React from 'react';
import { useJyotish } from '../../context/JyotishContext';
import { usePanchang } from '../../context/PanchangContext';
import { Sparkles, ShieldAlert, Zap } from 'lucide-react';

export default function PlanetPositionTable({ customData = null }) {
  const { calculationResult } = useJyotish();
  const { language } = usePanchang();

  const data = customData || calculationResult;
  if (!data) return null;

  const { planets, lagna } = data;

  const allEntries = [
    {
      name: language === 'hi' ? 'लग्न (Lagna)' : 'Ascendant (Lagna)',
      nameEn: 'Lagna',
      signName: lagna.signName,
      signNameHi: lagna.signNameHi,
      degree: lagna.degree,
      nakshatraName: lagna.nakshatra,
      pada: lagna.pada,
      retrograde: false,
      combust: false,
      dignity: 'Neutral'
    },
    ...planets
  ];

  // Helper to format degrees to DM (Degrees, Minutes)
  const formatDegrees = (deg) => {
    const d = Math.floor(deg);
    const m = Math.floor((deg - d) * 60);
    return `${d}° ${m}'`;
  };

  const getDignityBadge = (dignity) => {
    if (dignity === 'Exalted') {
      return (
        <span className="px-2 py-0.5 rounded bg-green-500/10 text-green-700 font-bold border border-green-500/20 text-[10px]">
          {language === 'hi' ? 'उच्च' : 'Exalted'}
        </span>
      );
    }
    if (dignity === 'Debilitated') {
      return (
        <span className="px-2 py-0.5 rounded bg-red-500/10 text-red-700 font-bold border border-red-500/20 text-[10px]">
          {language === 'hi' ? 'नीच' : 'Debilitated'}
        </span>
      );
    }
    if (dignity === 'Own Sign') {
      return (
        <span className="px-2 py-0.5 rounded bg-saffron-900/10 text-saffron-900 font-bold border border-saffron-900/20 text-[10px]">
          {language === 'hi' ? 'स्वराशि' : 'Own Sign'}
        </span>
      );
    }
    return <span className="text-text-secondary/60 text-[10px]">{language === 'hi' ? 'सम' : 'Neutral'}</span>;
  };

  return (
    <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4 font-sans text-xs">
      <h3 className="text-sm font-bold text-saffron-900 border-b border-border-color/20 pb-2 font-serif flex items-center gap-1.5">
        <Zap className="w-4 h-4 text-saffron-900" />
        {language === 'hi' ? 'ग्रह स्थिति एवं बल' : 'Planetary Positions & Strength'}
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-border-color/40 text-text-secondary font-bold uppercase tracking-wider text-[10px]">
              <th className="py-2.5 px-2">{language === 'hi' ? 'ग्रह' : 'Planet'}</th>
              <th className="py-2.5 px-2">{language === 'hi' ? 'राशि' : 'Rashi (Zodiac)'}</th>
              <th className="py-2.5 px-2">{language === 'hi' ? 'अंश' : 'Degree'}</th>
              <th className="py-2.5 px-2">{language === 'hi' ? 'नक्षत्र' : 'Nakshatra'}</th>
              <th className="py-2.5 px-2">{language === 'hi' ? 'पद' : 'Pada'}</th>
              <th className="py-2.5 px-2 text-center">{language === 'hi' ? 'स्थिति' : 'Status'}</th>
              <th className="py-2.5 px-2">{language === 'hi' ? 'अवस्था' : 'Dignity'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-color/20 text-text-primary">
            {allEntries.map((p, idx) => (
              <tr key={idx} className="hover:bg-bg-secondary transition-colors">
                <td className="py-3 px-2 font-bold text-saffron-900 font-serif">
                  {language === 'hi' ? p.name : p.nameEn || p.name}
                </td>
                <td className="py-3 px-2 font-medium">
                  {language === 'hi' ? p.signNameHi : p.signName}
                </td>
                <td className="py-3 px-2 font-mono text-[10px]">
                  {formatDegrees(p.degree)}
                </td>
                <td className="py-3 px-2">
                  {p.nakshatraName}
                </td>
                <td className="py-3 px-2 font-bold font-mono">
                  {p.pada}
                </td>
                <td className="py-3 px-2 text-center">
                  <div className="flex justify-center items-center gap-1">
                    {p.retrograde && (
                      <span 
                        className="px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-700 font-bold border border-blue-500/20 text-[9px] uppercase tracking-wider"
                        title={language === 'hi' ? 'वक्री' : 'Retrograde'}
                      >
                        {language === 'hi' ? 'व' : 'R'}
                      </span>
                    )}
                    {p.combust && (
                      <span 
                        className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-700 font-bold border border-amber-500/20 text-[9px] uppercase tracking-wider flex items-center gap-0.5"
                        title={language === 'hi' ? 'अस्त' : 'Combust'}
                      >
                        <ShieldAlert className="w-2.5 h-2.5" />
                        {language === 'hi' ? 'अ' : 'C'}
                      </span>
                    )}
                    {!p.retrograde && !p.combust && (
                      <span className="text-[10px] text-text-secondary/40 font-mono">-</span>
                    )}
                  </div>
                </td>
                <td className="py-3 px-2">
                  {getDignityBadge(p.dignity)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
