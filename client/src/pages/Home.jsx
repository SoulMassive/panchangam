import React, { useState, useEffect } from 'react';
import { usePanchang } from '../context/PanchangContext';
import { getDailyPanchang } from '../utils/calculations/panchangCalc';
import { getUpcomingFestivals } from '../utils/festivalDB';
import { useTranslation } from 'react-i18next';
import { Sparkles, Calendar, Moon, Sun, ShieldAlert, Award, Volume2, VolumeX, Eye } from 'lucide-react';

// Components
import DailyPanchangView from '../components/panchang/DailyPanchangView';
import ChoghadiyaTable from '../components/muhurat/ChoghadiyaTable';
import HoraTable from '../components/muhurat/HoraTable';
import PlanetTable from '../components/astronomy/PlanetTable';
import PlanetWheel from '../components/astronomy/PlanetWheel';
import MuhuratFinder from '../components/muhurat/MuhuratFinder';
import HoroscopeCard from '../components/horoscope/HoroscopeCard';
import CalendarGrid from '../components/calendar/CalendarGrid';
import { FestivalsList, UpcomingFestivalsStrip } from '../components/festivals/FestivalCard';

// Deities Grid Data
const deities = [
  { name: "Ganesha", nameHi: "श्री गणेश", day: "Wednesday", dayHi: "बुधवार", mantra: "Om Gan Ganapataye Namah", mantraHi: "ॐ गं गणपतये नमः", color: "from-orange-500/10 to-red-500/10" },
  { name: "Shiva", nameHi: "भगवान शिव", day: "Monday", dayHi: "सोमवार", mantra: "Om Namah Shivaya", mantraHi: "ॐ नमः शिवाय", color: "from-sky-500/10 to-indigo-500/10" },
  { name: "Durga", nameHi: "मां दुर्गा", day: "Friday", dayHi: "शुक्रवार", mantra: "Om Dum Durgayei Namaha", mantraHi: "ॐ दुं दुर्गायै नमः", color: "from-rose-500/10 to-red-600/10" },
  { name: "Vishnu", nameHi: "भगवान विष्णु", day: "Thursday", dayHi: "गुरुवार", mantra: "Om Namo Bhagavate Vasudevaya", mantraHi: "ॐ नमो भगवते वासुदेवाय", color: "from-yellow-500/10 to-amber-500/10" },
  { name: "Lakshmi", nameHi: "मां लक्ष्मी", day: "Friday", dayHi: "शुक्रवार", mantra: "Om Shreem Mahalakshmaye Namaha", mantraHi: "ॐ श्रीं महालक्ष्म्यै नमः", color: "from-pink-500/10 to-rose-500/10" },
  { name: "Hanuman", nameHi: "हनुमान जी", day: "Tuesday", dayHi: "मंगलवार", mantra: "Om Ham Hanumate Namah", mantraHi: "ॐ हं हनुमते नमः", color: "from-orange-600/10 to-amber-600/10" }
];

// Mantras list with text-to-speech support
const mantras = [
  { title: "Gayatri Mantra", text: "ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्।", translit: "Om Bhur Bhuvah Svah Tat Savitur Varenyam Bhargo Devasya Dhimahi Dhiyo Yo Nah Prachodayat", translation: "May the supreme light of the solar sun illuminate our intellect." },
  { title: "Maha Mrityunjaya Mantra", text: "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्। उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय माऽमृतात्॥", translit: "Om Tryambakam Yajamahe Sugandhim Pushti-Vardhanam Urvarukam-Iva Bandhanan Mrityor-Mukshiya Ma-Amritat", translation: "We worship the three-eyed Lord Shiva who nourishes all beings. May he liberate us from death and lead to immortality." },
  { title: "Shanti Mantra", text: "ॐ सह नाववतु। सह नौ भुनक्तु। सह वीर्यं करवावहै। तेजस्वि नावधीतमस्तु मा विद्विषावहै॥", translit: "Om Saha Navavatu Saha Nau Bhunaktu Saha Veeryam Karavavahai Tejasvi Navadheetamastu Ma Vidvishavahai", translation: "May the Lord protect us together. May He nourish us together. May we work together with great energy." }
];

// Eclipses dataset
const eclipses = [
  { type: "Total Solar Eclipse", date: "August 12, 2026", time: "17:42 UTC", visibility: "Arctic, Greenland, Iceland, Spain", sutak: "Starts 12 hours before eclipse", active: true },
  { type: "Penumbral Lunar Eclipse", date: "August 28, 2026", time: "04:18 UTC", visibility: "Americas, Europe, Africa", sutak: "Starts 9 hours before eclipse", active: false }
];

export default function Home() {
  const { selectedCity, language } = usePanchang();
  const { t } = useTranslation();

  const [date, setDate] = useState(new Date());
  const [panchangData, setPanchangData] = useState(null);
  const [upcomingFestivals, setUpcomingFestivals] = useState([]);
  const [playingMantraIdx, setPlayingMantraIdx] = useState(null);

  // Recalculate Panchang on mount and setting updates
  useEffect(() => {
    const lat = selectedCity.lat;
    const lng = selectedCity.lng;
    const tzOffset = 5.5; // default IST offset
    
    const data = getDailyPanchang(date, lat, lng, tzOffset);
    setPanchangData(data);
    
    const fests = getUpcomingFestivals(date, lat, lng, tzOffset, 7);
    setUpcomingFestivals(fests);
  }, [date, selectedCity]);

  // Text-To-Speech Chanting Player
  const playMantra = (mantraText, index) => {
    if ('speechSynthesis' in window) {
      if (playingMantraIdx === index) {
        window.speechSynthesis.cancel();
        setPlayingMantraIdx(null);
        return;
      }
      
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(mantraText);
      // Attempt to load Hindi voice for Sanskrit chanting
      const voices = window.speechSynthesis.getVoices();
      const hiVoice = voices.find(voice => voice.lang.includes('hi') || voice.lang.includes('IN'));
      if (hiVoice) {
        utterance.voice = hiVoice;
      }
      utterance.rate = 0.75; // slower, peaceful pace
      utterance.pitch = 0.9;
      
      utterance.onend = () => {
        setPlayingMantraIdx(null);
      };
      
      window.speechSynthesis.speak(utterance);
      setPlayingMantraIdx(index);
    } else {
      alert("Text-to-speech is not supported on this browser.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10 font-sans">
      
      {/* SECTION 1 - Today's Panchang (Hero Section) */}
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h1 className="text-xl sm:text-2xl font-serif font-black text-text-primary flex items-center gap-1.5">
            <Sparkles className="w-5 h-5 text-saffron-900 animate-pulse" />
            <span>Almanac Portal / पंचांग</span>
          </h1>
          {/* Quick Date Selector */}
          <input
            type="date"
            value={date.toISOString().split('T')[0]}
            onChange={(e) => setDate(new Date(e.target.value))}
            className="p-2 rounded-xl border border-border-color bg-card-bg text-text-primary text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-saffron-900"
          />
        </div>
        <DailyPanchangView panchangData={panchangData} />
      </section>

      {/* SECTION 4 - Upcoming Festivals Widget Banner */}
      <section>
        <UpcomingFestivalsStrip festivalsList={upcomingFestivals} />
      </section>

      {/* Grid: Columns split for calendars and listings */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Calendar Grid, Muhurats, Horoscope */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* SECTION 5 - Hindu Calendar (Monthly View) */}
          <section className="space-y-4">
            <h2 className="text-lg font-serif font-bold text-text-primary border-b border-border-color/30 pb-2">
              Monthly Almanac grid
            </h2>
            <CalendarGrid />
          </section>

          {/* SECTION 6 - Muhurat Finder */}
          <section className="space-y-4">
            <h2 className="text-lg font-serif font-bold text-text-primary border-b border-border-color/30 pb-2">
              Muhurat Resolver
            </h2>
            <MuhuratFinder />
          </section>

          {/* SECTION 7 - Horoscope Section */}
          <section className="space-y-4">
            <h2 className="text-lg font-serif font-bold text-text-primary border-b border-border-color/30 pb-2">
              Zodiac Forecasts (Rashifal)
            </h2>
            <HoroscopeCard />
          </section>
        </div>

        {/* Right 1 Column: Festivals sidebar, Eclipses, Planets transits */}
        <div className="space-y-10">
          
          {/* SECTION 3 - Today's Festivals & Vrats */}
          <section>
            <FestivalsList festivalsList={upcomingFestivals} />
          </section>

          {/* SECTION 9 - Planetary Positions transit wheel */}
          <section className="space-y-4">
            <h2 className="text-lg font-serif font-bold text-text-primary border-b border-border-color/30 pb-2">
              Navagraha Transits
            </h2>
            {panchangData && <PlanetWheel planets={panchangData.planets} />}
            {panchangData && <PlanetTable planets={panchangData.planets} />}
          </section>

          {/* SECTION 11 - Eclipses */}
          <section className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center space-x-2 text-rose-800 border-b border-border-color/30 pb-3">
              <ShieldAlert className="w-5 h-5" />
              <h3 className="font-serif font-bold text-base">Eclipses & Sutak</h3>
            </div>
            <div className="space-y-4 divide-y divide-border-color/20">
              {eclipses.map((e, idx) => (
                <div key={idx} className="pt-3 first:pt-0 space-y-1 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-text-primary">{e.type}</span>
                    <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${e.active ? 'bg-red-500 text-white' : 'bg-stone-300 text-text-secondary'}`}>
                      {e.active ? 'Upcoming' : 'Concluded'}
                    </span>
                  </div>
                  <div className="text-[11px] text-text-secondary space-y-0.5">
                    <p>Date: {e.date} at {e.time}</p>
                    <p>Visibility: {e.visibility}</p>
                    <p className="font-semibold text-rose-800">Sutak Period: {e.sutak}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* SECTION 2 - Choghadiya (Today) */}
      <section className="space-y-4">
        <h2 className="text-lg font-serif font-bold text-text-primary border-b border-border-color/30 pb-2">
          Choghadiya Timings
        </h2>
        {panchangData && (
          <ChoghadiyaTable 
            sunrise={panchangData.sunrise} 
            sunset={panchangData.sunset} 
            weekday={panchangData.weekday} 
          />
        )}
      </section>

      {/* SECTION 10 - Today's Hora */}
      <section className="space-y-4">
        <h2 className="text-lg font-serif font-bold text-text-primary border-b border-border-color/30 pb-2">
          Planetary Horas
        </h2>
        {panchangData && (
          <HoraTable 
            sunrise={panchangData.sunrise} 
            sunset={panchangData.sunset} 
            weekday={panchangData.weekday} 
          />
        )}
      </section>

      {/* SECTION 12 - Gods & Goddess Section */}
      <section className="space-y-4">
        <h2 className="text-lg font-serif font-bold text-text-primary border-b border-border-color/30 pb-2">
          Deities & Worship Guide
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {deities.map((d, idx) => (
            <div 
              key={idx}
              className={`rounded-2xl border border-border-color/40 p-4 bg-gradient-to-br ${d.color} flex flex-col justify-between items-center text-center shadow-xs transition-all hover:scale-102 cursor-pointer h-36`}
            >
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-saffron-900 font-serif">
                  {language === 'hi' ? d.nameHi : d.name}
                </h4>
                <p className="text-[9px] text-text-secondary/70 uppercase font-black">
                  Day: {language === 'hi' ? d.dayHi : d.day}
                </p>
              </div>
              <div className="w-full border-t border-black/5 pt-2">
                <span className="text-[9px] block text-text-secondary font-medium tracking-tight truncate">
                  Mantra: {language === 'hi' ? d.mantraHi : d.mantra}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 13 - Mantras & Remedies */}
      <section className="space-y-4">
        <h2 className="text-lg font-serif font-bold text-text-primary border-b border-border-color/30 pb-2">
          Remedies & Vedic Chanting
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mantras.map((m, idx) => (
            <div 
              key={idx}
              className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <h4 className="font-serif font-bold text-sm text-saffron-900">{m.title}</h4>
                  <button 
                    onClick={() => playMantra(m.text, idx)}
                    className="p-1.5 rounded-full bg-saffron-900/10 text-saffron-900 hover:bg-saffron-900/20"
                    title="Chant Mantra"
                  >
                    {playingMantraIdx === idx ? <VolumeX className="w-4 h-4 text-rose-700 animate-pulse" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-xs font-bold text-text-primary leading-relaxed text-center font-serif py-2 select-all">
                  {m.text}
                </p>
                <p className="text-[10px] text-text-secondary leading-relaxed italic">
                  Transliteration: {m.translit}
                </p>
              </div>
              <div className="border-t border-border-color/30 pt-2 text-[10px] text-text-secondary/70">
                Meaning: {m.translation}
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
