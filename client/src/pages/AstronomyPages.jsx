import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { usePanchang } from '../context/PanchangContext';
import { getDailyPanchang, formatDecimalHours } from '../utils/calculations/panchangCalc';
import PlanetTable from '../components/astronomy/PlanetTable';
import PlanetWheel from '../components/astronomy/PlanetWheel';
import SunArcDiagram from '../components/panchang/SunArcDiagram';
import { Sun, Moon, Sparkles, Calendar, Clock, ShieldAlert } from 'lucide-react';

export default function AstronomyPages() {
  const { selectedCity } = usePanchang();
  const location = useLocation();
  const [panchang, setPanchang] = useState(null);
  const [weekData, setWeekData] = useState([]);

  useEffect(() => {
    const lat = selectedCity.lat;
    const lng = selectedCity.lng;
    const tzOffset = 5.5; // IST
    const today = new Date();
    
    const data = getDailyPanchang(today, lat, lng, tzOffset);
    setPanchang(data);

    // Generate 7-day calendar sunrise sunset details
    const weekArr = [];
    for (let i = 0; i < 7; i++) {
      const targetDate = new Date();
      targetDate.setDate(today.getDate() + i);
      const dayPanchang = getDailyPanchang(targetDate, lat, lng, tzOffset);
      weekArr.push(dayPanchang);
    }
    setWeekData(weekArr);
  }, [selectedCity]);

  const getActiveTab = () => {
    const path = location.pathname;
    if (path.includes('sunrise')) return 'sunrise';
    if (path.includes('planets')) return 'planets';
    if (path.includes('eclipse')) return 'eclipse';
    return 'sunrise';
  };

  const activeTab = getActiveTab();

  const tabLinks = [
    { id: "sunrise", path: "/astronomy/sunrise", label: "Sunrise/Sunset", labelHi: "सूर्योदय गणक" },
    { id: "planets", path: "/astronomy/planets", label: "Planetary Positions", labelHi: "ग्रहों की स्थिति" },
    { id: "eclipse", path: "/astronomy/eclipse", label: "Eclipses Calendar", labelHi: "ग्रहण कैलेंडर" }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6 font-sans">
      
      {/* Navigation Header */}
      <div className="border-b border-border-color/30 pb-4 space-y-4">
        <h2 className="text-xl font-serif font-black text-text-primary">
          Astronomical Coordinates (खगोल विज्ञान)
        </h2>
        
        <div className="flex flex-wrap gap-2">
          {tabLinks.map(tab => (
            <Link
              key={tab.id}
              to={tab.path}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${activeTab === tab.id ? 'bg-saffron-900 border-saffron-900 text-white' : 'bg-card-bg border-border-color text-text-primary hover:bg-saffron-900/10'}`}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Content Renderer */}
      {panchang && (
        <div className="animate-in fade-in duration-200">
          
          {/* SUNRISE/SUNSET VIEW */}
          {activeTab === 'sunrise' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Sun Arc Tracker */}
              <div className="lg:col-span-1">
                <SunArcDiagram sunrise={panchang.sunrise} sunset={panchang.sunset} timezone="Asia/Kolkata" />
              </div>

              {/* 7-Day Table */}
              <div className="lg:col-span-2 bg-card-bg border border-border-color rounded-2xl p-5 shadow-sm space-y-4">
                <h3 className="font-serif font-bold text-text-primary text-sm flex items-center">
                  <Sun className="w-4 h-4 text-saffron-900 mr-2" />
                  <span>7-Day Sun and Moon Ephemeris ({selectedCity.name})</span>
                </h3>
                
                <div className="overflow-x-auto text-xs">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border-color/50 text-text-secondary/70">
                        <th className="py-2.5 px-2 font-semibold">Date</th>
                        <th className="py-2.5 px-2 font-semibold">Sunrise</th>
                        <th className="py-2.5 px-2 font-semibold">Sunset</th>
                        <th className="py-2.5 px-2 font-semibold">Moonrise</th>
                        <th className="py-2.5 px-2 font-semibold">Moonset</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-color/20 text-text-primary font-medium">
                      {weekData.map((d, i) => (
                        <tr key={i} className="hover:bg-bg-primary/50">
                          <td className="py-3 px-2 font-bold text-saffron-900">
                            {d.date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                          </td>
                          <td className="py-3 px-2 tabular-nums">{formatDecimalHours(d.sunrise)}</td>
                          <td className="py-3 px-2 tabular-nums">{formatDecimalHours(d.sunset)}</td>
                          <td className="py-3 px-2 tabular-nums">{formatDecimalHours(d.moonrise)}</td>
                          <td className="py-3 px-2 tabular-nums">{formatDecimalHours(d.moonset)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* PLANETARY COORDINATES */}
          {activeTab === 'planets' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <PlanetWheel planets={panchang.planets} />
              <PlanetTable planets={panchang.planets} />
            </div>
          )}

          {/* ECLIPSE CALENDAR */}
          {activeTab === 'eclipse' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { type: "Total Solar Eclipse", date: "August 12, 2026", time: "17:42 UTC", visibility: "Arctic, Greenland, Iceland, Spain", sutak: "Starts 12 hours before eclipse", description: "This eclipse will be visible from northern regions of Spain and western Europe. The path of totality will sweep across Iceland." },
                { type: "Penumbral Lunar Eclipse", date: "August 28, 2026", time: "04:18 UTC", visibility: "Americas, Europe, Africa", sutak: "Starts 9 hours before eclipse", description: "Vedic astrology considers penumbral eclipses to have minor spiritual effects, but standard precautions (sutak rituals) are followed in traditional temples." }
              ].map((e, idx) => (
                <div key={idx} className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="flex justify-between items-center border-b border-border-color/30 pb-3">
                    <div className="flex items-center space-x-2 text-rose-800">
                      <ShieldAlert className="w-5 h-5" />
                      <h4 className="font-serif font-black">{e.type}</h4>
                    </div>
                    <span className="px-2.5 py-0.5 rounded text-[8px] font-black uppercase bg-red-500 text-white">Upcoming</span>
                  </div>
                  <div className="text-xs text-text-primary space-y-2">
                    <p className="text-text-secondary/80">{e.description}</p>
                    <div className="grid grid-cols-2 gap-2 bg-bg-primary p-3 rounded-xl border border-border-color/40 mt-2 font-semibold">
                      <div>
                        <span className="text-[10px] text-text-secondary/70 block">Eclipse Date</span>
                        <span>{e.date}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-text-secondary/70 block">Eclipse Time</span>
                        <span>{e.time}</span>
                      </div>
                    </div>
                    <p className="font-bold text-rose-800 text-[11px] pt-1">Sutak Period: {e.sutak}</p>
                    <p className="text-[10px] text-text-secondary/70">Visibility regions: {e.visibility}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      )}

    </div>
  );
}
