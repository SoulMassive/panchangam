import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { usePanchang } from '../context/PanchangContext';
import { getFestivalsForYear, getEkadashiDates } from '../utils/calculations/festivals';
import { getDailyPanchang } from '../utils/calculations/panchangCalc';
import { cities, searchCities } from '../utils/cityData';

// Shared Components
import CalendarGrid from '../components/calendar/CalendarGrid';
import YearCalendar from '../components/calendar/YearCalendar';
import FestivalSidebar from '../components/calendar/FestivalSidebar';
import CalendarLegend from '../components/calendar/CalendarLegend';
import DateConverter from '../components/calendar/DateConverter';
import CountdownWidget from '../components/calendar/CountdownWidget';
import FestivalList from '../components/calendar/FestivalList';
import MonthNavigator from '../components/calendar/MonthNavigator';
import ShareBar from '../components/calendar/ShareBar';

import { Search, MapPin, Globe, Sparkles, BookOpen, Clock, Printer } from 'lucide-react';

export default function RegionalCalendar() {
  const { calendarType } = useParams();
  const { selectedCity, setSelectedCity, language, setLanguage } = usePanchang();
  
  // Date State
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth());
  const [viewMode, setViewMode] = useState('month'); // 'month' or 'year'
  
  // Search City State
  const [citySearch, setCitySearch] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showCityDropdown, setShowCityDropdown] = useState(false);

  // Compile all festivals for the Gregorian year
  const yearFestivals = getFestivalsForYear(year, selectedCity.lat, selectedCity.lng);
  
  // Language configuration
  const handleLangToggle = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  // Search cities handler
  const handleCitySearchChange = (e) => {
    const q = e.target.value;
    setCitySearch(q);
    if (q.trim()) {
      setSearchResults(searchCities(q));
      setShowCityDropdown(true);
    } else {
      setSearchResults([]);
      setShowCityDropdown(false);
    }
  };

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setCitySearch('');
    setShowCityDropdown(false);
  };

  // Get Calendar Config based on system type
  const getCalendarConfig = () => {
    switch (calendarType) {
      case 'hindu':
        return {
          title: 'Hindu Calendar',
          titleHi: 'हिन्दू कैलेंडर',
          system: 'hindu',
          description: 'The main Hindu lunisolar calendar displaying tithis, lunar months (Amanta & Purnimanta), and nakshatras.',
          faqs: [
            { q: 'What is the difference between Amanta and Purnimanta?', a: 'Amanta calendars end their lunar month on Amavasya (new moon), popular in South/West India. Purnimanta calendars end their month on Purnima (full moon), popular in North India.' },
            { q: 'How is Adhik Maas calculated?', a: 'An Adhik Maas (leap month) is added to the lunar calendar roughly every 32.5 months to realign it with the solar cycle.' }
          ]
        };
      case 'indian':
        return {
          title: 'Indian National Calendar',
          titleHi: 'भारतीय राष्ट्रीय कैलेंडर',
          system: 'indian',
          description: 'Official Indian government civil calendar based on the historical Saka Era.',
          faqs: [
            { q: 'When does the Saka year start?', a: 'The Saka month of Chaitra begins on March 22 (or March 21 in a leap year).' },
            { q: 'What is the Saka era?', a: 'It was introduced in 78 CE. To find the Saka year, subtract 78 from the Gregorian year (after March 22).' }
          ]
        };
      case 'tamil':
        return {
          title: 'Tamil Calendar',
          titleHi: 'தமிழ் காலண்டர் (தமிழர் நாள்காட்டி)',
          system: 'tamil',
          description: 'Solar calendar used in Tamil Nadu, based on the sun transit through the zodiac.',
          faqs: [
            { q: 'What is Puthandu?', a: 'Puthandu is the Tamil New Year, which begins on Chithirai 1 (around April 14).' },
            { q: 'What are the 60-year Tamil cycles?', a: 'Tamil years repeat in a 60-year Jovian cycle, with each year having a unique name (e.g. Krodhi, Visvavasu).' }
          ]
        };
      case 'malayalam':
        return {
          title: 'Malayalam Calendar',
          titleHi: 'മലയാളം കലണ്ടർ (കൊല്ലവർഷം)',
          system: 'malayalam',
          description: 'Solar calendar of Kerala, tracing the Kollavarsham era beginning in 825 CE.',
          faqs: [
            { q: 'What is Kollavarsham?', a: 'It is the solar calendar era of Kerala. Chingam is the first month of the year.' },
            { q: 'When is Vishu celebrated?', a: 'Vishu is celebrated on Medam 1, representing the solar transit into Aries (Vishu Kani).' }
          ]
        };
      case 'sankranti':
        return {
          title: 'Sankranti Calendar',
          titleHi: 'संक्रांति कैलेंडर',
          system: 'hindu',
          description: 'Tracks the exact moments and auspicious periods (Punya Kaal) when the Sun enters each zodiac sign.',
          faqs: [
            { q: 'What is Punya Kaal?', a: 'The holy window during solar transit where bathing, charity, and prayers yield multi-fold spiritual merits.' },
            { q: 'Why is Makar Sankranti celebrated on fixed dates?', a: 'Makar Sankranti marks the sun’s entry into sidereal Capricorn, which aligns closely with January 14 or 15.' }
          ]
        };
      case 'diwali':
        return {
          title: 'Diwali Calendar',
          titleHi: 'दीपावली कैलेंडर',
          system: 'hindu',
          description: 'Detailed calendar for the 5-day festival of lights, tracking Dhanteras, Chhoti Diwali, Lakshmi Puja, Govardhan Puja, and Bhai Dooj.',
          faqs: [
            { q: 'How is the date of Diwali decided?', a: 'Diwali (Lakshmi Puja) falls on the Amavasya (new moon) of Kartik month.' },
            { q: 'What is Pradosh Kaal?', a: 'A period of 2 hours and 24 minutes after sunset. Performing Lakshmi Puja during Pradosh Kaal is highly auspicious.' }
          ]
        };
      case 'durga-puja':
        return {
          title: 'Durga Puja Calendar',
          titleHi: 'दुर्गा पूजा कैलेंडर',
          system: 'hindu',
          description: 'Comprehensive calendar for Durga Puja and Shardiya Navratri, detailing all puja times, Bilva Nimantran, and Sandhi Puja.',
          faqs: [
            { q: 'What is Sandhi Puja?', a: 'The junction period comprising the last 24 minutes of Ashtami and the first 24 minutes of Navami. It marks the moment Devi Chamunda slew Chanda and Munda.' },
            { q: 'What is Ghatasthapana?', a: 'The installation of the holy pot (Kalash) that marks the official invocation of Goddess Durga.' }
          ]
        };
      case 'shardiya-navratri':
        return {
          title: 'Shardiya Navratri',
          titleHi: 'शारदीय नवरात्रि कैलेंडर',
          system: 'hindu',
          description: 'Autumn Navratri calendar dedicated to the worship of Navadurga with colors and fasting rules.',
          faqs: [
            { q: 'Who are the Navadurga?', a: 'Shailputri, Brahmacharini, Chandraghanta, Kushmanda, Skandamata, Katyayani, Kalaratri, Mahagauri, and Siddhidatri.' }
          ]
        };
      case 'chaitra-navratri':
        return {
          title: 'Chaitra Navratri',
          titleHi: 'चैत्र नवरात्रि कैलेंडर',
          system: 'hindu',
          description: 'Spring Navratri calendar ending with Ram Navami, celebrating the Hindu New Year.',
          faqs: [
            { q: 'How is it related to Ugadi?', a: 'Chaitra Shukla Pratipada (Day 1 of Chaitra Navratri) is the New Year day (Ugadi / Gudi Padwa) for Andhra, Telangana, Karnataka, and Maharashtra.' }
          ]
        };
      case 'odia':
        return {
          title: 'Odia Calendar (Panji)',
          titleHi: 'ଓଡ଼ିଆ କାଲେଣ୍ଡର',
          system: 'odia',
          description: 'Traditional lunar-solar calendar of Odisha detailing Pana Sankranti, Snana Yatra, Rath Yatra, and local fasts.',
          faqs: [
            { q: 'What is Pana Sankranti?', a: 'It is the Odia New Year, celebrating the birth of Lord Hanuman and the transition of the sun to Mesha.' }
          ]
        };
      case 'bengali':
        return {
          title: 'Bengali Calendar (Bongabdo)',
          titleHi: 'বাঙ্গালী ক্যালেন্ডার',
          system: 'bengali',
          description: 'Bengali solar calendar tracing the Bongabdo era, marking Poila Baishakh and Durga Puja.',
          faqs: [
            { q: 'How is Bongabdo calculated?', a: 'Bengali year is Gregorian Year - 593. It was historically introduced for agricultural tax harvesting under Emperor Akbar.' }
          ]
        };
      case 'gujarati':
        return {
          title: 'Gujarati Calendar',
          titleHi: 'ગુજરાતી કેલેન્ડર',
          system: 'gujarati',
          description: 'Gujarati calendar beginning with Vikram Samvat starting the day after Diwali.',
          faqs: [
            { q: 'Why does Gujarati New Year start after Diwali?', a: 'Bestu Varas starts on Kartik Shukla Pratipada, celebrating Krishna lifting Govardhan Hill and marking the new business year.' }
          ]
        };
      case 'marathi':
        return {
          title: 'Marathi Calendar',
          titleHi: 'मराठी कॅलेंडर',
          system: 'marathi',
          description: 'Maharashtra calendar highlighting Gudi Padwa, Ashadhi Ekadashi, and Gauri-Ganesh Chaturthi.',
          faqs: [
            { q: 'What is Wari Yatra?', a: 'A pilgrimage to Vitthal temple in Pandharpur culminating on Ashadhi Ekadashi.' }
          ]
        };
      case 'telugu':
        return {
          title: 'Telugu Calendar',
          titleHi: 'తెలుగు క్యాలెండర్',
          system: 'telugu',
          description: 'Lunisolar calendar of Andhra Pradesh and Telangana tracking Ugadi, Karthika Masam, and Vaikunta Ekadashi.',
          faqs: [
            { q: 'What is Ugadi Pachadi?', a: 'A special preparation with six distinct tastes representing the diverse emotions of life.' }
          ]
        };
      case 'iskcon':
        return {
          title: 'ISKCON Vaishnava Calendar',
          titleHi: 'इस्कॉन वैष्णव कैलेंडर',
          system: 'iskcon',
          description: 'Gaudiya Vaishnava calendar tracking Ekadashi fasts, Paran slots, and Acharyas Appearance and Disappearance days.',
          faqs: [
            { q: 'Why do ISKCON Ekadashi dates differ sometimes?', a: 'Vaishnava rules state that Ekadashi must be active during Arunodaya (approx 1.5 hours before sunrise) to keep the fast on that day.' }
          ]
        };
      default:
        return {
          title: 'Regional Calendar',
          titleHi: 'क्षेत्रीय कैलेंडर',
          system: 'hindu',
          description: 'Detailed regional lunisolar and solar calendar options.',
          faqs: []
        };
    }
  };

  const config = getCalendarConfig();

  // Find target dates for countdown widgets (e.g. Diwali in the current year)
  const getDiwaliDate = () => {
    const diwaliFest = yearFestivals.find(f => f.id === 'diwali');
    return diwaliFest ? diwaliFest.date : new Date(year, 10, 12); // Fallback
  };

  const getDurgaPujaDate = () => {
    const navStart = yearFestivals.find(f => f.id === 'shardiya_navratri');
    return navStart ? navStart.date : new Date(year, 9, 5); // Fallback
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 font-sans">
      
      {/* 1. Header Hero Panel */}
      <div className="bg-gradient-to-r from-saffron-900 to-amber-800 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-widest text-gold font-bold bg-white/10 px-3 py-1 rounded-full">
            {config.title} System
          </span>
          <h1 className="text-2xl sm:text-4xl font-serif font-black text-gold leading-tight">
            {language === 'hi' ? config.titleHi : config.title} {year}
          </h1>
          <p className="text-xs sm:text-sm text-cream-200/90 max-w-2xl">
            {config.description}
          </p>
        </div>

        {/* Global Settings Trigger Actions */}
        <div className="flex flex-wrap items-center gap-3 shrink-0 print:hidden">
          <button
            onClick={handleLangToggle}
            className="flex items-center space-x-1 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition-all"
          >
            <Globe className="w-4 h-4 text-gold" />
            <span>{language === 'en' ? 'हिन्दी में' : 'English'}</span>
          </button>
          
          <button
            onClick={() => window.print()}
            className="flex items-center space-x-1 px-3.5 py-2 rounded-xl bg-gold text-saffron-950 hover:bg-gold/90 text-xs font-bold transition-all shadow-md"
          >
            <Printer className="w-4 h-4" />
            <span>Print Calendar</span>
          </button>
        </div>
      </div>

      {/* 2. City Selector & Date Control Bar */}
      <div className="bg-card-bg border border-border-color rounded-3xl p-4 sm:p-5 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 print:hidden">
        
        {/* City Selector */}
        <div className="flex items-center space-x-3 w-full md:w-auto relative">
          <div className="p-2 rounded-2xl bg-saffron-900/10 text-saffron-900">
            <MapPin className="w-5 h-5" />
          </div>
          <div className="flex flex-col flex-1 md:flex-initial">
            <span className="text-[10px] uppercase font-bold text-text-secondary">
              Selected Location
            </span>
            <input
              type="text"
              placeholder={selectedCity ? `${selectedCity.name}, ${selectedCity.country || 'India'}` : "Search city..."}
              value={citySearch}
              onChange={handleCitySearchChange}
              className="bg-transparent text-xs font-bold text-text-primary focus:outline-none placeholder:text-text-primary"
            />
            
            {showCityDropdown && searchResults.length > 0 && (
              <div className="absolute top-12 left-0 w-64 bg-card-bg border border-border-color rounded-2xl shadow-xl z-50 p-2 space-y-1">
                {searchResults.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => handleCitySelect(c)}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-saffron-900/10 rounded-xl transition-colors font-medium text-text-primary flex justify-between"
                  >
                    <span>{c.name}, {c.state}</span>
                    <span className="text-[10px] text-text-secondary/70">{c.country}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex bg-bg-secondary border border-border-color rounded-full p-1 text-xs font-bold">
          <button
            onClick={() => setViewMode('month')}
            className={`px-4 py-2 rounded-full transition-all ${
              viewMode === 'month' 
                ? 'bg-saffron-900 text-white shadow-xs' 
                : 'text-text-secondary hover:text-saffron-900'
            }`}
          >
            Monthly Grid
          </button>
          <button
            onClick={() => setViewMode('year')}
            className={`px-4 py-2 rounded-full transition-all ${
              viewMode === 'year' 
                ? 'bg-saffron-900 text-white shadow-xs' 
                : 'text-text-secondary hover:text-saffron-900'
            }`}
          >
            Yearly Grid View
          </button>
        </div>

        {/* Year Controls */}
        <div className="flex items-center space-x-2 w-full md:w-auto justify-end">
          <button
            onClick={() => setYear(year - 1)}
            className="px-3 py-1.5 rounded-xl border border-border-color bg-bg-primary text-xs font-bold hover:bg-saffron-900/10 transition-colors"
          >
            ← {year - 1}
          </button>
          <span className="font-serif font-black text-sm text-text-primary px-2">
            Year {year}
          </span>
          <button
            onClick={() => setYear(year + 1)}
            className="px-3 py-1.5 rounded-xl border border-border-color bg-bg-primary text-xs font-bold hover:bg-saffron-900/10 transition-colors"
          >
            {year + 1} →
          </button>
        </div>
      </div>

      {/* 3. Special Event Countdowns / Highlights */}
      {calendarType === 'diwali' && (
        <CountdownWidget festivalName="Diwali Lakshmi Puja" targetDate={getDiwaliDate()} />
      )}
      {calendarType === 'durga-puja' && (
        <CountdownWidget festivalName="Vijayadashami / Dussehra" targetDate={getDurgaPujaDate()} />
      )}

      {/* 4. Main Grid & Sidebar Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Calendar Column */}
        <div className="lg:col-span-3 space-y-6">
          
          {viewMode === 'month' ? (
            <>
              {/* Month Selector Jump Bar */}
              <MonthNavigator 
                month={month} 
                year={year} 
                onChange={(m, y) => { setMonth(m); setYear(y); }} 
                language={language}
              />
              
              {/* Core Calendar Grid */}
              <CalendarGrid
                year={year}
                month={month}
                events={yearFestivals}
                calendarSystem={config.system}
                language={language}
              />
            </>
          ) : (
            <YearCalendar
              year={year}
              calendarSystem={config.system}
              language={language}
              onMonthClick={(mIdx) => {
                setMonth(mIdx);
                setViewMode('month');
              }}
            />
          )}

          {/* Detailed Monthly Festival Grid Card (For Month View) */}
          {viewMode === 'month' && (
            <div className="bg-card-bg border border-border-color rounded-3xl p-5 shadow-sm">
              <FestivalList month={month} year={year} festivals={yearFestivals} language={language} />
            </div>
          )}
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6 print:hidden">
          <FestivalSidebar 
            month={month} 
            year={year} 
            festivals={yearFestivals} 
            language={language} 
          />
        </div>
      </div>

      {/* 5. Special Features & Timelines */}
      {calendarType === 'diwali' && <DiwaliTimeline year={year} />}
      {calendarType === 'durga-puja' && <DurgaPujaTimeline year={year} />}
      {calendarType === 'shardiya-navratri' && <NavratriPresidents timelineType="shardiya" />}
      {calendarType === 'chaitra-navratri' && <NavratriPresidents timelineType="chaitra" />}
      {calendarType === 'sankranti' && <SankrantisTable year={year} />}
      {calendarType === 'iskcon' && <IskconFastingList year={year} />}

      {/* 6. Date Converter & Legend Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:hidden">
        <DateConverter />
        <CalendarLegend />
      </div>

      {/* 7. Footer: Explanation & FAQ Section */}
      <div className="bg-card-bg border border-border-color rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="border-b border-border-color/30 pb-4">
          <h3 className="text-lg font-serif font-black text-text-primary">
            Understanding the {config.title}
          </h3>
          <p className="text-xs text-text-secondary mt-1">
            How lunar and solar dates are aligned under this traditional calendrical framework.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-text-secondary leading-relaxed">
          <div className="space-y-3">
            <h4 className="font-serif font-black text-sm text-saffron-900 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              Calendar Methodology
            </h4>
            <p>
              Traditional calendars in India fall into two main branches: Solar (Sauramana) and Lunisolar (Chandramana).
              Solar systems (like Tamil, Malayalam, and Bengali) follow the Sun’s transit through the twelve zodiac signs.
              Lunisolar systems (like the main Hindu, Gujarati, Marathi, and Telugu calendars) track both the lunar phases (Tithis)
              and the solar year.
            </p>
            <p>
              To keep the lunar months aligned with the solar agricultural cycle, an extra leap month (Adhik Maas) is periodically
              calculated when two new moons fall inside the same solar sign.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-serif font-black text-sm text-saffron-900 flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              Tithi and Nakshatra Mechanics
            </h4>
            <p>
              A Tithi is a lunar day determined by the exact angle between the Sun and the Moon. Since the velocity of the Moon varies,
              a Tithi can start at any time of the day and varies in length from 19 to 26 hours.
            </p>
            <p>
              If a Tithi starts after sunrise and ends before the next sunrise, it is called a Kshaya Tithi (skipped). If a Tithi covers
              two consecutive sunrises, it is a Vriddhi Tithi (extended).
            </p>
          </div>
        </div>

        {/* FAQs */}
        {config.faqs.length > 0 && (
          <div className="border-t border-border-color/30 pt-6 space-y-4">
            <h4 className="font-serif font-black text-sm text-text-primary">
              Frequently Asked Questions (FAQs)
            </h4>
            <div className="space-y-3">
              {config.faqs.map((faq, idx) => (
                <div key={idx} className="space-y-1 text-xs">
                  <strong className="text-saffron-950 font-bold block">
                    Q. {faq.q}
                  </strong>
                  <p className="text-text-secondary">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 8. Share Bar */}
      <ShareBar />

    </div>
  );
}

// ============================================================================
// DIWALI 5-DAY TIMELINE COMPONENT
// ============================================================================
function DiwaliTimeline({ year }) {
  const dates = [
    { day: 'Day 1', name: 'Dhanteras', tithi: 'Trayodashi of Krishna Paksha, Kartik', rules: 'Buy metal items (gold/silver), light Yamadeep, worship Lord Dhanvantari.', puja: 'Pradosh Kaal Puja Muhurta' },
    { day: 'Day 2', name: 'Naraka Chaturdashi (Chhoti Diwali)', tithi: 'Chaturdashi of Krishna Paksha, Kartik', rules: 'Perform Abhyanga Snan before sunrise, light oil lamps in corners.', puja: 'Kali Chaudas Puja & Abhyanga Snan Timings' },
    { day: 'Day 3', name: 'Diwali (Lakshmi Puja)', tithi: 'Amavasya of Krishna Paksha, Kartik', rules: 'Decorate doors with Marigold, draw Rangoli, perform Lakshmi-Ganesha Sharda Puja.', puja: 'Pradosh Kaal & Vrishabha Kaal (Auspicious Puja Slots)' },
    { day: 'Day 4', name: 'Govardhan Puja (Annakut)', tithi: 'Pratipada of Shukla Paksha, Kartik', rules: 'Construct cow-dung representations of Govardhan, prepare 56-food dishes (Chhappan Bhog).', puja: 'Gujarati New Year (Bestu Varas) Greetings' },
    { day: 'Day 5', name: 'Bhai Dooj (Yama Dwitiya)', tithi: 'Dwitiya of Shukla Paksha, Kartik', rules: 'Sisters apply vermilion tilak to brothers for longevity; dine together.', puja: 'Aparahna Puja & Tilak Moment' }
  ];

  return (
    <div className="bg-card-bg border border-border-color rounded-3xl p-6 space-y-4 shadow-sm font-sans">
      <h3 className="text-base font-serif font-black text-text-primary border-b border-border-color/30 pb-2">
        📅 5-Day Diwali Festivities Sequence ({year})
      </h3>
      <div className="space-y-4">
        {dates.map((d, idx) => (
          <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-bg-secondary border border-border-color/40 gap-4 hover:border-amber-300 transition-colors">
            <div className="space-y-1 text-xs">
              <span className="text-[10px] font-bold text-saffron-900 uppercase tracking-widest">{d.day} — {d.name}</span>
              <h4 className="font-serif font-black text-sm text-text-primary">{d.tithi}</h4>
              <p className="text-text-secondary">{d.rules}</p>
            </div>
            <span className="bg-amber-500/10 text-amber-800 font-bold px-3 py-1.5 rounded-xl text-[10px] uppercase shrink-0">
              {d.puja}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// DURGA PUJA 10-DAY SEQUENCE
// ============================================================================
function DurgaPujaTimeline({ year }) {
  const steps = [
    { title: 'Mahalaya', desc: 'Invocation of Goddess Durga. Pitru Paksha ends and Devi Paksha begins.', ritual: 'Mahalaya Tarpan & Chandi Path' },
    { title: 'Pratipada', desc: 'Invocation of Goddess Shailputri.', ritual: 'Ghatasthapana / Kalash Sthapana Muhurta' },
    { title: 'Dwitiya', desc: 'Presiding Goddess: Brahmacharini.', ritual: 'Devi Puja & Sindoor Khela Prep' },
    { title: 'Tritiya', desc: 'Presiding Goddess: Chandraghanta.', ritual: 'Sow Barley grains and keep fast' },
    { title: 'Chaturthi', desc: 'Presiding Goddess: Kushmanda.', ritual: 'Lalita Panchami preparations' },
    { title: 'Panchami', desc: 'Presiding Goddess: Skandamata.', ritual: 'Lalita Panchami / Sarpanchami Puja' },
    { title: 'Shashthi', desc: 'Presiding Goddess: Katyayani.', ritual: 'Bengal: Bodhon Ceremony (Welcoming Devi)' },
    { title: 'Saptami', desc: 'Presiding Goddess: Kalaratri.', ritual: 'Maha Saptami Pran Pratishtha & Nabapatrika' },
    { title: 'Ashtami', desc: 'Presiding Goddess: Mahagauri.', ritual: 'Maha Ashtami Kumari Puja & Sandhi Puja' },
    { title: 'Navami', desc: 'Presiding Goddess: Siddhidatri.', ritual: 'Maha Navami Homa & Ayudha Puja' },
    { title: 'Dashami', desc: 'Vijayadashami / Dussehra.', ritual: 'Sindoor Khela, Visarjan & Ravana Dahan' }
  ];

  return (
    <div className="bg-card-bg border border-border-color rounded-3xl p-6 space-y-4 shadow-sm font-sans">
      <h3 className="text-base font-serif font-black text-text-primary border-b border-border-color/30 pb-2">
        🔱 Durga Puja & Navratri 10-Day Puja Timeline ({year})
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {steps.map((s, idx) => (
          <div key={idx} className="p-4 rounded-2xl bg-bg-secondary border border-border-color/30 space-y-3 relative hover:scale-102 transition-transform">
            <span className="absolute top-4 right-4 text-xs font-black text-text-secondary/20">
              #{idx + 1}
            </span>
            <div className="space-y-1 text-xs">
              <h4 className="font-serif font-black text-sm text-saffron-900">{s.title}</h4>
              <p className="text-text-secondary">{s.desc}</p>
            </div>
            <div className="pt-2 border-t border-border-color/20 text-[9px] font-bold text-amber-800 uppercase">
              ✨ {s.ritual}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// NAVRATRI DEITIES & COLORS
// ============================================================================
function NavratriPresidents({ timelineType }) {
  const details = [
    { day: 'Day 1', goddess: 'Shailputri', color: 'Orange', colorCode: 'bg-orange-500', flower: 'Hibiscus', significance: 'Embodies the power of mountains.' },
    { day: 'Day 2', goddess: 'Brahmacharini', color: 'White', colorCode: 'bg-slate-100 border border-border-color', flower: 'Chrysanthemums', significance: 'Fosters penance and solitary devotion.' },
    { day: 'Day 3', goddess: 'Chandraghanta', color: 'Red', colorCode: 'bg-red-650 text-white', flower: 'Lotus', significance: 'Fosters peace and inner sound.' },
    { day: 'Day 4', goddess: 'Kushmanda', color: 'Royal Blue', colorCode: 'bg-blue-800 text-white', flower: 'Jasmine', significance: 'Creator of the cosmic solar winds.' },
    { day: 'Day 5', goddess: 'Skandamata', color: 'Yellow', colorCode: 'bg-yellow-500', flower: 'Marigold', significance: 'Mother of Lord Kartikeya.' },
    { day: 'Day 6', goddess: 'Katyayani', color: 'Green', colorCode: 'bg-green-600 text-white', flower: 'Plumeria', significance: 'War goddess who slew Mahishasura.' },
    { day: 'Day 7', goddess: 'Kalaratri', color: 'Grey', colorCode: 'bg-neutral-400', flower: 'Night blooming jasmine', significance: 'Fiercest destroyer of dark entities.' },
    { day: 'Day 8', goddess: 'Mahagauri', color: 'Purple', colorCode: 'bg-purple-600 text-white', flower: 'Mogra', significance: 'Bestows peace and absolute purity.' },
    { day: 'Day 9', goddess: 'Siddhidatri', color: 'Peacock Green', colorCode: 'bg-teal-600 text-white', flower: 'Champa', significance: 'Giver of supernatural boons & siddhis.' }
  ];

  return (
    <div className="bg-card-bg border border-border-color rounded-3xl p-6 space-y-4 shadow-sm font-sans">
      <h3 className="text-base font-serif font-black text-text-primary border-b border-border-color/30 pb-2">
        🌸 {timelineType === 'shardiya' ? 'Shardiya' : 'Chaitra'} Navratri Deities & Daily Dress Colors
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {details.map((d, idx) => (
          <div key={idx} className="flex items-center gap-4 p-3 rounded-2xl bg-bg-secondary border border-border-color/40 text-xs">
            <div className={`w-12 h-12 rounded-xl shrink-0 ${d.colorCode} flex flex-col items-center justify-center font-bold text-[8px] uppercase text-center`}>
              {d.color}
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold text-saffron-900 uppercase block">{d.day}</span>
              <h4 className="font-serif font-black text-sm text-text-primary">Devi {d.goddess}</h4>
              <p className="text-text-secondary text-[11px] leading-snug">{d.significance}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// SANKRANTI CALENDAR TRANSITS
// ============================================================================
function SankrantisTable({ year }) {
  const transits = [
    { month: 'January', name: 'Makar Sankranti', sign: 'Capricorn', significance: 'Sun enters Capricorn; starts Uttarayan (the northward transit).' },
    { month: 'February', name: 'Kumbha Sankranti', sign: 'Aquarius', significance: 'Sun transits into Aquarius; holy bath in Ganges.' },
    { month: 'March', name: 'Meena Sankranti', sign: 'Pisces', significance: 'Sun transits into Pisces; favorable for spiritual reflection.' },
    { month: 'April', name: 'Mesha Sankranti', sign: 'Aries', significance: 'Solar New Year (Vaisakhi/Puthandu); Sun enters Aries.' },
    { month: 'May', name: 'Vrishabha Sankranti', sign: 'Taurus', significance: 'Sun enters Taurus; donating cows and grains yields merit.' },
    { month: 'June', name: 'Mithuna Sankranti', sign: 'Gemini', significance: 'Sun enters Gemini; celebrated as Raja Parba in Odisha.' },
    { month: 'July', name: 'Karka Sankranti', sign: 'Cancer', significance: 'Starts Dakshinayan (the southward solar transit).' },
    { month: 'August', name: 'Simha Sankranti', sign: 'Leo', significance: 'Sun transits to its home sign Leo.' },
    { month: 'September', name: 'Kanya Sankranti', sign: 'Virgo', significance: 'Sun enters Virgo; worship of Lord Vishwakarma.' },
    { month: 'October', name: 'Tula Sankranti', sign: 'Libra', significance: 'Sun transits into Libra; farmers celebrate bumper harvests.' },
    { month: 'November', name: 'Vrischika Sankranti', sign: 'Scorpio', significance: 'Sun enters Scorpio; lighting lamps near water streams.' },
    { month: 'December', name: 'Dhanu Sankranti', sign: 'Sagittarius', significance: 'Sun enters Sagittarius; marks the start of Margashirsha month.' }
  ];

  return (
    <div className="bg-card-bg border border-border-color rounded-3xl p-6 space-y-4 shadow-sm font-sans">
      <h3 className="text-base font-serif font-black text-text-primary border-b border-border-color/30 pb-2">
        ☀️ Sun Transits: The 12 Sankrantis of the Solar Year ({year})
      </h3>
      <div className="overflow-x-auto border border-border-color rounded-2xl">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-bg-secondary text-text-secondary/70 uppercase tracking-wider font-bold">
              <th className="p-3 border-b border-border-color">Month</th>
              <th className="p-3 border-b border-border-color">Sankranti Name</th>
              <th className="p-3 border-b border-border-color">Rashi Entered</th>
              <th className="p-3 border-b border-border-color">Significance</th>
            </tr>
          </thead>
          <tbody>
            {transits.map((t, idx) => (
              <tr key={idx} className="hover:bg-bg-secondary/40 transition-colors">
                <td className="p-3 border-b border-border-color font-bold text-saffron-900">{t.month}</td>
                <td className="p-3 border-b border-border-color font-serif font-black">{t.name}</td>
                <td className="p-3 border-b border-border-color font-medium">{t.sign}</td>
                <td className="p-3 border-b border-border-color text-text-secondary">{t.significance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================================================
// ISKCON VAISHNAVA DETAILS
// ============================================================================
function IskconFastingList({ year }) {
  const events = [
    { title: 'Gaura Purnima', type: 'Major Festival', fast: 'Fast till moonrise (Half day)', significance: 'Appearance Day of Lord Chaitanya Mahaprabhu.' },
    { title: 'Rama Navami', type: 'Avatar Appearance', fast: 'Fast till sunset', significance: 'Appearance of Lord Ramachandra.' },
    { title: 'Nrisimha Chaturdashi', type: 'Avatar Appearance', fast: 'Fast till dusk (Complete)', significance: 'Appearance of Lord Nrisimhadeva.' },
    { title: 'Krishna Janmashtami', type: 'Avatar Appearance', fast: 'Fasting until midnight (Complete)', significance: 'Appearance of Lord Sri Krishna.' },
    { title: 'Radhastami', type: 'Goddess Appearance', fast: 'Fast till noon', significance: 'Appearance of Srimati Radharani.' },
    { title: 'Govardhan Puja', type: 'Festival', fast: 'Feasting', significance: 'Feast of Annakut celebrating Krishna lifting Govardhan.' }
  ];

  return (
    <div className="bg-card-bg border border-border-color rounded-3xl p-6 space-y-4 shadow-sm font-sans">
      <h3 className="text-base font-serif font-black text-text-primary border-b border-border-color/30 pb-2">
        🕉️ Gaudiya Vaishnava (ISKCON) Fasting and Feasting Rules ({year})
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {events.map((e, idx) => (
          <div key={idx} className="p-4 rounded-2xl bg-bg-secondary border border-border-color/40 space-y-2 hover:border-emerald-300 transition-colors">
            <div className="flex justify-between items-center text-xs">
              <span className="font-serif font-black text-sm text-text-primary">{e.title}</span>
              <span className="text-[9px] font-bold text-saffron-900 bg-saffron-50 px-2 py-0.5 rounded-full uppercase">
                {e.type}
              </span>
            </div>
            <p className="text-xs text-text-secondary leading-snug">{e.significance}</p>
            <div className="pt-2 border-t border-border-color/20 text-[9px] font-black text-emerald-800 uppercase flex items-center gap-1.5">
              <span>🌾 Fasting Level:</span>
              <span className="underline">{e.fast}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
