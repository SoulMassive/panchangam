import React from 'react';
import { getZodiacSign } from '../../utils/calculations/astroEngine';
import { usePanchang } from '../../context/PanchangContext';
import { Compass, MoveUp, RotateCcw } from 'lucide-react';

export default function PlanetTable({ planets }) {
  const { language } = usePanchang();

  if (!planets || planets.length === 0) {
    return (
      <div className="w-full text-center py-6 text-xs text-text-secondary">
        Calculating planetary positions...
      </div>
    );
  }

  // Format decimal degree to Deg Min Sec
  const formatDMS = (decimalDegree) => {
    const deg = Math.floor(decimalDegree);
    const minFloat = (decimalDegree - deg) * 60;
    const min = Math.floor(minFloat);
    const sec = Math.floor((minFloat - min) * 60);
    return `${deg}° ${min}' ${sec}"`;
  };

  return (
    <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm font-sans w-full">
      <div className="flex items-center space-x-2 border-b border-border-color/30 pb-3 mb-4 text-saffron-900">
        <Compass className="w-5 h-5" />
        <h3 className="font-serif font-bold text-base">Sidereal Planetary Positions (Nirayana)</h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-border-color/50 text-text-secondary/70">
              <th className="py-2.5 px-3 font-semibold">Graha (Planet)</th>
              <th className="py-2.5 px-3 font-semibold">Zodiac Sign (Rashi)</th>
              <th className="py-2.5 px-3 font-semibold">Degree in Sign</th>
              <th className="py-2.5 px-3 font-semibold">Total Longitude</th>
              <th className="py-2.5 px-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-color/20 text-text-primary">
            {planets.map((planet, idx) => {
              const zodiac = getZodiacSign(planet.longitude);
              return (
                <tr key={idx} className="hover:bg-bg-primary/50 transition-colors">
                  {/* Planet Name */}
                  <td className="py-3 px-3 font-bold">
                    <div className="flex flex-col">
                      <span className="text-saffron-900 font-semibold">{planet.name}</span>
                      <span className="text-[10px] text-text-secondary/70">{planet.nameEn}</span>
                    </div>
                  </td>
                  
                  {/* Zodiac Sign */}
                  <td className="py-3 px-3">
                    <div className="flex items-center space-x-1.5">
                      <span className="text-sm">{zodiac.symbol}</span>
                      <div className="flex flex-col">
                        <span className="font-bold">{language === 'hi' ? zodiac.name : zodiac.nameEn}</span>
                        <span className="text-[10px] text-text-secondary/70">{language === 'hi' ? zodiac.nameEn : zodiac.name}</span>
                      </div>
                    </div>
                  </td>
                  
                  {/* Degree */}
                  <td className="py-3 px-3 tabular-nums font-medium">
                    {formatDMS(zodiac.degree)}
                  </td>
                  
                  {/* Total Longitude */}
                  <td className="py-3 px-3 tabular-nums text-text-secondary">
                    {planet.longitude.toFixed(4)}°
                  </td>
                  
                  {/* Status */}
                  <td className="py-3 px-3">
                    {planet.retrograde ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-700 border border-amber-300/30">
                        <RotateCcw className="w-3 h-3 mr-1 animate-spin-slow" />
                        Vakri (Retro)
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-green-500/10 text-green-700 border border-green-300/30">
                        <MoveUp className="w-3 h-3 mr-1" />
                        Margi (Direct)
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
