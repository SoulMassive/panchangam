import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Bookmark, Clock, ArrowRight } from 'lucide-react';
import LyricsLayout from '../../components/lyrics/LyricsLayout';
import LyricsDetailPage from '../../components/lyrics/LyricsDetailPage';
import { NAMA_RAMAYANAM } from '../../data/lyrics';

export default function NamaRamayanam() {
  const { t } = useTranslation();

  // Group names/verses by Kanda section
  const groupedKandas = NAMA_RAMAYANAM.verses.reduce((acc, verse) => {
    const kanda = verse.section || "General";
    if (!acc[kanda]) acc[kanda] = [];
    acc[kanda].push(verse);
    return acc;
  }, {});

  return (
    <LyricsLayout
      title={NAMA_RAMAYANAM.title}
      titleHindi={NAMA_RAMAYANAM.titleHindi}
      subtitle="108 Names of Lord Rama (Ramayana Summary)"
      deity={NAMA_RAMAYANAM.deity}
      breadcrumbs={[{ label: 'Nama Ramayanam' }]}
      description={NAMA_RAMAYANAM.significance}
    >
      <div className="space-y-8">
        
        {/* Render each Kanda section with visual dividers */}
        {Object.keys(groupedKandas).map((kandaName, idx) => (
          <div key={kandaName} className="space-y-4">
            
            {/* Kanda Section Divider */}
            <div className="relative flex py-5 items-center">
              <div className="flex-grow border-t-2 border-[#F5A623]/30"></div>
              <span className="flex-shrink mx-4 px-4 py-1.5 rounded-full bg-gradient-to-r from-saffron-900 to-amber-700 text-gold text-xs font-black uppercase tracking-widest shadow-md">
                {kandaName}
              </span>
              <div className="flex-grow border-t-2 border-[#F5A623]/30"></div>
            </div>

            {/* Render detail page wrapper for the kanda's names */}
            <div className="max-w-4xl mx-auto">
              <LyricsDetailPage
                title={NAMA_RAMAYANAM.title}
                verses={groupedKandas[kandaName]}
                progressTrackerKey={`lyrics-namaramayanam-${kandaName.toLowerCase().replace(/ /g, '-')}`}
              />
            </div>

          </div>
        ))}

        {/* Closing details */}
        <div className="p-5 bg-card-bg border border-border-color rounded-2xl text-center text-xs text-text-secondary italic max-w-lg mx-auto">
          "Iti Shree Nama Ramayanam Samaptham" - Thus concludes the Nama Ramayanam.
        </div>

      </div>
    </LyricsLayout>
  );
}
