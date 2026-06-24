import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { BookOpen, Menu, Sparkles, Clock, List, Flame } from 'lucide-react';
import LyricsLayout from '../../components/lyrics/LyricsLayout';
import LyricsDetailPage from '../../components/lyrics/LyricsDetailPage';
import { SAPTASHATI_CHAPTERS } from '../../data/lyrics';

export default function DurgaSaptashati() {
  const { chapterNumber } = useParams();
  const navigate = useNavigate();
  
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [lastReadChapter, setLastReadChapter] = useState(null);

  // Load last read chapter from localStorage
  useEffect(() => {
    const lastCh = localStorage.getItem('durga-saptashati-last-chapter');
    if (lastCh) {
      setLastReadChapter(parseInt(lastCh));
    }
  }, [chapterNumber]);

  // Update last read chapter on entry
  useEffect(() => {
    if (chapterNumber) {
      localStorage.setItem('durga-saptashati-last-chapter', chapterNumber);
    }
  }, [chapterNumber]);

  const chaptersMeta = [
    { num: 1, title: "Ch 1: Madhu-Kaitabha Vadha", desc: "Slaying of Madhu and Kaitabha.", estTime: "10 mins" },
    { num: 2, title: "Ch 2: Mahishasura Sena Vadha", desc: "Slaughter of Mahishasura's armies.", estTime: "12 mins" },
    { num: 3, title: "Ch 3: Mahishasura Vadha", desc: "Slaying of Mahishasura.", estTime: "10 mins" },
    { num: 4, title: "Ch 4: Shakra-di-Stuti", desc: "Indra's praise to Goddess Durga.", estTime: "8 mins" },
    { num: 5, title: "Ch 5: Devi's Conversation", desc: "Devi's dialogue with messengers.", estTime: "15 mins" },
    { num: 6, title: "Ch 6: Dhumralochana Vadha", desc: "Slaying of Dhumralochana.", estTime: "7 mins" },
    { num: 7, title: "Ch 7: Chanda-Munda Vadha", desc: "Slaying of Chanda and Munda.", estTime: "8 mins" },
    { num: 8, title: "Ch 8: Rakta-Bija Vadha", desc: "Slaying of Rakta-Bija.", estTime: "12 mins" },
    { num: 9, title: "Ch 9: Nishumbha Vadha", desc: "Slaying of Nishumbha.", estTime: "10 mins" },
    { num: 10, title: "Ch 10: Shumbha Vadha", desc: "Slaying of Shumbha.", estTime: "10 mins" },
    { num: 11, title: "Ch 11: Narayani Stuti", desc: "Praise of Narayani (Devi).", estTime: "10 mins" },
    { num: 12, title: "Ch 12: Phalashruti", desc: "Merits of reciting the text.", estTime: "6 mins" },
    { num: 13, title: "Ch 13: Suratha-Vaishya", desc: "King Suratha and Merchant blessings.", estTime: "5 mins" }
  ];

  // Navigation sidebar component
  const sidebar = (
    <div className="bg-card-bg border border-border-color rounded-2xl p-4 space-y-4">
      <h3 className="text-xs font-black uppercase tracking-wider text-saffron-900 border-b border-border-color pb-2 flex items-center space-x-1.5">
        <List className="w-4 h-4" />
        <span>Chapters / अध्याय</span>
      </h3>
      <div className="flex flex-col space-y-1">
        {chaptersMeta.map((ch) => {
          const isActive = parseInt(chapterNumber) === ch.num;
          return (
            <Link
              key={ch.num}
              to={`/lyrics/durga-saptashati/chapter/${ch.num}`}
              onClick={() => setMobileSidebarOpen(false)}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all text-left flex justify-between items-center ${
                isActive
                  ? 'bg-gradient-to-r from-saffron-900 to-amber-700 text-gold shadow-md'
                  : 'text-text-secondary hover:bg-saffron-900/5'
              }`}
            >
              <span>{ch.title}</span>
              <span className={`text-[9px] px-1.5 py-0.5 rounded ${isActive ? 'bg-white/20 text-white' : 'bg-bg-secondary text-text-secondary/50'}`}>
                {ch.estTime}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );

  // If chapterNumber is set, show specific chapter details
  if (chapterNumber) {
    const chapterData = SAPTASHATI_CHAPTERS[chapterNumber];
    if (!chapterData) {
      return (
        <LyricsLayout title="Chapter Not Found" deity="Durga">
          <div className="text-center py-12">
            <h2 className="text-xl font-bold">The requested chapter was not found.</h2>
            <Link to="/lyrics/durga-saptashati" className="text-saffron-900 font-bold hover:underline">
              Return to Durga Saptashati Overview
            </Link>
          </div>
        </LyricsLayout>
      );
    }

    const currentChMeta = chaptersMeta.find(c => c.num === parseInt(chapterNumber));

    return (
      <LyricsLayout
        title={chapterData.title}
        titleHindi={chapterData.titleHindi}
        subtitle="Devi Mahatmyam"
        deity="Durga"
        showBackButton={true}
        backPath="/lyrics/durga-saptashati"
        breadcrumbs={[
          { label: 'Durga Saptashati', path: '/lyrics/durga-saptashati' },
          { label: `Chapter ${chapterNumber}` }
        ]}
      >
        <div className="space-y-6">
          {/* Mobile Sidebar Toggle */}
          <div className="lg:hidden flex justify-between items-center bg-card-bg border border-border-color p-3 rounded-xl print:hidden">
            <span className="text-xs font-bold text-text-secondary">Navigate Chapters:</span>
            <button
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              className="p-2 rounded-lg bg-bg-secondary border border-border-color text-text-primary"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Sidebar drawer */}
          {mobileSidebarOpen && (
            <div className="lg:hidden bg-card-bg border border-border-color p-4 rounded-xl print:hidden">
              {sidebar}
            </div>
          )}

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Sticky Sidebar on Desktop */}
            <div className="hidden lg:block w-1/4 shrink-0 self-start sticky top-24">
              {sidebar}
            </div>

            {/* Main Chapter Content */}
            <div className="flex-1">
              <LyricsDetailPage
                title={chapterData.title}
                titleHindi={chapterData.titleHindi}
                deity="Durga"
                verses={chapterData.verses}
                significance={currentChMeta?.desc}
                progressTrackerKey={`lyrics-saptashati-ch-${chapterNumber}`}
                estimatedTime={currentChMeta?.estTime}
              />
            </div>
          </div>
        </div>
      </LyricsLayout>
    );
  }

  // Saptashati Main Index Page
  return (
    <LyricsLayout
      title="Durga Saptashati"
      titleHindi="दुर्गा सप्तशती (देवी महात्म्यम्)"
      subtitle="Complete 700-verse Scripture of Goddess Durga"
      description="The Durga Saptashati (also known as Devi Mahatmyam or Chandi Path) is a prominent scripture describing the victories of Goddess Durga over negative forces, signifying the triumph of good over evil."
      deity="Durga"
      breadcrumbs={[{ label: 'Durga Saptashati' }]}
    >
      <div className="space-y-8">
        
        {/* Banner with Resume Button */}
        {lastReadChapter && (
          <div className="bg-[#FFF8E7] dark:bg-[#1E140C] border border-[#F5A623]/30 rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <Flame className="w-5 h-5 text-orange-500 animate-pulse" />
              <div>
                <h3 className="text-sm font-bold text-text-primary">Resume Reading / पाठ जारी रखें</h3>
                <p className="text-xs text-text-secondary">
                  Last read chapter: {chaptersMeta.find(c => c.num === lastReadChapter)?.title || `Chapter ${lastReadChapter}`}
                </p>
              </div>
            </div>
            <Link
              to={`/lyrics/durga-saptashati/chapter/${lastReadChapter}`}
              className="inline-flex items-center space-x-1.5 px-6 py-2 rounded-full bg-gradient-to-r from-saffron-900 to-amber-700 text-gold text-xs font-bold shadow-md hover:shadow-lg transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Resume Chapter {lastReadChapter}</span>
            </Link>
          </div>
        )}

        {/* Chapters Grid */}
        <div className="space-y-4">
          <h2 className="text-lg font-serif font-black text-saffron-900 dark:text-orange-400 border-b border-border-color pb-2">
            Thirteen Chapters of Chandi Path / तेरह अध्याय
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chaptersMeta.map((ch) => (
              <div
                key={ch.num}
                className="bg-card-bg border border-border-color hover:border-[#F5A623] rounded-2xl p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-200"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] text-text-secondary/60">
                    <span className="font-bold uppercase tracking-wider">Chapter {ch.num}</span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-saffron-900" />
                      <span>{ch.estTime}</span>
                    </span>
                  </div>
                  
                  <h3 className="text-base font-serif font-black text-text-primary">
                    {ch.title}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {ch.desc}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-border-color/40 flex justify-end">
                  <Link
                    to={`/lyrics/durga-saptashati/chapter/${ch.num}`}
                    className="inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-saffron-900 to-amber-700 text-gold text-xs font-bold shadow-md"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Read Chapter</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </LyricsLayout>
  );
}
