import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Clock, Star, HelpCircle } from 'lucide-react';
import LyricsLayout from '../../components/lyrics/LyricsLayout';
import LyricsCard from '../../components/lyrics/LyricsCard';
import LyricsDetailPage from '../../components/lyrics/LyricsDetailPage';
import JapaCounter from '../../components/lyrics/JapaCounter';
import { MANTRAS } from '../../data/lyrics';
import { getReadingProgress } from '../../components/lyrics/ReadingProgress';

export default function VedicMantra() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDeityFilter, setActiveDeityFilter] = useState('All');

  const deitiesList = ['All', 'Gayatri', 'Shiva', 'Peace', 'Vishnu', 'Ganesha', 'Saraswati', 'Lakshmi', 'Planets'];

  // If a slug is provided, we show the detail view
  if (slug) {
    const mantra = MANTRAS[slug];
    if (!mantra) {
      return (
        <LyricsLayout title="Mantra Not Found" titleHindi="मंत्र अप्राप्य" deity="Default">
          <div className="text-center py-12">
            <h2 className="text-xl font-bold">The requested Mantra was not found.</h2>
            <Link to="/lyrics/vedic-mantra" className="mt-4 inline-block text-saffron-900 font-bold hover:underline">
              Return to Vedic Mantras
            </Link>
          </div>
        </LyricsLayout>
      );
    }

    // Word by word breakdown for Gayatri & Mahamrityunjaya
    const getWordBreakdown = (mantraId) => {
      if (mantraId === 'gayatri-mantra') {
        return [
          { word: "ॐ (Om)", meaning: "Pranava (primordial sound representing supreme spirit)" },
          { word: "भूर् (Bhur)", meaning: "Earthly sphere / physical existence" },
          { word: "भुवः (Bhuvah)", meaning: "Atmosphere / mental sphere" },
          { word: "स्वः (Svah)", meaning: "Heavenly sphere / spiritual realm" },
          { word: "तत् (Tat)", meaning: "That (ultimate reality)" },
          { word: "सवितुर् (Savitur)", meaning: "The divine Sun / creator" },
          { word: "वरेण्यं (Varenyam)", meaning: "Adorable / most excellent" },
          { word: "भर्गो (Bhargo)", meaning: "Radiance / destroyer of sins" },
          { word: "देवस्य (Devasya)", meaning: "Of the divine / lord" },
          { word: "धीमहि (Dhimahi)", meaning: "We meditate upon" },
          { word: "धियो (Dhiyo)", meaning: "Intellect / understanding" },
          { word: "यो (Yo)", meaning: "Who / which" },
          { word: "नः (Nah)", meaning: "Our" },
          { word: "प्रचोदयात् (Prachodayat)", meaning: "Inspire / illuminate" }
        ];
      } else if (mantraId === 'mahamrityunjaya-mantra') {
        return [
          { word: "त्र्यम्बकम् (Tryambakam)", meaning: "The three-eyed Lord Shiva" },
          { word: "यजामहे (Yajamahe)", meaning: "We worship / honor" },
          { word: "सुगन्धिम् (Sugandhim)", meaning: "Fragrant / sweet-smelling" },
          { word: "पुष्टिवर्धनम् (Pushtivardhanam)", meaning: "One who nourishes and promotes growth" },
          { word: "उर्वारुकम् (Urvarukam)", meaning: "A melon / cucumber" },
          { word: "इव (Iva)", meaning: "Like / as" },
          { word: "बन्धनात् (Bandhanat)", meaning: "From captivity / vine attachment" },
          { word: "मृत्योः (Mrityoh)", meaning: "From death" },
          { word: "मुक्षीय (Mukshiya)", meaning: "May I be liberated" },
          { word: "मा (Ma)", meaning: "Not / do not" },
          { word: "अमृतात् (Amritat)", meaning: "From immortality" }
        ];
      }
      return null;
    };

    const breakdown = getWordBreakdown(slug);

    return (
      <LyricsLayout
        title={mantra.title}
        titleHindi={mantra.titleHindi}
        subtitle={`${mantra.deity} Mantra`}
        deity={mantra.deity}
        showBackButton={true}
        backPath="/lyrics/vedic-mantra"
        breadcrumbs={[
          { label: 'Vedic Mantras', path: '/lyrics/vedic-mantra' },
          { label: mantra.title }
        ]}
      >
        <div className="space-y-8">
          
          {/* Metadata Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-card-bg border border-border-color rounded-2xl flex items-center space-x-3 shadow-sm">
              <Clock className="w-8 h-8 text-saffron-900 shrink-0" />
              <div>
                <span className="text-[10px] text-text-secondary/60 uppercase font-bold tracking-wider block">Best Time</span>
                <span className="text-xs font-bold text-text-primary">{mantra.bestTime || 'Anytime during Puja'}</span>
              </div>
            </div>
            <div className="p-4 bg-card-bg border border-border-color rounded-2xl flex items-center space-x-3 shadow-sm">
              <Star className="w-8 h-8 text-saffron-900 shrink-0" />
              <div>
                <span className="text-[10px] text-text-secondary/60 uppercase font-bold tracking-wider block">Recommended Count</span>
                <span className="text-xs font-bold text-text-primary">{mantra.count || '108 Times'}</span>
              </div>
            </div>
            <div className="p-4 bg-card-bg border border-border-color rounded-2xl flex items-center space-x-3 shadow-sm">
              <HelpCircle className="w-8 h-8 text-saffron-900 shrink-0" />
              <div>
                <span className="text-[10px] text-text-secondary/60 uppercase font-bold tracking-wider block">Deity</span>
                <span className="text-xs font-bold text-text-primary">{mantra.deity}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Col: Mantra & Word-by-word Breakdown */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Core Lyrics Detail wrapper */}
              <LyricsDetailPage
                title={mantra.title}
                titleHindi={mantra.titleHindi}
                deity={mantra.deity}
                verses={mantra.verses}
                significance={mantra.significance}
                progressTrackerKey={`lyrics-mantra-${slug}`}
              />

              {/* Word-by-Word Breakdown table */}
              {breakdown && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-saffron-900 dark:text-orange-400">
                    Word-by-Word Meaning / शब्दार्थ
                  </h3>
                  <div className="bg-card-bg border border-border-color rounded-2xl overflow-hidden shadow-sm">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-bg-secondary border-b border-border-color">
                          <th className="p-3 font-bold text-text-primary border-r border-border-color">Sanskrit Word</th>
                          <th className="p-3 font-bold text-text-primary">English Meaning</th>
                        </tr>
                      </thead>
                      <tbody>
                        {breakdown.map((item, idx) => (
                          <tr key={idx} className="border-b border-border-color/60 last:border-b-0 hover:bg-bg-secondary/40 transition-colors">
                            <td className="p-3 font-bold text-saffron-900 border-r border-border-color font-devanagari">{item.word}</td>
                            <td className="p-3 text-text-secondary">{item.meaning}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Phala / Benefits */}
              {mantra.benefits && (
                <div className="bg-[#FFF8E7] dark:bg-[#1E140C] border border-[#F5A623]/20 rounded-2xl p-5 space-y-2">
                  <h4 className="text-xs font-bold text-saffron-900 dark:text-orange-400 uppercase tracking-widest">
                    Mantra Phala / Benefits
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed text-text-secondary">
                    {mantra.benefits}
                  </p>
                </div>
              )}
            </div>

            {/* Right Col: Japa Mala Counter */}
            <div className="bg-card-bg border border-border-color rounded-2xl shadow-sm p-4 lg:self-start print:hidden">
              <JapaCounter mantraText={mantra.verses[0]?.sanskrit} />
            </div>
          </div>

        </div>
      </LyricsLayout>
    );
  }

  // Filter & Sort Mantras for Index View
  const mantraList = Object.values(MANTRAS);

  const filteredMantras = mantraList.filter(mantra => {
    const matchesDeity = activeDeityFilter === 'All' || mantra.deity.toLowerCase() === activeDeityFilter.toLowerCase();
    const matchesSearch = mantra.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          mantra.titleHindi?.includes(searchTerm) ||
                          mantra.deity.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDeity && matchesSearch;
  });

  return (
    <LyricsLayout
      title="Vedic Mantras"
      titleHindi="वैदिक मन्त्र संग्रह"
      subtitle="Sacred Chants and Planetary Invocations"
      description="Chant powerful Vedic Mantras, health invocations, and peace slokas with interactive Japa counting tools and word meanings."
      deity="Gayatri"
      breadcrumbs={[{ label: 'Vedic Mantras' }]}
    >
      <div className="space-y-6">
        
        {/* Search & Filter Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-card-bg border border-border-color rounded-2xl shadow-sm">
          {/* Search */}
          <input
            type="text"
            placeholder="Search Mantras..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 text-xs rounded-xl border border-border-color bg-bg-secondary text-text-primary focus:outline-none focus:ring-1 focus:ring-saffron-900 w-full md:max-w-xs"
          />

          {/* Deity Filter Buttons */}
          <div className="flex flex-wrap gap-1.5 max-w-xl">
            {deitiesList.map(deity => (
              <button
                key={deity}
                onClick={() => setActiveDeityFilter(deity)}
                className={`px-3 py-1 rounded-full text-[10px] font-bold border transition-all ${
                  activeDeityFilter === deity
                    ? 'bg-gradient-to-r from-saffron-900 to-amber-700 text-gold border-saffron-900 shadow-sm'
                    : 'bg-transparent border-[#F5A623] text-text-secondary hover:bg-saffron-900/5'
                }`}
              >
                {deity}
              </button>
            ))}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMantras.map(mantra => {
            const progress = getReadingProgress('scroll', `lyrics-mantra-${mantra.id}`);
            const hasProgress = progress && progress.scrollPercent > 0;
            return (
              <LyricsCard
                key={mantra.id}
                title={mantra.title}
                titleHindi={mantra.titleHindi}
                type="vedic-mantra"
                deity={mantra.deity}
                slug={mantra.id}
                versesCount={mantra.verses.length}
                significance={mantra.significance}
                resumePath={hasProgress ? `/lyrics/vedic-mantra/${mantra.id}` : null}
              />
            );
          })}
        </div>

        {filteredMantras.length === 0 && (
          <div className="text-center py-12 text-xs text-text-secondary/60">
            No matching Mantras found.
          </div>
        )}

      </div>
    </LyricsLayout>
  );
}
