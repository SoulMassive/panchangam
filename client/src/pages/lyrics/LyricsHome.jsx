import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Search, Flame, Award, Heart, Sparkles, HelpCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LyricsLayout from '../../components/lyrics/LyricsLayout';
import LyricsSearch from '../../components/lyrics/LyricsSearch';
import { getReadingProgress } from '../../components/lyrics/ReadingProgress';

export default function LyricsHome() {
  const { t } = useTranslation();
  const [recentProgress, setRecentProgress] = useState([]);
  const [favoriteList, setFavoriteList] = useState([]);

  useEffect(() => {
    // Collect reading progress from localStorage keys starting with lyrics-progress-scroll-
    const list = [];
    const favorites = JSON.parse(localStorage.getItem('lyrics-favorites') || '{}');
    
    // Find favorites
    const favs = Object.keys(favorites).filter(key => favorites[key]);
    setFavoriteList(favs);

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith('lyrics-progress-scroll-')) {
        try {
          const data = JSON.parse(localStorage.getItem(key));
          const keyParts = key.split('-');
          const slug = keyParts[keyParts.length - 1];
          const type = keyParts[keyParts.length - 2];
          list.push({
            type,
            slug,
            title: data.title || slug.replace(/-/g, ' '),
            scrollPercent: Math.round(data.scrollPercent || 0),
            timestamp: data.timestamp || 0
          });
        } catch (e) {}
      }
    }
    // Sort by timestamp desc
    list.sort((a, b) => b.timestamp - a.timestamp);
    setRecentProgress(list.slice(0, 3));
  }, []);

  const categories = [
    {
      title: "Aarti Collection",
      titleHindi: "आरती संग्रह",
      desc: "Devotional songs sung with waving lights to worship deities.",
      path: "/lyrics/aarti-collection",
      count: "10 Aartis",
      deity: "Ganesha"
    },
    {
      title: "Chalisa Collection",
      titleHindi: "चालीसा संग्रह",
      desc: "40-verse devotional hymns dedicated to specific deities.",
      path: "/lyrics/chalisa-collection",
      count: "10 Chalisas",
      deity: "Hanuman"
    },
    {
      title: "Stotram Collection",
      titleHindi: "स्तोत्रम संग्रह",
      desc: "Sanskrit hymns or prayers of praise, including Vishnu Sahasranama.",
      path: "/lyrics/stotram-collection",
      count: "10 Stotras",
      deity: "Shiva"
    },
    {
      title: "Ashtakam Collection",
      titleHindi: "अष्टकम संग्रह",
      desc: "8-verse lyrical praises composed in classical Sanskrit meters.",
      path: "/lyrics/ashtakam-collection",
      count: "8 Ashtakams",
      deity: "Krishna"
    },
    {
      title: "Vedic Mantra",
      titleHindi: "वैदिक मंत्र",
      desc: "Sacred chants, planetary mantras, and peace invocations.",
      path: "/lyrics/vedic-mantra",
      count: "11 Mantras",
      deity: "Gayatri"
    },
    {
      title: "Vedic Yantra",
      titleHindi: "वैदिक यंत्र",
      desc: "Sacred geometric diagrams for meditation, energy, and puja rituals.",
      path: "/lyrics/vedic-yantra",
      count: "17 Yantras",
      deity: "Lakshmi"
    },
    {
      title: "Deities Namavali",
      titleHindi: "देवी-देवता नामावली",
      desc: "108 names (Ashtottara Shatanamavali) lists with translation and chanting mode.",
      path: "/lyrics/deities-namavali",
      count: "10 Lists",
      deity: "Shiva"
    },
    {
      title: "Durga Saptashati",
      titleHindi: "दुर्गा सप्तशती",
      desc: "700 verses from Devi Mahatmyam describing the victories of Goddess Durga.",
      path: "/lyrics/durga-saptashati",
      count: "13 Chapters",
      deity: "Durga"
    },
    {
      title: "Sundarkand",
      titleHindi: "सुंदरकांड",
      desc: "Epic 5th chapter of Ramcharitmanas dedicated to Lord Hanuman's heroism.",
      path: "/lyrics/sundarkand",
      count: "60 Dohas",
      deity: "Hanuman"
    },
    {
      title: "Nama Ramayanam",
      titleHindi: "नाम रामायणम्",
      desc: "A beautiful 108-name summary of the entire Ramayana epic in verse.",
      path: "/lyrics/nama-ramayanam",
      count: "108 Names",
      deity: "Rama"
    }
  ];

  return (
    <LyricsLayout
      title="Devotional Lyrics & Invocations"
      titleHindi="भजन, आरती एवं मन्त्र संग्रह"
      subtitle="Aarti, Chalisa, Stotrams, Vedic Mantras, Yantras, and Scriptures"
      description="Access authentic Sanskrit shlokas, Hindi verses, and Awadhi couplets with language translations, print-friendly views, audio recitation support, and Japa counters."
    >
      <div className="space-y-8">
        
        {/* Global Search */}
        <div className="py-4 text-center space-y-3">
          <h2 className="text-xl font-serif font-black text-saffron-900 dark:text-orange-400">
            Find Devotional Hymns / भजन खोजें
          </h2>
          <LyricsSearch />
        </div>

        {/* Resume reading / Recent Progress section */}
        {recentProgress.length > 0 && (
          <div className="bg-[#FFF8E7] dark:bg-[#1E140C] border border-[#F5A623]/20 rounded-3xl p-6 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-saffron-900 dark:text-orange-400 flex items-center space-x-2">
              <Flame className="w-4 h-4 text-orange-500 animate-pulse" />
              <span>Resume Reading / पठन जारी रखें</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recentProgress.map((item, idx) => (
                <Link
                  key={idx}
                  to={`/lyrics/${item.type === 'scroll' ? 'aarti' : item.type}/${item.slug}`}
                  className="bg-card-bg border border-border-color/60 hover:border-saffron-900 p-4 rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-3 group"
                >
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-wider bg-saffron-900/10 text-saffron-900 dark:bg-orange-500/10 dark:text-orange-400 px-2 py-0.5 rounded font-bold">
                      {item.type}
                    </span>
                    <h4 className="text-sm font-bold text-text-primary group-hover:text-saffron-900 transition-colors">
                      {item.title}
                    </h4>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-text-secondary/80">
                      <span>Progress</span>
                      <span>{item.scrollPercent}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-bg-secondary rounded-full overflow-hidden">
                      <div className="h-full bg-saffron-900" style={{ width: `${item.scrollPercent}%` }} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Grid layout for categories */}
        <div className="space-y-4">
          <h2 className="text-xl font-serif font-black text-saffron-900 dark:text-orange-400 border-b border-border-color pb-2">
            Explore Collections / भक्ति संग्रह
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, idx) => (
              <Link
                key={idx}
                to={cat.path}
                className="relative group bg-card-bg border border-[#F5A623] hover:border-[#8B1A00] rounded-2xl p-5 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black bg-saffron-900/10 text-saffron-900 dark:bg-orange-500/10 dark:text-orange-400 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {cat.count}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-devanagari text-text-secondary/70 font-bold block">
                      {cat.titleHindi}
                    </span>
                    <h3 className="text-lg font-serif font-black text-text-primary group-hover:text-saffron-900 transition-colors">
                      {cat.title}
                    </h3>
                  </div>
                  <p className="text-xs text-text-secondary/80 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-border-color/60 flex items-center justify-between text-xs font-bold text-saffron-900">
                  <span>Explore</span>
                  <Award className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Favorite list */}
        {favoriteList.length > 0 && (
          <div className="p-6 bg-card-bg border border-border-color rounded-3xl space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-saffron-900 dark:text-orange-400 flex items-center space-x-2">
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
              <span>Your Bookmarked Favorites ({favoriteList.length})</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {favoriteList.map((item, idx) => (
                <span 
                  key={idx} 
                  className="px-3 py-1.5 rounded-xl bg-bg-secondary border border-border-color text-xs text-text-primary font-bold shadow-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

      </div>
    </LyricsLayout>
  );
}
