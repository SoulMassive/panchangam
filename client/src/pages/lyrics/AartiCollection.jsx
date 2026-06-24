import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LyricsLayout from '../../components/lyrics/LyricsLayout';
import LyricsCard from '../../components/lyrics/LyricsCard';
import LyricsDetailPage from '../../components/lyrics/LyricsDetailPage';
import { AARTIS } from '../../data/lyrics';
import { getReadingProgress } from '../../components/lyrics/ReadingProgress';

export default function AartiCollection() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const [activeDeityFilter, setActiveDeityFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('A-Z'); // A-Z, Deity

  // Deities available for filtering
  const deitiesList = ['All', 'Ganesha', 'Shiva', 'Vishnu', 'Durga', 'Hanuman', 'Lakshmi', 'Saraswati', 'Surya', 'Sai Baba', 'Krishna'];

  // If a slug is provided, we show the detail view
  if (slug) {
    const aarti = AARTIS[slug];
    if (!aarti) {
      return (
        <LyricsLayout title="Aarti Not Found" titleHindi="आरती अप्राप्य" deity="Default">
          <div className="text-center py-12">
            <h2 className="text-xl font-bold">The requested Aarti was not found.</h2>
            <Link to="/lyrics/aarti-collection" className="mt-4 inline-block text-saffron-900 font-bold hover:underline">
              Return to Aarti Collection
            </Link>
          </div>
        </LyricsLayout>
      );
    }

    return (
      <LyricsLayout
        title={aarti.title}
        titleHindi={aarti.titleHindi}
        subtitle={`${aarti.deity} Aarti`}
        deity={aarti.deity}
        showBackButton={true}
        backPath="/lyrics/aarti-collection"
        breadcrumbs={[
          { label: 'Aarti Collection', path: '/lyrics/aarti-collection' },
          { label: aarti.title }
        ]}
      >
        <LyricsDetailPage
          title={aarti.title}
          titleHindi={aarti.titleHindi}
          deity={aarti.deity}
          verses={aarti.verses}
          significance={aarti.significance}
          occasion={aarti.occasion}
          author={aarti.author}
          progressTrackerKey={`lyrics-aarti-${slug}`}
        />
      </LyricsLayout>
    );
  }

  // Filter & Sort Aartis for Index View
  const aartiKeys = Object.keys(AARTIS);
  const aartiList = aartiKeys.map(key => AARTIS[key]);

  const filteredAartis = aartiList.filter(aarti => {
    const matchesDeity = activeDeityFilter === 'All' || aarti.deity.toLowerCase() === activeDeityFilter.toLowerCase();
    const matchesSearch = aarti.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          aarti.titleHindi.includes(searchTerm) ||
                          aarti.deity.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDeity && matchesSearch;
  });

  // Sort
  const sortedAartis = [...filteredAartis].sort((a, b) => {
    if (sortBy === 'A-Z') {
      return a.title.localeCompare(b.title);
    } else {
      return a.deity.localeCompare(b.deity);
    }
  });

  return (
    <LyricsLayout
      title="Aarti Collection"
      titleHindi="आरती संग्रह"
      subtitle="Complete Collection of Daily and Festival Aartis"
      description="Sing along and learn the meanings of traditional devotional hymns recited during prayers, festivals, and special fasts."
      deity="Ganesha"
      breadcrumbs={[{ label: 'Aarti Collection' }]}
    >
      <div className="space-y-6">
        
        {/* Search & Filter Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-card-bg border border-border-color rounded-2xl shadow-sm">
          {/* Search */}
          <input
            type="text"
            placeholder="Search Aartis..."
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

          {/* Sort Selector */}
          <div className="flex items-center space-x-2 text-xs font-bold text-text-secondary shrink-0">
            <span>Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-bg-secondary border border-border-color rounded-lg px-2 py-1 text-xs text-text-primary focus:outline-none"
            >
              <option value="A-Z">A-Z</option>
              <option value="Deity">By Deity</option>
            </select>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedAartis.map(aarti => {
            // Check reading progress
            const progress = getReadingProgress('scroll', `lyrics-aarti-${aarti.id}`);
            const hasProgress = progress && progress.scrollPercent > 0;
            return (
              <LyricsCard
                key={aarti.id}
                title={aarti.title}
                titleHindi={aarti.titleHindi}
                type="aarti"
                deity={aarti.deity}
                slug={aarti.id}
                author={aarti.author}
                versesCount={aarti.verses.length}
                significance={aarti.significance}
                resumePath={hasProgress ? `/lyrics/aarti/${aarti.id}` : null}
              />
            );
          })}
        </div>

        {sortedAartis.length === 0 && (
          <div className="text-center py-12 text-xs text-text-secondary/60">
            No matching Aartis found for your query.
          </div>
        )}

      </div>
    </LyricsLayout>
  );
}
