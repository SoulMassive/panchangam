import React from 'react';
import { usePanchang } from '../context/PanchangContext';
import { Calendar, Compass, Star } from 'lucide-react';

const hinduMonthsInfo = [
  { name: "Chaitra", nameHi: "चैत्र", gregorian: "March - April", rashi: "Mesha (Aries)", festival: "Rama Navami, Hanuman Jayanti" },
  { name: "Vaisakha", nameHi: "वैशाख", gregorian: "April - May", rashi: "Vrishabha (Taurus)", festival: "Akshaya Tritiya" },
  { name: "Jyeshtha", nameHi: "ज्येष्ठ", gregorian: "May - June", rashi: "Mithuna (Gemini)", festival: "Nirjala Ekadashi" },
  { name: "Ashadha", nameHi: "आषाढ़", gregorian: "June - July", rashi: "Karka (Cancer)", festival: "Jagannath Rath Yatra, Guru Purnima" },
  { name: "Shravana", nameHi: "श्रावण", gregorian: "July - August", rashi: "Simha (Leo)", festival: "Raksha Bandhan, Nag Panchami" },
  { name: "Bhadrapada", nameHi: "भाद्रपद", gregorian: "August - September", rashi: "Kanya (Virgo)", festival: "Krishna Janmashtami, Ganesh Chaturthi" },
  { name: "Ashvina", nameHi: "अश्विन", gregorian: "September - October", rashi: "Tula (Libra)", festival: "Shardiya Navratri, Dussehra" },
  { name: "Kartika", nameHi: "कार्तिक", gregorian: "October - November", rashi: "Vrishchika (Scorpio)", festival: "Karwa Chauth, Dhanteras, Diwali, Bhai Dooj" },
  { name: "Margashirsha", nameHi: "मार्गशीर्ष", gregorian: "November - December", rashi: "Dhanu (Sagittarius)", festival: "Mokshada Ekadashi" },
  { name: "Pausha", nameHi: "पौष", gregorian: "December - January", rashi: "Makara (Capricorn)", festival: "Pausha Putrada Ekadashi" },
  { name: "Magha", nameHi: "माघ", gregorian: "January - February", rashi: "Kumbha (Aquarius)", festival: "Makar Sankranti, Basant Panchami" },
  { name: "Phalguna", nameHi: "फाल्गुन", gregorian: "February - March", rashi: "Meena (Pisces)", festival: "Maha Shivratri, Holi" }
];

export default function HinduCalendar() {
  const { language } = usePanchang();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6 font-sans">
      <div className="border-b border-border-color/30 pb-4">
        <h2 className="text-xl font-serif font-black text-text-primary">
          Samvatsara Year View (हिन्दू वर्ष कैलेंडर)
        </h2>
        <p className="text-xs text-text-secondary mt-1">
          Explore the twelve traditional lunar months of the Vedic calendar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {hinduMonthsInfo.map((m, idx) => (
          <div 
            key={idx}
            className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4 hover:shadow-md transition-shadow relative overflow-hidden"
          >
            {/* Number background badge */}
            <div className="absolute right-4 top-4 text-4xl font-black text-text-secondary/5 font-serif select-none">
              {(idx + 1).toString().padStart(2, '0')}
            </div>

            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-saffron-900 tracking-wider">
                Month {idx + 1}
              </span>
              <h3 className="text-lg font-serif font-black text-text-primary">
                {language === 'hi' ? m.nameHi : m.name}
              </h3>
              <p className="text-xs text-text-secondary">
                {language === 'hi' ? m.name : m.nameHi}
              </p>
            </div>

            <div className="space-y-2 border-t border-border-color/20 pt-3 text-xs">
              <div className="flex items-center space-x-2 text-text-secondary">
                <Calendar className="w-4 h-4 text-text-secondary/60 shrink-0" />
                <span>Gregorian: <strong>{m.gregorian}</strong></span>
              </div>
              <div className="flex items-center space-x-2 text-text-secondary">
                <Compass className="w-4 h-4 text-text-secondary/60 shrink-0" />
                <span>Sun Sign: <strong>{m.rashi}</strong></span>
              </div>
              <div className="flex items-start space-x-2 text-text-secondary">
                <Star className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>Key Festivals: <span className="font-semibold text-saffron-900">{m.festival}</span></span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
