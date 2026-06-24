import React from 'react';
import { usePanchang } from '../../context/PanchangContext';

export default function StatusBadge({ status }) {
  const { language } = usePanchang();
  const normalized = status?.toLowerCase() || '';

  const config = {
    vakri: {
      labelEn: 'Retrograde (Vakri)',
      labelHi: 'वक्री',
      classes: 'bg-orange-500/10 text-orange-700 border-orange-500/30'
    },
    asta: {
      labelEn: 'Combust (Asta)',
      labelHi: 'अस्त',
      classes: 'bg-red-600/10 text-red-700 border-red-600/30'
    },
    uccha: {
      labelEn: 'Exalted (Uccha)',
      labelHi: 'उच्च',
      classes: 'bg-yellow-500/15 text-amber-700 border-yellow-500/40'
    },
    neecha: {
      labelEn: 'Debilitated (Neecha)',
      labelHi: 'नीच',
      classes: 'bg-gray-500/10 text-gray-700 border-gray-500/30'
    },
    margi: {
      labelEn: 'Direct (Margi)',
      labelHi: 'मार्गी',
      classes: 'bg-green-500/10 text-green-700 border-green-500/30'
    },
    uday: {
      labelEn: 'Risen (Uday)',
      labelHi: 'उदय',
      classes: 'bg-blue-500/10 text-blue-700 border-blue-500/30'
    },
    swakshetra: {
      labelEn: 'Own Sign (Swakshetra)',
      labelHi: 'स्वराशि',
      classes: 'bg-teal-500/10 text-teal-700 border-teal-500/30'
    }
  }[normalized] || {
    labelEn: status,
    labelHi: status,
    classes: 'bg-bg-secondary text-text-secondary border-border-color'
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${config.classes}`}>
      {language === 'hi' ? config.labelHi : config.labelEn}
    </span>
  );
}
