import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Bookmark, Clock, ArrowRight, HelpCircle } from 'lucide-react';
import LyricsLayout from '../../components/lyrics/LyricsLayout';
import LyricsDetailPage from '../../components/lyrics/LyricsDetailPage';
import { SUNDARKAND } from '../../data/lyrics';

export default function Sundarkand() {
  const { t } = useTranslation();
  const [jumpDoha, setJumpDoha] = useState('');

  // Extract all Dohas to populate the dropdown selector
  const dohasList = SUNDARKAND.verses
    .filter(v => v.type === 'doha')
    .map(v => v.number);

  const handleJumpToDoha = (dohaNum) => {
    if (!dohaNum) return;
    setJumpDoha(dohaNum);
    
    setTimeout(() => {
      const element = document.getElementById(`verse-block-${dohaNum}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        element.classList.add('ring-4', 'ring-[#F5A623]', 'duration-1000');
        setTimeout(() => element.classList.remove('ring-4', 'ring-[#F5A623]'), 3000);
      }
    }, 200);
  };

  return (
    <LyricsLayout
      title={SUNDARKAND.title}
      titleHindi={SUNDARKAND.titleHindi}
      subtitle="Ramcharitmanas — Book V"
      deity={SUNDARKAND.deity}
      breadcrumbs={[{ label: 'Sundarkand' }]}
    >
      <div className="space-y-6">
        
        {/* Doha Selector & Details Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-card-bg border border-border-color rounded-2xl shadow-sm print:hidden">
          
          {/* Jump to Doha */}
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-text-secondary">Jump to Doha:</span>
            <select
              value={jumpDoha}
              onChange={(e) => handleJumpToDoha(e.target.value)}
              className="bg-bg-secondary border border-border-color rounded-lg px-3 py-1.5 text-xs text-text-primary focus:outline-none font-bold"
            >
              <option value="">-- Select Doha --</option>
              {dohasList.map(num => (
                <option key={num} value={num}>Doha {num}</option>
              ))}
            </select>
          </div>

          {/* Stats */}
          <div className="flex items-center space-x-4 text-xs font-bold text-text-secondary">
            <span className="flex items-center space-x-1.5">
              <Clock className="w-4 h-4 text-saffron-900" />
              <span>Est. completion: {SUNDARKAND.occasion ? '45-60 mins' : '30 mins'}</span>
            </span>
            <span className="bg-[#FFF8E7] dark:bg-[#251A10] border border-[#F5A623]/20 px-3 py-1 rounded-lg text-[#8B1A00] dark:text-orange-400">
              Total: {SUNDARKAND.verses.length} Sections
            </span>
          </div>
        </div>

        {/* Core Lyrics Detail View */}
        <div className="space-y-4">
          <LyricsDetailPage
            title={SUNDARKAND.title}
            titleHindi={SUNDARKAND.titleHindi}
            deity={SUNDARKAND.deity}
            // Map verses to automatically include anchor IDs for scrolling
            verses={SUNDARKAND.verses.map(v => ({
              ...v,
              anchorId: `verse-block-${v.number}`
            }))}
            significance={SUNDARKAND.significance}
            occasion={SUNDARKAND.occasion}
            author={SUNDARKAND.author}
            progressTrackerKey="lyrics-sundarkand"
          />
        </div>

      </div>
    </LyricsLayout>
  );
}
