import React, { useState, useEffect } from 'react';
import { usePanchang } from '../../context/PanchangContext';
import { getDailyPanchang, tithiNames } from '../../utils/calculations/panchangCalc';
import { getFestivalsForDate, getUpcomingFestivals } from '../../utils/festivalDB';
import { ChevronLeft, ChevronRight, X, Info, Calendar } from 'lucide-react';
import DailyPanchangView from '../panchang/DailyPanchangView';
import { useTranslation } from 'react-i18next';

export default function CalendarGrid({
  year: propYear,
  month: propMonth, // 0-indexed
  events = [],
  calendarSystem = 'hindu',
  language: propLanguage,
  onDayClick
}) {
  const { selectedCity, language: contextLanguage } = usePanchang();
  const { t } = useTranslation();
  const language = propLanguage || contextLanguage;

  const [currentDate, setCurrentDate] = useState(new Date());
  const [monthData, setMonthData] = useState([]);
  const [activeDateInfo, setActiveDateInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  // If props are passed, use them; otherwise, use local state
  const isPropDriven = propYear !== undefined && propMonth !== undefined;
  const year = isPropDriven ? propYear : currentDate.getFullYear();
  const month = isPropDriven ? propMonth : currentDate.getMonth();

  const weekdays = [
    { en: "Sun", hi: "रवि", ta: "ஞாயிறு", ml: "ஞாயிறு" },
    { en: "Mon", hi: "सोम", ta: "திங்கள்", ml: "திங்கள்" },
    { en: "Tue", hi: "मंगल", ta: "செவ்வாய்", ml: "செவ்வாய்" },
    { en: "Wed", hi: "बुध", ta: "புதன்", ml: "புதன்" },
    { en: "Thu", hi: "गुरु", ta: "வியாழன்", ml: "வியாழன்" },
    { en: "Fri", hi: "शुक्र", ta: "வெள்ளி", ml: "வெள்ளி" },
    { en: "Sat", hi: "शनि", ta: "சனி", ml: "சனி" }
  ];

  // Helper to determine the regional day offset based on Gregorian day and solar month
  const getRegionalDayNum = (dayNum) => {
    // Standard approximation: solar calendars run about 14-16 days behind Gregorian
    const solarDay = (dayNum + 15) % 31 || 31;
    return solarDay;
  };

  // Convert month Index to regional name
  const getRegionalMonthLabel = (idx, system, lang) => {
    const months = {
      hindu: ['Chaitra', 'Vaisakha', 'Jyeshtha', 'Ashadha', 'Shravana', 'Bhadrapada', 'Ashvina', 'Kartika', 'Margashirsha', 'Pausha', 'Magha', 'Phalguna'],
      indian: ['Chaitra', 'Vaisakha', 'Jyaistha', 'Ashadha', 'Shravana', 'Bhadra', 'Asvina', 'Kartika', 'Agrahayana', 'Pausa', 'Magha', 'Phalguna'],
      tamil: ['Chithirai', 'Vaikasi', 'Aani', 'Aadi', 'Avani', 'Purattasi', 'Aippasi', 'Karthigai', 'Margazhi', 'Thai', 'Maasi', 'Panguni'],
      malayalam: ['Medam', 'Edavam', 'Mithunam', 'Karkidakam', 'Chingam', 'Kanni', 'Thulam', 'Vrischikam', 'Dhanu', 'Makaram', 'Kumbham', 'Meenam'],
      bengali: ['Baishakh', 'Jyoishtho', 'Asharh', 'Srabon', 'Bhadro', 'Ashwin', 'Kartik', 'Agrahayan', 'Poush', 'Magh', 'Falgun', 'Chaitra'],
      odia: ['Baishakha', 'Jyeshtha', 'Ashadha', 'Shravana', 'Bhadra', 'Ashwin', 'Kartika', 'Margashira', 'Pausha', 'Magha', 'Phalguna', 'Chaitra'],
      gujarati: ['Kartak', 'Magshar', 'Posh', 'Maha', 'Phagan', 'Chaitra', 'Vaishakh', 'Jeth', 'Ashadh', 'Shravan', 'Bhadarvo', 'Aso']
    };

    const monthsHi = {
      hindu: ['चैत्र', 'वैशाख', 'ज्येष्ठ', 'आषाढ़', 'श्रावण', 'भाद्रपद', 'अश्विन', 'कार्तिक', 'मार्गशीर्ष', 'पौष', 'माघ', 'फाल्गुन'],
      indian: ['चैत्र', 'वैशाख', 'ज्येष्ठ', 'आषाढ़', 'श्रावण', 'भाद्रपद', 'अश्विन', 'कार्तिक', 'मार्गशीर्ष', 'पौष', 'माघ', 'फाल्गुन'],
      tamil: ['சித்திரை', 'வைகாசி', 'ஆனி', 'ஆடி', 'ஆவணி', 'புரட்டாசி', 'ஐப்பசி', 'கார்த்திகை', 'மார்கழி', 'தை', 'மாசி', 'பங்குனி']
    };

    const sysList = (lang === 'hi' && monthsHi[system]) ? monthsHi[system] : (months[system] || months.hindu);
    return sysList[idx % 12];
  };

  useEffect(() => {
    setLoading(true);
    const renderCalendar = () => {
      const firstDayIndex = new Date(year, month, 1).getDay();
      const totalDays = new Date(year, month + 1, 0).getDate();
      
      const cityLat = selectedCity.lat;
      const cityLng = selectedCity.lng;
      const tzOffset = 5.5; // IST

      const daysArr = [];

      // Empty cells before start of month
      for (let i = 0; i < firstDayIndex; i++) {
        daysArr.push(null);
      }

      // Populate calendar days
      for (let d = 1; d <= totalDays; d++) {
        const dateObj = new Date(year, month, d);
        // Calculate Panchang details for this date
        const panchang = getDailyPanchang(dateObj, cityLat, cityLng, tzOffset);
        
        // Use prop events if passed, otherwise load from DB
        let dayEvents = events.length > 0
          ? events.filter(e => {
              const eDate = new Date(e.date);
              return eDate.getDate() === d && eDate.getMonth() === month && eDate.getFullYear() === year;
            })
          : getFestivalsForDate(dateObj, cityLat, cityLng, tzOffset);

        daysArr.push({
          date: dateObj,
          dayNum: d,
          panchang,
          festivals: dayEvents
        });
      }

      setMonthData(daysArr);
      setLoading(false);
    };

    renderCalendar();
  }, [year, month, selectedCity, events]);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const getMonthName = () => {
    const options = { month: 'long', year: 'numeric' };
    const dateObj = new Date(year, month, 1);
    return dateObj.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', options);
  };

  // Helper to get styling classes for specific dates
  const getCellStyling = (cell) => {
    if (!cell) return "";
    const isToday = new Date().toDateString() === cell.date.toDateString();
    let borderClass = "border border-border-color/30";
    let bgStyle = {};

    if (isToday) {
      borderClass = "border-2 border-[var(--today)]";
    }

    const isPurnima = cell.panchang.tithi.num === 15;
    const isAmavasya = cell.panchang.tithi.num === 30;
    const isEkadashi = cell.panchang.tithi.num === 11 || cell.panchang.tithi.num === 26;
    const hasFestival = cell.festivals.length > 0;
    const isSankranti = cell.festivals.some(f => f.id.includes('sankranti') || f.name.toLowerCase().includes('sankranti'));

    // Priorities
    if (isPurnima) {
      bgStyle = { backgroundColor: 'var(--purnima)' };
    } else if (isAmavasya) {
      bgStyle = { backgroundColor: 'var(--amavasya)' };
    } else if (isEkadashi) {
      bgStyle = { backgroundColor: 'rgba(27, 94, 32, 0.08)' };
      borderClass = "border border-[var(--ekadashi)]";
    } else if (isSankranti) {
      bgStyle = { backgroundColor: 'rgba(230, 81, 0, 0.08)' };
      borderClass = "border border-[var(--sankranti)]";
    } else if (hasFestival) {
      // Check if it is a major festival
      const isMajor = cell.festivals.some(f => 
        f.id.includes('diwali') || f.id.includes('holi') || f.id.includes('shivratri') || f.id.includes('dussehra') || f.id.includes('navratri')
      );
      if (isMajor) {
        bgStyle = { backgroundColor: 'rgba(255, 111, 0, 0.08)' };
      } else {
        bgStyle = { backgroundColor: 'rgba(255, 214, 0, 0.08)' }; // Vrat/Fasting
      }
    }

    return { borderClass, bgStyle };
  };

  const getCellLabel = (cell) => {
    if (!cell) return "";
    const p = cell.panchang;
    
    // Return custom label based on calendar system
    switch (calendarSystem) {
      case 'indian':
        return `Saka ${getRegionalDayNum(cell.dayNum)}`;
      case 'tamil':
        return `${getRegionalMonthLabel(p.monthIndex, 'tamil', language)} ${getRegionalDayNum(cell.dayNum)}`;
      case 'malayalam':
        return `${getRegionalMonthLabel(p.monthIndex, 'malayalam', language)} ${getRegionalDayNum(cell.dayNum)}`;
      case 'bengali':
        return `${getRegionalMonthLabel(p.monthIndex, 'bengali', language)} ${getRegionalDayNum(cell.dayNum)}`;
      case 'odia':
        return `${getRegionalMonthLabel(p.monthIndex, 'odia', language)} ${getRegionalDayNum(cell.dayNum)}`;
      case 'gujarati':
        return `Guj ${getRegionalDayNum(cell.dayNum)}`;
      case 'marathi':
        return `Mar ${getRegionalDayNum(cell.dayNum)}`;
      case 'telugu':
        return `Tel ${getRegionalDayNum(cell.dayNum)}`;
      case 'iskcon':
        return `Gaurabda ${getRegionalDayNum(cell.dayNum)}`;
      case 'hindu':
      default:
        const pakShort = p.tithi.paksha === 'Shukla' ? 'S' : 'K';
        const tNum = p.tithi.num <= 15 ? p.tithi.num : p.tithi.num - 15;
        return `${pakShort}-${tNum}`;
    }
  };

  const handleCellClick = (cell) => {
    if (onDayClick) {
      onDayClick(cell);
    } else {
      setActiveDateInfo(cell.panchang);
    }
  };

  return (
    <div className="w-full flex flex-col gap-4 font-sans">
      
      {/* Month Navigator Header (Only show if not prop driven page) */}
      {!isPropDriven && (
        <div className="flex items-center justify-between bg-card-bg border border-border-color rounded-2xl p-4 shadow-sm">
          <button
            onClick={handlePrevMonth}
            className="p-2 rounded-full border border-border-color bg-bg-primary text-text-primary hover:bg-saffron-900/10 hover:text-saffron-900 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h3 className="font-serif font-black text-lg text-text-primary capitalize flex items-center gap-2">
            <Calendar className="w-5 h-5 text-saffron-900" />
            {getMonthName()}
          </h3>
          <button
            onClick={handleNextMonth}
            className="p-2 rounded-full border border-border-color bg-bg-primary text-text-primary hover:bg-saffron-900/10 hover:text-saffron-900 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Calendar Grid Matrix */}
      <div className="bg-card-bg border border-border-color rounded-3xl p-4 sm:p-5 shadow-sm overflow-hidden relative">
        {loading && (
          <div className="absolute inset-0 bg-white/60 dark:bg-black/60 backdrop-blur-xs flex items-center justify-center z-10">
            <span className="text-saffron-900 font-bold animate-pulse text-xs uppercase tracking-widest">
              Calculating Almanac Coordinates...
            </span>
          </div>
        )}

        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {/* Weekday Labels */}
          {weekdays.map((w, idx) => (
            <div key={idx} className="text-center py-2 text-[10px] uppercase font-bold text-text-secondary/70 border-b border-border-color/30">
              {language === 'hi' ? w.hi : w.en}
            </div>
          ))}

          {/* Day Cells */}
          {monthData.map((cell, idx) => {
            if (!cell) {
              return <div key={`empty-${idx}`} className="bg-bg-primary/20 rounded-xl aspect-square"></div>;
            }

            const { borderClass, bgStyle } = getCellStyling(cell);
            const isPurnima = cell.panchang.tithi.num === 15;
            const isAmavasya = cell.panchang.tithi.num === 30;
            const textContrast = isAmavasya ? 'text-white' : 'text-text-primary';

            return (
              <button
                key={`day-${cell.dayNum}`}
                onClick={() => handleCellClick(cell)}
                style={bgStyle}
                className={`flex flex-col justify-between p-1.5 sm:p-2 rounded-xl text-left aspect-square transition-all duration-200 hover:scale-102 overflow-hidden shadow-xs ${borderClass} ${textContrast}`}
              >
                <div className="flex justify-between items-start w-full">
                  <span className="text-[10px] sm:text-xs font-black">{cell.dayNum}</span>
                  <span className={`text-[7px] sm:text-[9px] font-bold px-1 py-0.5 rounded bg-black/5 dark:bg-white/5 opacity-85`}>
                    {getCellLabel(cell)}
                  </span>
                </div>

                {/* Festivals / Fasting Labels */}
                <div className="w-full space-y-0.5 mt-1 overflow-hidden">
                  {cell.festivals.slice(0, 2).map((fest, fIdx) => {
                    const isMajor = fest.id?.includes('diwali') || fest.id?.includes('holi') || fest.id?.includes('shivratri') || fest.id?.includes('dussehra');
                    const dotColor = isMajor ? 'bg-[var(--major-festival)]' : 'bg-[var(--vrat-fasting)]';

                    return (
                      <div key={fIdx} className="flex items-center space-x-1 w-full truncate">
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColor}`} />
                        <span className="text-[7px] sm:text-[8px] font-medium truncate block opacity-90">
                          {language === 'hi' ? fest.nameHi || fest.name : fest.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Date Detail Modal */}
      {activeDateInfo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            onClick={() => setActiveDateInfo(null)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs animate-in fade-in"
          />

          {/* Modal Box */}
          <div className="relative w-full max-w-4xl max-h-[85vh] overflow-y-auto bg-card-bg border border-border-color rounded-3xl p-6 shadow-2xl z-10 animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setActiveDateInfo(null)}
              className="absolute right-4 top-4 p-1.5 rounded-full hover:bg-saffron-900/10 text-text-primary/70 hover:text-text-primary"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4 flex items-center space-x-2 text-saffron-900">
              <Info className="w-5 h-5" />
              <h3 className="text-lg font-serif font-black">
                Almanac details for {activeDateInfo.date.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </h3>
            </div>

            <DailyPanchangView panchangData={activeDateInfo} />
          </div>
        </div>
      )}

    </div>
  );
}

