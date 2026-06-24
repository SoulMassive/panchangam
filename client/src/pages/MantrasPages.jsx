import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { usePanchang } from '../context/PanchangContext';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

const categoryMantras = {
  ganesh: [
    { title: "Vakratunda Mahakaya", text: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥", translit: "Vakratunda Mahakaya Suryakoti Samaprabha, Nirvighnam Kuru Me Deva Sarva Karyeshu Sarvada", translation: "O Lord with the curved trunk and massive body, brilliant as millions of suns, please make all my endeavors free from obstacles, always." },
    { title: "Ganesha Gayatri", text: "ॐ एकदन्ताय विद्महे वक्रतुण्डाय धीमहि तन्नो दन्ती प्रचोदयात्॥", translit: "Om Ekadantaya Vidmahe Vakratundaya Dhimahi, Tanno Danti Prachodayat", translation: "We pray to the one-toothed Lord Ganesha, who has a curved trunk. May he guide our minds toward enlightenment." }
  ],
  shiva: [
    { title: "Maha Mrityunjaya Mantra", text: "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्। उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय माऽमृतात्॥", translit: "Om Tryambakam Yajamahe Sugandhim Pushti-Vardhanam Urvarukam-Iva Bandhanan Mrityor-Mukshiya Ma-Amritat", translation: "We worship the three-eyed Lord Shiva who is fragrant and nourishes all. May he liberate us from the bondage of death and lead to immortality." },
    { title: "Shiva Panchakshara Stotra", text: "नमः शिवाय॥", translit: "Namah Shivaya", translation: "Salutations to Lord Shiva, the auspicious one." }
  ],
  durga: [
    { title: "Devi Stuti", text: "या देवी सर्वभूतेषु शक्तिरूपेण संस्थिता। नमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः॥", translit: "Ya Devi Sarvabhuteshu Shakti-Rupena Samsthita, Namastasyai Namastasyai Namastasyai Namo Namah", translation: "To the Goddess who resides in all beings in the form of divine power, salutations to her, salutations again and again." },
    { title: "Mangala Mantra", text: "सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके। शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते॥", translit: "Sarva Mangala Mangalye Shive Sarvartha Sadhike, Sharanye Tryambake Gauri Narayani Namostute", translation: "Salutations to Goddess Narayani, who is the source of all auspiciousness, the auspicious consort of Shiva, who fulfills all desires." }
  ]
};

export default function MantrasPages() {
  const { category } = useParams();
  const { language } = usePanchang();
  const [playingIdx, setPlayingIdx] = useState(null);

  const activeCategory = category?.toLowerCase();
  const list = categoryMantras[activeCategory] || categoryMantras.ganesh;

  const playMantra = (text, index) => {
    if ('speechSynthesis' in window) {
      if (playingIdx === index) {
        window.speechSynthesis.cancel();
        setPlayingIdx(null);
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const hiVoice = voices.find(v => v.lang.includes('hi') || v.lang.includes('IN'));
      if (hiVoice) utterance.voice = hiVoice;
      utterance.rate = 0.75;
      utterance.pitch = 0.95;
      utterance.onend = () => setPlayingIdx(null);
      window.speechSynthesis.speak(utterance);
      setPlayingIdx(index);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6 font-sans">
      
      <Link to="/" className="text-xs font-bold text-saffron-900 hover:underline">
        ← Back to Almanac
      </Link>

      <div className="border-b border-border-color/30 pb-4">
        <h2 className="text-xl font-serif font-black text-text-primary capitalize">
          {category || 'Ganesh'} Mantras & Chants
        </h2>
        <p className="text-xs text-text-secondary mt-1">
          Recite or play the peaceful audio chanting of these powerful Sanskrit mantras.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {list.map((m, idx) => (
          <div 
            key={idx}
            className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex justify-between items-center border-b border-border-color/20 pb-2">
                <h4 className="font-serif font-bold text-sm text-saffron-900">{m.title}</h4>
                <button
                  onClick={() => playMantra(m.text, idx)}
                  className="p-1.5 rounded-full bg-saffron-900/10 text-saffron-900 hover:bg-saffron-900/20"
                >
                  {playingIdx === idx ? <VolumeX className="w-4 h-4 text-rose-700 animate-pulse" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-sm font-bold text-text-primary leading-normal text-center font-serif py-2 select-all">
                {m.text}
              </p>
              <p className="text-[10px] text-text-secondary italic">
                Transliteration: {m.translit}
              </p>
            </div>
            <div className="border-t border-border-color/20 pt-2 text-[10px] text-text-secondary/70">
              Meaning: {m.translation}
            </div>
          </div>
        ))}
      </div>

      {/* Footer navigation */}
      <div className="space-y-3 pt-6 border-t border-border-color/30">
        <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider">Explore categories</h4>
        <div className="flex space-x-2">
          {Object.keys(categoryMantras).map(key => (
            <Link
              key={key}
              to={`/mantras/${key}`}
              className={`px-4 py-2 rounded-xl border text-center text-xs font-bold hover:bg-saffron-900/10 transition-colors capitalize ${activeCategory === key ? 'bg-saffron-900/10 border-saffron-900 text-saffron-900' : 'bg-card-bg border-border-color text-text-primary'}`}
            >
              {key}
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}
