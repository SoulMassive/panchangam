import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Bookmark } from 'lucide-react';
import LyricsLayout from '../../components/lyrics/LyricsLayout';
import LyricsCard from '../../components/lyrics/LyricsCard';
import LyricsDetailPage from '../../components/lyrics/LyricsDetailPage';
import { CHALISAS } from '../../data/lyrics';
import { getReadingProgress } from '../../components/lyrics/ReadingProgress';

export default function ChalisaCollection() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDeityFilter, setActiveDeityFilter] = useState('All');
  const [currentChaupaiInView, setCurrentChaupaiInView] = useState(1);

  const deitiesList = ['All', 'Hanuman', 'Ganesha', 'Shiva', 'Durga', 'Lakshmi', 'Saraswati', 'Surya', 'Rama', 'Krishna', 'Santoshi Mata'];

  // Scroll tracking to show which Chaupai user is currently on
  useEffect(() => {
    if (!slug) return;
    
    const handleScroll = () => {
      const verseElements = document.querySelectorAll('[class*="print:break-inside-avoid"]');
      let currentIdx = 0;
      
      verseElements.forEach((el, idx) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2) {
          currentIdx = idx + 1;
        }
      });
      if (currentIdx > 0) {
        setCurrentChaupaiInView(currentIdx);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [slug]);

  // If a slug is provided, we show the detail view
  if (slug) {
    const chalisa = CHALISAS[slug];
    if (!chalisa) {
      return (
        <LyricsLayout title="Chalisa Not Found" titleHindi="चालीसा अप्राप्य" deity="Default">
          <div className="text-center py-12">
            <h2 className="text-xl font-bold">The requested Chalisa was not found.</h2>
            <Link to="/lyrics/chalisa-collection" className="mt-4 inline-block text-saffron-900 font-bold hover:underline">
              Return to Chalisa Collection
            </Link>
          </div>
        </LyricsLayout>
      );
    }

    return (
      <LyricsLayout
        title={chalisa.title}
        titleHindi={chalisa.titleHindi}
        subtitle={`${chalisa.deity} Chalisa`}
        deity={chalisa.deity}
        showBackButton={true}
        backPath="/lyrics/chalisa-collection"
        breadcrumbs={[
          { label: 'Chalisa Collection', path: '/lyrics/chalisa-collection' },
          { label: chalisa.title }
        ]}
      >
        {/* Floating progress tracker showing which verse/chaupai is in view */}
        <div className="fixed bottom-6 right-6 z-50 bg-[#8B1A00] text-gold border border-gold/40 shadow-xl px-4 py-2.5 rounded-2xl text-xs font-bold print:hidden flex items-center space-x-1.5 animate-pulse">
          <Bookmark className="w-4 h-4 text-gold" />
          <span>Reading: Verse {currentChaupaiInView} of {chalisa.verses.length}</span>
        </div>

        <LyricsDetailPage
          title={chalisa.title}
          titleHindi={chalisa.titleHindi}
          deity={chalisa.deity}
          verses={chalisa.verses}
          significance={chalisa.significance}
          occasion={chalisa.occasion}
          author={chalisa.author}
          progressTrackerKey={`lyrics-chalisa-${slug}`}
          estimatedTime="~7-10 minutes"
        />
      </LyricsLayout>
    );
  }

  // Filter & Sort Chalisas for Index View
  const chalisaList = Object.values(CHALISAS);

  const filteredChalisas = chalisaList.filter(chalisa => {
    const matchesDeity = activeDeityFilter === 'All' || chalisa.deity.toLowerCase() === activeDeityFilter.toLowerCase();
    const matchesSearch = chalisa.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          chalisa.titleHindi?.includes(searchTerm) ||
                          chalisa.deity.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDeity && matchesSearch;
  });

  return (
    <LyricsLayout
      title="Chalisa Collection"
      titleHindi="चालीसा संग्रह"
      subtitle="Complete Collection of Devotional 40-Verse Hymns"
      description="Chant and learn the meanings of the powerful 40-verse prayers dedicated to major Hindu deities for courage, peace, and prosperity."
      deity="Hanuman"
      breadcrumbs={[{ label: 'Chalisa Collection' }]}
    >
      <div className="space-y-6">
        
        {/* Search & Filter Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-card-bg border border-border-color rounded-2xl shadow-sm">
          {/* Search */}
          <input
            type="text"
            placeholder="Search Chalisas..."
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
          {filteredChalisas.map(chalisa => {
            const progress = getReadingProgress('scroll', `lyrics-chalisa-${chalisa.id}`);
            const hasProgress = progress && progress.scrollPercent > 0;
            return (
              <LyricsCard
                key={chalisa.id}
                title={chalisa.title}
                titleHindi={chalisa.titleHindi}
                type="chalisa"
                deity={chalisa.deity}
                slug={chalisa.id}
                author={chalisa.author}
                versesCount={chalisa.verses.length}
                significance={chalisa.significance}
                resumePath={hasProgress ? `/lyrics/chalisa/${chalisa.id}` : null}
              />
            );
          })}
        </div>

        {filteredChalisas.length === 0 && (
          <div className="text-center py-12 text-xs text-text-secondary/60">
            No matching Chalisas found.
          </div>
        )}

      </div>
    </LyricsLayout>
  );
}
