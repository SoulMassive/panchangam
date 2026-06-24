import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PanchangProvider } from './context/PanchangContext';
import Navbar from './components/common/Navbar';
import { JyotishProvider } from './context/JyotishContext';

// Pages
import Home from './pages/Home';
import DailyPanchang from './pages/DailyPanchang';
import MonthPanchang from './pages/MonthPanchang';
import RegionalPanchang from './pages/RegionalPanchang';
import Chandrabalam from './pages/Chandrabalam';
import Vinchudo from './pages/Vinchudo';
import NakshatraPage from './pages/NakshatraPage';
import PanchangUtilities from './pages/PanchangUtilities';
import HinduCalendar from './pages/HinduCalendar';
import RegionalCalendar from './pages/RegionalCalendar';
import MuhuratPages from './pages/MuhuratPages';
import FestivalsPage from './pages/FestivalsPage';
import FestivalDetailPage from './pages/FestivalDetailPage';
import VratsPage from './pages/VratsPage';
import JyotishPages from './pages/JyotishPages';
import AstronomyPages from './pages/AstronomyPages';
import SettingsPage from './pages/SettingsPage';

// Planets Pages
import PlanetsHub from './pages/planets/PlanetsHub';
import PlanetaryPositions from './pages/planets/PlanetaryPositions';
import PlanetTransit from './pages/planets/PlanetTransit';
import PlanetCombustion from './pages/planets/PlanetCombustion';
import PlanetRetrograde from './pages/planets/PlanetRetrograde';
import EclipseDates from './pages/planets/EclipseDates';
import SolarEclipse from './pages/planets/SolarEclipse';
import LunarEclipse from './pages/planets/LunarEclipse';
import IndianSeasons from './pages/planets/IndianSeasons';
import WinterSolstice from './pages/planets/WinterSolstice';
import SummerSolstice from './pages/planets/SummerSolstice';

// Lyrics Pages
import LyricsHome from './pages/lyrics/LyricsHome';
import AartiCollection from './pages/lyrics/AartiCollection';
import ChalisaCollection from './pages/lyrics/ChalisaCollection';
import StotramCollection from './pages/lyrics/StotramCollection';
import AshtakamCollection from './pages/lyrics/AshtakamCollection';
import VedicMantra from './pages/lyrics/VedicMantra';
import VedicYantra from './pages/lyrics/VedicYantra';
import DeitiesNamavali from './pages/lyrics/DeitiesNamavali';
import DurgaSaptashati from './pages/lyrics/DurgaSaptashati';
import Sundarkand from './pages/lyrics/Sundarkand';
import NamaRamayanam from './pages/lyrics/NamaRamayanam';

function Footer() {
  return (
    <footer className="border-t border-border-color bg-card-bg/60 py-8 mt-12 text-center text-xs text-text-secondary/70 font-sans">
      <div className="max-w-7xl mx-auto px-4 space-y-3">
        <p className="font-serif font-black text-saffron-900 dark:text-orange-500 tracking-wider">
          Panchang Almanac — Devotionally Made
        </p>
        <p className="max-w-md mx-auto leading-relaxed">
          Vedic daily panchang calculations, Choghadiya, Hora timings, eclipses, and birth chart generators calculated using standard geocentric mechanics.
        </p>
        <p className="text-[10px] text-text-secondary/40">
          © {new Date().getFullYear()} Panchang Almanac Portal. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

function App() {
  return (
    <PanchangProvider>
      <JyotishProvider>
        <Router>
        <div className="flex flex-col min-h-screen bg-bg-primary text-text-primary transition-colors duration-300">
          <Navbar />
          <main className="flex-1 w-full animate-in fade-in duration-300">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/panchang/daily" element={<DailyPanchang />} />
              <Route path="/panchang/monthly" element={<MonthPanchang />} />
              <Route path="/panchang/chandrabalam" element={<Chandrabalam />} />
              <Route path="/panchang/vinchudo" element={<Vinchudo />} />
              <Route path="/panchang/nakshatra" element={<NakshatraPage />} />
              <Route path="/panchang/utilities" element={<PanchangUtilities />} />
              <Route path="/panchang/:region" element={<RegionalPanchang />} />
              <Route path="/calendar/hindu" element={<RegionalCalendar />} />
              <Route path="/calendars/:calendarType" element={<RegionalCalendar />} />
              <Route path="/muhurat/:muhuratType" element={<MuhuratPages />} />
              <Route path="/festivals" element={<FestivalsPage />} />
              <Route path="/festivals/:festivalType" element={<FestivalsPage />} />
              <Route path="/festivals/hindu/:slug" element={<FestivalDetailPage />} />
              <Route path="/vrats" element={<VratsPage />} />
              <Route path="/vrat/:vratType" element={<VratsPage />} />
              <Route path="/jyotish" element={<JyotishPages />} />
              <Route path="/jyotish/:jyotishType" element={<JyotishPages />} />
              <Route path="/astronomy/sunrise" element={<AstronomyPages />} />
              <Route path="/astronomy/planets" element={<AstronomyPages />} />
              <Route path="/astronomy/eclipse" element={<AstronomyPages />} />
              <Route path="/settings" element={<SettingsPage />} />

              {/* Lyrics Routes */}
              <Route path="/lyrics" element={<LyricsHome />} />
              <Route path="/lyrics/aarti-collection" element={<AartiCollection />} />
              <Route path="/lyrics/aarti/:slug" element={<AartiCollection />} />
              <Route path="/lyrics/chalisa-collection" element={<ChalisaCollection />} />
              <Route path="/lyrics/chalisa/:slug" element={<ChalisaCollection />} />
              <Route path="/lyrics/stotram-collection" element={<StotramCollection />} />
              <Route path="/lyrics/stotram/:slug" element={<StotramCollection />} />
              <Route path="/lyrics/ashtakam-collection" element={<AshtakamCollection />} />
              <Route path="/lyrics/ashtakam/:slug" element={<AshtakamCollection />} />
              <Route path="/lyrics/vedic-mantra" element={<VedicMantra />} />
              <Route path="/lyrics/vedic-mantra/:slug" element={<VedicMantra />} />
              <Route path="/lyrics/vedic-yantra" element={<VedicYantra />} />
              <Route path="/lyrics/vedic-yantra/:slug" element={<VedicYantra />} />
              <Route path="/lyrics/deities-namavali" element={<DeitiesNamavali />} />
              <Route path="/lyrics/deities-namavali/:slug" element={<DeitiesNamavali />} />
              <Route path="/lyrics/durga-saptashati" element={<DurgaSaptashati />} />
              <Route path="/lyrics/durga-saptashati/chapter/:chapterNumber" element={<DurgaSaptashati />} />
              <Route path="/lyrics/sundarkand" element={<Sundarkand />} />
              <Route path="/lyrics/nama-ramayanam" element={<NamaRamayanam />} />

              {/* Planets Routes */}
              <Route path="/planets" element={<PlanetsHub />} />
              <Route path="/planets/planetary-positions" element={<PlanetaryPositions />} />
              <Route path="/planets/planet-transit" element={<PlanetTransit />} />
              <Route path="/planets/planet-combustion" element={<PlanetCombustion />} />
              <Route path="/planets/planet-retrograde" element={<PlanetRetrograde />} />
              <Route path="/planets/eclipse-dates" element={<EclipseDates />} />
              <Route path="/planets/solar-eclipse" element={<SolarEclipse />} />
              <Route path="/planets/lunar-eclipse" element={<LunarEclipse />} />
              <Route path="/planets/indian-seasons" element={<IndianSeasons />} />
              <Route path="/planets/winter-solstice" element={<WinterSolstice />} />
              <Route path="/planets/summer-solstice" element={<SummerSolstice />} />

              <Route path="*" element={<Home />} /> {/* fallback */}
            </Routes>
          </main>
          <Footer />
        </div>
        </Router>
      </JyotishProvider>
    </PanchangProvider>
  );
}

export default App;
