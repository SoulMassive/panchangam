import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, ChevronLeft, ChevronRight, Hash } from 'lucide-react';
import LyricsLayout from '../../components/lyrics/LyricsLayout';
import LyricsCard from '../../components/lyrics/LyricsCard';
import LyricsDetailPage from '../../components/lyrics/LyricsDetailPage';
import { STOTRAMS } from '../../data/lyrics';
import { getReadingProgress } from '../../components/lyrics/ReadingProgress';

export default function StotramCollection() {
  const { slug } = useParams();
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDeityFilter, setActiveDeityFilter] = useState('All');
  
  // Stotram-specific search & pagination states
  const [stotramSearch, setStotramSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [jumpToName, setJumpToName] = useState('');

  const deitiesList = ['All', 'Shiva', 'Durga', 'Vishnu', 'Devi', 'Lakshmi', 'Surya', 'Guru'];

  // If a slug is provided, we show the detail view
  if (slug) {
    const stotram = STOTRAMS[slug];
    if (!stotram) {
      return (
        <LyricsLayout title="Stotram Not Found" titleHindi="स्तोत्रम अप्राप्य" deity="Default">
          <div className="text-center py-12">
            <h2 className="text-xl font-bold">The requested Stotram was not found.</h2>
            <Link to="/lyrics/stotram-collection" className="mt-4 inline-block text-saffron-900 font-bold hover:underline">
              Return to Stotram Collection
            </Link>
          </div>
        </LyricsLayout>
      );
    }

    // Custom rendering if it's Vishnu Sahasranama or Lalitha Sahasranama (isPaginated is true)
    if (stotram.isPaginated) {
      // Filter names inside the Sahasranama
      const filteredNames = stotram.verses.filter(item => 
        item.sanskrit.toLowerCase().includes(stotramSearch.toLowerCase()) ||
        item.meaning.toLowerCase().includes(stotramSearch.toLowerCase()) ||
        item.number.toString() === stotramSearch
      );

      // Pagination calculation
      const namesPerPage = 100;
      const totalPages = Math.ceil(filteredNames.length / namesPerPage);
      const startIndex = (currentPage - 1) * namesPerPage;
      const paginatedNames = filteredNames.slice(startIndex, startIndex + namesPerPage);

      // Handle jumping to name index
      const handleJump = (e) => {
        e.preventDefault();
        const num = parseInt(jumpToName);
        if (isNaN(num) || num < 1 || num > stotram.verses.length) {
          alert(`Please enter a name number between 1 and ${stotram.verses.length}`);
          return;
        }
        
        // Find which page this name would be on in the unfiltered list
        const pageOfName = Math.ceil(num / namesPerPage);
        setStotramSearch(''); // reset search to show full list
        setCurrentPage(pageOfName);
        
        // Highlight scroll target
        setTimeout(() => {
          const el = document.getElementById(`name-${num}`);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el.classList.add('ring-4', 'ring-gold', 'duration-1000');
            setTimeout(() => el.classList.remove('ring-4', 'ring-gold'), 3000);
          }
        }, 300);
        setJumpToName('');
      };

      const customPaginationPanel = (
        <div className="space-y-4 bg-card-bg border border-border-color p-5 rounded-2xl print:hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Local Search */}
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-text-secondary/50" />
              <input
                type="text"
                placeholder="Search name in Sanskrit / English / Number..."
                value={stotramSearch}
                onChange={(e) => {
                  setStotramSearch(e.target.value);
                  setCurrentPage(1); // Reset page to 1 on search
                }}
                className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-border-color bg-bg-secondary text-text-primary focus:outline-none"
              />
            </div>

            {/* Jump to Name Number */}
            <form onSubmit={handleJump} className="flex items-center space-x-2 shrink-0">
              <span className="text-xs font-bold text-text-secondary">Jump to Name:</span>
              <div className="relative flex items-center max-w-[100px] border border-border-color rounded-lg overflow-hidden bg-bg-secondary">
                <Hash className="absolute left-2 w-3.5 h-3.5 text-text-secondary/50" />
                <input
                  type="number"
                  min="1"
                  max={stotram.verses.length}
                  value={jumpToName}
                  onChange={(e) => setJumpToName(e.target.value)}
                  className="w-full pl-7 pr-2 py-1 bg-transparent text-xs text-text-primary focus:outline-none"
                  placeholder="e.g. 50"
                />
              </div>
              <button type="submit" className="px-3 py-1 bg-saffron-900 text-gold text-xs font-bold rounded-lg hover:bg-saffron-950">
                Go
              </button>
            </form>
          </div>

          {/* Pagination buttons */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center space-x-4 border-t border-border-color/40 pt-4">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="p-1.5 rounded-lg border border-border-color hover:bg-saffron-900/10 disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-bold text-text-secondary">
                Page {currentPage} of {totalPages} (Names {startIndex + 1} - {Math.min(startIndex + namesPerPage, filteredNames.length)})
              </span>
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-lg border border-border-color hover:bg-saffron-900/10 disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      );

      return (
        <LyricsLayout
          title={stotram.title}
          titleHindi={stotram.titleHindi}
          subtitle={`${stotram.deity} Stotram`}
          deity={stotram.deity}
          showBackButton={true}
          backPath="/lyrics/stotram-collection"
          breadcrumbs={[
            { label: 'Stotram Collection', path: '/lyrics/stotram-collection' },
            { label: stotram.title }
          ]}
        >
          <div className="space-y-6">
            {customPaginationPanel}
            
            <LyricsDetailPage
              title={stotram.title}
              titleHindi={stotram.titleHindi}
              deity={stotram.deity}
              // Send only the paginated subset of verses to detail page
              verses={paginatedNames.map(item => ({
                ...item,
                // Assign custom anchor ids for jumping
                anchorId: `name-${item.number}`
              }))}
              significance={stotram.significance}
              occasion={stotram.occasion}
              author={stotram.author}
              progressTrackerKey={`lyrics-stotram-${slug}`}
            />
          </div>
        </LyricsLayout>
      );
    }

    // Normal non-paginated stotram rendering
    return (
      <LyricsLayout
        title={stotram.title}
        titleHindi={stotram.titleHindi}
        subtitle={`${stotram.deity} Stotram`}
        deity={stotram.deity}
        showBackButton={true}
        backPath="/lyrics/stotram-collection"
        breadcrumbs={[
          { label: 'Stotram Collection', path: '/lyrics/stotram-collection' },
          { label: stotram.title }
        ]}
      >
        <LyricsDetailPage
          title={stotram.title}
          titleHindi={stotram.titleHindi}
          deity={stotram.deity}
          verses={stotram.verses}
          significance={stotram.significance}
          occasion={stotram.occasion}
          author={stotram.author}
          progressTrackerKey={`lyrics-stotram-${slug}`}
        />
      </LyricsLayout>
    );
  }

  // Filter & Sort Stotrams for Index View
  const stotramList = Object.values(STOTRAMS);

  const filteredStotrams = stotramList.filter(stotram => {
    const matchesDeity = activeDeityFilter === 'All' || stotram.deity.toLowerCase() === activeDeityFilter.toLowerCase();
    const matchesSearch = stotram.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          stotram.titleHindi?.includes(searchTerm) ||
                          stotram.deity.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDeity && matchesSearch;
  });

  return (
    <LyricsLayout
      title="Stotram Collection"
      titleHindi="स्तोत्रम संग्रह"
      subtitle="Sanskrit Devotional Hymns and Liturgy"
      description="Chant traditional Sanskrit Stotrams and Sahasranamas with paginated text lookups and word-by-word translations."
      deity="Shiva"
      breadcrumbs={[{ label: 'Stotram Collection' }]}
    >
      <div className="space-y-6">
        
        {/* Search & Filter Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-card-bg border border-border-color rounded-2xl shadow-sm">
          {/* Search */}
          <input
            type="text"
            placeholder="Search Stotrams..."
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
          {filteredStotrams.map(stotram => {
            const progress = getReadingProgress('scroll', `lyrics-stotram-${stotram.id}`);
            const hasProgress = progress && progress.scrollPercent > 0;
            return (
              <LyricsCard
                key={stotram.id}
                title={stotram.title}
                titleHindi={stotram.titleHindi}
                type="stotram"
                deity={stotram.deity}
                slug={stotram.id}
                author={stotram.author}
                versesCount={stotram.verses.length}
                significance={stotram.significance}
                resumePath={hasProgress ? `/lyrics/stotram/${stotram.id}` : null}
              />
            );
          })}
        </div>

        {filteredStotrams.length === 0 && (
          <div className="text-center py-12 text-xs text-text-secondary/60">
            No matching Stotrams found.
          </div>
        )}

      </div>
    </LyricsLayout>
  );
}
