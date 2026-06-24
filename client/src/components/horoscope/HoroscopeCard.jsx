import React, { useState, useEffect } from 'react';
import { usePanchang } from '../../context/PanchangContext';
import { Sparkles, Briefcase, Heart, Coins, ShieldAlert } from 'lucide-react';

export default function HoroscopeCard() {
  const { language } = usePanchang();
  const [selectedRashi, setSelectedRashi] = useState('Aries');
  const [predictions, setPredictions] = useState(null);
  const [loading, setLoading] = useState(false);

  const rashis = [
    { name: "Aries", sanskrit: "Mesha", symbol: "♈", element: "Fire" },
    { name: "Taurus", sanskrit: "Vrishabha", symbol: "♉", element: "Earth" },
    { name: "Gemini", sanskrit: "Mithuna", symbol: "♊", element: "Air" },
    { name: "Cancer", sanskrit: "Karka", symbol: "♋", element: "Water" },
    { name: "Leo", sanskrit: "Simha", symbol: "♌", element: "Fire" },
    { name: "Virgo", sanskrit: "Kanya", symbol: "♍", element: "Earth" },
    { name: "Libra", sanskrit: "Tula", symbol: "♎", element: "Air" },
    { name: "Scorpio", sanskrit: "Vrishchika", symbol: "♏", element: "Water" },
    { name: "Sagittarius", sanskrit: "Dhanu", symbol: "♐", element: "Fire" },
    { name: "Capricorn", sanskrit: "Makara", symbol: "♑", element: "Earth" },
    { name: "Aquarius", sanskrit: "Kumbha", symbol: "♒", element: "Air" },
    { name: "Pisces", sanskrit: "Meena", symbol: "♓", element: "Water" }
  ];

  // Local fallback predictions database in case API fails
  const localFallback = {
    Aries: { sanskrit: "Mesha", symbol: "♈", general: "Today brings dynamic energy and fresh perspectives. You will find success in starting new projects.", career: "Opportunities for leadership will arise. Be proactive but avoid impulsive decisions.", finance: "Keep a tab on unnecessary expenditures. An old investment might yield small gains today.", love: "Communication is key. Share your feelings honestly with your partner." },
    Taurus: { sanskrit: "Vrishabha", symbol: "♉", general: "Patience and stability will be your strengths today. Focus on completing pending tasks.", career: "A productive day at work. Your dedication will be appreciated.", finance: "Good day for planning long-term investments. Property matters look favorable.", love: "Your partner will offer strong emotional support. Enjoy a quiet evening." },
    Gemini: { sanskrit: "Mithuna", symbol: "♊", general: "A day filled with intellectual curiosity and social interactions. Keep focus sharp.", career: "Excellent day for meetings, brainstorming, and writing.", finance: "Steady finances. A friend might seek financial advice.", love: "Interesting conversations will spice up your relationship." },
    Cancer: { sanskrit: "Karka", symbol: "♋", general: "Listen to your intuition today. Spend some quality time with family.", career: "Work demands caution. Do not get involved in office politics.", finance: "A day to conserve wealth. Refrain from major purchases.", love: "Deep emotional connections will strengthen. Show appreciation." },
    Leo: { sanskrit: "Simha", symbol: "♌", general: "Your charisma is at an all-time high. Express your ideas boldly.", career: "Recognition or praise at work is likely. Pitch creative ideas.", finance: "Wealth inflows are indicated. You might spend on self-improvement.", love: "Romance is in the air. A creative gesture will delight your loved loved." },
    Virgo: { sanskrit: "Kanya", symbol: "♍", general: "An analytical approach will help you solve complex problems today.", career: "Detail-oriented tasks will succeed. Organize your schedule.", finance: "Budgeting will bring peace of mind. Avoid speculative trading.", love: "Practical conversations about the future are favored." },
    Libra: { sanskrit: "Tula", symbol: "♎", general: "Balance and harmony will prevail. Great day to resolve conflicts.", career: "Teamwork will lead to success. Collaborative projects progress.", finance: "Moderate day. You might receive pending dues.", love: "Relationships are harmonious. Good time for a date." },
    Scorpio: { sanskrit: "Vrishchika", symbol: "♏", general: "Intensity and determination define your day. Deep transformations.", career: "Research and investigation tasks will yield breakthroughs.", finance: "Secret gains or sudden cash flow is possible.", love: "Passionate emotions. Avoid being possessive; give space." },
    Sagittarius: { sanskrit: "Dhanu", symbol: "♐", general: "Optimism and adventure are calling you. Expand horizons.", career: "Great day for training, teaching, or traveling.", finance: "Expenses on travel or learning are indicated.", love: "A shared journey or intellectual debate brings you closer." },
    Capricorn: { sanskrit: "Makara", symbol: "♑", general: "Hard work and discipline will lay the foundation for rewards.", career: "Heavy workload but you have the stamina to handle it.", finance: "Financial stability. Save for future security.", love: "Commitment and reliability are highlighted." },
    Aquarius: { sanskrit: "Kumbha", symbol: "♒", general: "Innovation and original thinking will set you apart.", career: "A good day for tech-related projects or networking.", finance: "Gains through group activities or social networks.", love: "Friendly, open approach in love. Seek friendship." },
    Pisces: { sanskrit: "Meena", symbol: "♓", general: "Your creativity and empathy are highly active today.", career: "Artistic and compassionate works will flourish.", finance: "Inflows look good, check spending on emotional impulses.", love: "Highly romantic and dreamy day. Connect spiritually." }
  };

  useEffect(() => {
    const fetchPrediction = async () => {
      setLoading(true);
      try {
        const res = await fetch(`http://localhost:5000/api/horoscope?rashi=${selectedRashi}&lang=${language}`);
        const data = await res.json();
        if (data.success && data.prediction) {
          setPredictions(data.prediction);
        } else {
          setPredictions(localFallback[selectedRashi]);
        }
      } catch (err) {
        // Fallback to offline mock dictionary
        setPredictions(localFallback[selectedRashi]);
      }
      setLoading(false);
    };

    fetchPrediction();
  }, [selectedRashi, language]);

  return (
    <div className="w-full flex flex-col gap-6 font-sans">
      
      {/* 12 Rashi Selection Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
        {rashis.map((r) => (
          <button
            key={r.name}
            onClick={() => setSelectedRashi(r.name)}
            className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all duration-200 ${selectedRashi === r.name ? 'border-saffron-900 bg-saffron-900/10 scale-105 shadow-md' : 'border-border-color bg-card-bg hover:scale-102 hover:border-saffron-900/30'}`}
          >
            <span className="text-2xl mb-1 text-saffron-900 dark:text-orange-400">{r.symbol}</span>
            <span className="text-xs font-bold text-text-primary">{language === 'hi' ? r.sanskrit : r.name}</span>
            <span className="text-[9px] text-text-secondary/70 uppercase font-semibold">{r.name}</span>
          </button>
        ))}
      </div>

      {/* Prediction Details Card */}
      {predictions && (
        <div className="bg-card-bg border border-border-color rounded-2xl p-6 shadow-sm flex flex-col md:flex-row gap-6 relative overflow-hidden">
          
          {/* Saffron side border decoration */}
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-saffron-900"></div>

          {/* Rashi Header Info */}
          <div className="flex flex-col items-center justify-center bg-bg-primary border border-border-color/40 p-6 rounded-2xl w-full md:w-48 text-center shrink-0">
            <span className="text-6xl text-saffron-900 mb-2">{predictions.symbol}</span>
            <h4 className="text-lg font-serif font-black text-text-primary">
              {language === 'hi' ? predictions.sanskrit : selectedRashi}
            </h4>
            <span className="text-xs text-text-secondary">
              {language === 'hi' ? selectedRashi : predictions.sanskrit}
            </span>
          </div>

          {/* Daily Forecast Texts */}
          <div className="flex-1 space-y-4">
            
            {/* General Prediction */}
            <div className="space-y-1">
              <div className="flex items-center space-x-1.5 text-saffron-900 text-sm font-bold">
                <Sparkles className="w-4 h-4 animate-pulse" />
                <span>General Forecast</span>
              </div>
              <p className="text-xs leading-relaxed text-text-primary">
                {predictions.general}
              </p>
            </div>

            {/* Sub-areas Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-border-color/30">
              
              {/* Career */}
              <div className="space-y-1">
                <div className="flex items-center space-x-1.5 text-amber-800 text-xs font-bold">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Career & Work</span>
                </div>
                <p className="text-[11px] leading-relaxed text-text-secondary">
                  {predictions.career}
                </p>
              </div>

              {/* Finance */}
              <div className="space-y-1">
                <div className="flex items-center space-x-1.5 text-green-700 dark:text-green-400 text-xs font-bold">
                  <Coins className="w-3.5 h-3.5" />
                  <span>Money & Finance</span>
                </div>
                <p className="text-[11px] leading-relaxed text-text-secondary">
                  {predictions.finance}
                </p>
              </div>

              {/* Love */}
              <div className="space-y-1">
                <div className="flex items-center space-x-1.5 text-rose-700 dark:text-rose-400 text-xs font-bold">
                  <Heart className="w-3.5 h-3.5" />
                  <span>Love & Family</span>
                </div>
                <p className="text-[11px] leading-relaxed text-text-secondary">
                  {predictions.love}
                </p>
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
