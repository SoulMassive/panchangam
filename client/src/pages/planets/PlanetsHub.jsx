import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Compass, Eye, Zap, Flame, ShieldAlert, 
  Sun, Moon, Shield, Calendar, AlignLeft 
} from 'lucide-react';
import { usePanchang } from '../../context/PanchangContext';
import PlanetsLayout from '../../components/planets/PlanetsLayout';

export default function PlanetsHub() {
  const { language } = usePanchang();

  const links = [
    {
      path: "/planets/planetary-positions",
      titleEn: "Planetary Positions",
      titleHi: "ग्रहों की स्थिति",
      descEn: "Sidereal and tropical coordinates of the Sun, Moon, 7 planets, and rising Lagna with live sky chart.",
      descHi: "सूर्य, चन्द्र, ७ मुख्य ग्रहों और लग्न की निरयण एवं सायण गणना और कुण्डली चक्र।",
      icon: Compass,
      color: "from-amber-600 to-orange-600"
    },
    {
      path: "/planets/planet-transit",
      titleEn: "Planet Transit",
      titleHi: "ग्रह गोचर",
      descEn: "Track when planets transition between zodiac signs (Rashi Sankranti) with a timeline view.",
      descHi: "ग्रहों के राशि परिवर्तन (गोचर) और उनके प्रत्येक राशि में रहने की अवधि की गणना।",
      icon: Zap,
      color: "from-yellow-600 to-amber-600"
    },
    {
      path: "/planets/planet-combustion",
      titleEn: "Planet Combustion",
      titleHi: "ग्रह अस्त और उदय",
      descEn: "Find when planets are combust (Asta) due to proximity to the Sun and their subsequent rise.",
      descHi: "सूर्य के निकट आने पर ग्रहों के अस्त (लुप्त होने) और उदय की तिथियां।",
      icon: Flame,
      color: "from-red-600 to-orange-600"
    },
    {
      path: "/planets/planet-retrograde",
      titleEn: "Planet Retrograde",
      titleHi: "ग्रह वक्री और मार्गी",
      descEn: "Retrograde (Vakri) and Direct (Margi) planetary motions, durations, and pre/post shadow phases.",
      descHi: "ग्रहों की वक्री (उल्टी चाल) और मार्गी (सीधी चाल) की गतियां, समय और प्रभाव।",
      icon: ShieldAlert,
      color: "from-orange-600 to-red-600"
    },
    {
      path: "/planets/eclipse-dates",
      titleEn: "Eclipse Dates",
      titleHi: "ग्रहण तिथियां",
      descEn: "Comprehensive calendar listing solar and lunar eclipses, visibility, and Sutak observance hours.",
      descHi: "सूर्य और चन्द्र ग्रहणों की सूची, दृश्यता क्षेत्र और सूतक काल की समय सारिणी।",
      icon: Calendar,
      color: "from-indigo-600 to-purple-600"
    },
    {
      path: "/planets/solar-eclipse",
      titleEn: "Solar Eclipse",
      titleHi: "सूर्य ग्रहण",
      descEn: "Detailed local visibility, contact times (Sparsha, Madhya, Moksha), do's & don'ts, and mantras.",
      descHi: "सूर्य ग्रहण का स्थानीय स्पर्श, मध्य और मोक्ष समय, नियम, निषेध और ग्रहण मंत्र।",
      icon: Sun,
      color: "from-amber-700 to-yellow-500"
    },
    {
      path: "/planets/lunar-eclipse",
      titleEn: "Lunar Eclipse",
      titleHi: "चन्द्र ग्रहण",
      descEn: "Detailed lunar phases (Penumbral, Partial, Total), local contact times, and Blood Moon indicators.",
      descHi: "चन्द्र ग्रहण के विभिन्न चरण, स्थानीय दर्शन समय और चन्द्रमा के वर्ण परिवर्तन का विवरण।",
      icon: Moon,
      color: "from-slate-600 to-indigo-700"
    },
    {
      path: "/planets/indian-seasons",
      titleEn: "Indian Seasons",
      titleHi: "भारतीय ऋतुएँ",
      descEn: "The six traditional Hindu Ritus (Vasanta, Grishma, Varsha, Sharad, Hemanta, Shishira) with solar Longitudes.",
      descHi: "सूर्य के सायण चक्र पर आधारित ६ हिन्दू ऋतुएँ (वसन्त, ग्रीष्म, वर्षा, शरद्, हेमन्त, शिशिर)।",
      icon: Shield,
      color: "from-emerald-600 to-teal-600"
    },
    {
      path: "/planets/winter-solstice",
      titleEn: "Winter Solstice",
      titleHi: "मकर संक्रांति / उत्तरायण",
      descEn: "Shortest day stats, exact astronomical solstice timing, and transition of the Sun to Uttarayana.",
      descHi: "वर्ष के सबसे छोटे दिन की गणना, मकर संक्रांति और उत्तरायण का खगोलीय महत्व।",
      icon: AlignLeft,
      color: "from-sky-600 to-indigo-600"
    },
    {
      path: "/planets/summer-solstice",
      titleEn: "Summer Solstice",
      titleHi: "कर्क संक्रांति / दक्षिणायन",
      descEn: "Longest day stats, exact astronomical solstice timing, and transition of the Sun to Dakshinayana.",
      descHi: "वर्ष के सबसे लंबे दिन की गणना, कर्क संक्रांति और दक्षिणायन गमन की तिथि।",
      icon: Sun,
      color: "from-amber-500 to-rose-600"
    }
  ];

  return (
    <PlanetsLayout
      title={language === 'hi' ? 'ग्रह, ग्रहण एवं ऋतु गणना' : 'Planets, Eclipses & Seasons'}
      titleHindi="नवग्रह और खगोल विज्ञान"
      subtitle={language === 'hi' ? 'वैदिक ज्योतिष और खगोलीय गणनाओं का संगम' : 'Intersection of Vedic Astrology & Geocentric Astronomy'}
      description={
        language === 'hi'
          ? 'सूर्य, चन्द्रमा और नवग्रहों की वास्तविक स्थिति, गोचर काल, वक्री व अस्त गतियां, सूर्य एवं चन्द्र ग्रहण की सूक्ष्म गणनाएँ, और वैदिक पंचांग के अनुसार ऋतु चक्र व संक्रान्ति काल।'
          : 'Real-time calculations for planetary positions, sign transits, retrograde loops, combustion periods, solar & lunar eclipse parameters, Hindu seasonal cycles, and astronomical solstices.'
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        {links.map((link, idx) => {
          const Icon = link.icon;
          return (
            <Link
              key={idx}
              to={link.path}
              className="group bg-card-bg border border-border-color hover:border-saffron-900 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4 hover:-translate-y-1"
            >
              <div className="space-y-3">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${link.color} text-white flex items-center justify-center shadow-md transform group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-serif font-black text-saffron-900 group-hover:text-amber-800 transition-colors flex items-center gap-1.5">
                    {language === 'hi' ? link.titleHi : link.titleEn}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed mt-1">
                    {language === 'hi' ? link.descHi : link.descEn}
                  </p>
                </div>
              </div>
              
              <div className="text-[10px] font-black text-saffron-900 group-hover:text-amber-800 flex items-center space-x-1 uppercase tracking-widest pt-2 border-t border-border-color/20">
                <span>{language === 'hi' ? 'गणना देखें' : 'View Calculations'}</span>
                <span>→</span>
              </div>
            </Link>
          );
        })}
      </div>
    </PlanetsLayout>
  );
}
