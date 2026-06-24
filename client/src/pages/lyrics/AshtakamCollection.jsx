import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LyricsLayout from '../../components/lyrics/LyricsLayout';
import LyricsCard from '../../components/lyrics/LyricsCard';
import LyricsDetailPage from '../../components/lyrics/LyricsDetailPage';
import { ASHTAKAMS } from '../../data/lyrics';
import { getReadingProgress } from '../../components/lyrics/ReadingProgress';

export default function AshtakamCollection() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDeityFilter, setActiveDeityFilter] = useState('All');

  const deitiesList = ['All', 'Shiva', 'Durga', 'Krishna', 'Parvati', 'Rama', 'Ganesha', 'Devi'];

  // If a slug is provided, we show the detail view
  if (slug) {
    const ashtakam = ASHTAKAMS[slug];
    if (!ashtakam) {
      return (
        <LyricsLayout title="Ashtakam Not Found" titleHindi="अष्टकम् अप्राप्य" deity="Default">
          <div className="text-center py-12">
            <h2 className="text-xl font-bold">The requested Ashtakam was not found.</h2>
            <Link to="/lyrics/ashtakam-collection" className="mt-4 inline-block text-saffron-900 font-bold hover:underline">
              Return to Ashtakam Collection
            </Link>
          </div>
        </LyricsLayout>
      );
    }

    return (
      <LyricsLayout
        title={ashtakam.title}
        titleHindi={ashtakam.titleHindi}
        subtitle={`${ashtakam.deity} Ashtakam`}
        deity={ashtakam.deity}
        showBackButton={true}
        backPath="/lyrics/ashtakam-collection"
        breadcrumbs={[
          { label: 'Ashtakam Collection', path: '/lyrics/ashtakam-collection' },
          { label: ashtakam.title }
        ]}
      >
        <LyricsDetailPage
          title={ashtakam.title}
          titleHindi={ashtakam.titleHindi}
          deity={ashtakam.deity}
          verses={ashtakam.verses}
          significance={ashtakam.significance}
          occasion={ashtakam.occasion}
          author={ashtakam.author}
          progressTrackerKey={`lyrics-ashtakam-${slug}`}
        />
      </LyricsLayout>
    );
  }

  // Filter & Sort Ashtakams for Index View
  const ashtakamList = Object.values(ASHTAKAMS);

  const filteredAshtakams = ashtakamList.filter(ashtakam => {
    const matchesDeity = activeDeityFilter === 'All' || ashtakam.deity.toLowerCase() === activeDeityFilter.toLowerCase();
    const matchesSearch = ashtakam.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          ashtakam.titleHindi?.includes(searchTerm) ||
                          ashtakam.deity.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDeity && matchesSearch;
  });

  return (
    <LyricsLayout
      title="Ashtakam Collection"
      titleHindi="अष्टकम संग्रह"
      subtitle="Sanskrit Octet Devotional Praises"
      description="Chant traditional 8-verse devotional hymns composed in beautiful poetic meters for spiritual focus and peace."
      deity="Krishna"
      breadcrumbs={[{ label: 'Ashtakam Collection' }]}
    >
      <div className="space-y-6">
        
        {/* Search & Filter Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-card-bg border border-border-color rounded-2xl shadow-sm">
          {/* Search */}
          <input
            type="text"
            placeholder="Search Ashtakams..."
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
          {filteredAshtakams.map(ashtakam => {
            const progress = getReadingProgress('scroll', `lyrics-ashtakam-${ashtakam.id}`);
            const hasProgress = progress && progress.scrollPercent > 0;
            return (
              <LyricsCard
                key={ashtakam.id}
                title={ashtakam.title}
                titleHindi={ashtakam.titleHindi}
                type="ashtakam"
                deity={ashtakam.deity}
                slug={ashtakam.id}
                author={ashtakam.author}
                versesCount={ashtakam.verses.length}
                significance={ashtakam.significance}
                resumePath={hasProgress ? `/lyrics/ashtakam/${ashtakam.id}` : null}
              />
            );
          })}
        </div>

        {filteredAshtakams.length === 0 && (
          <div className="text-center py-12 text-xs text-text-secondary/60">
            No matching Ashtakams found.
          </div>
        )}

      </div>
    </LyricsLayout>
  );
}
