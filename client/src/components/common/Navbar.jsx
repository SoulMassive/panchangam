import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePanchang } from '../../context/PanchangContext';
import { useTranslation } from 'react-i18next';
import { Menu, X, Settings, Sparkles, Search, Mic } from 'lucide-react';
import LiveClock from './LiveClock';
import ThemeToggle from './ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';
import SettingsPanel from './SettingsPanel';

export default function Navbar() {
  const { language } = usePanchang();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Navigation Menu Structure
  const menuItems = [
    {
      label: t('menu.panchang'),
      links: [
        { path: "/panchang/monthly", labelEn: "Month Panchang", labelHi: "मासिक पंचांग" },
        { path: "/panchang/daily", labelEn: "Dainik Panchang", labelHi: "दैनिक पंचांग" },
        { path: "/panchang/assamese", labelEn: "Assamese Panjika", labelHi: "असमिया पंजिका" },
        { path: "/panchang/bengali", labelEn: "Bengali Panjika", labelHi: "बंगाली पंजिका" },
        { path: "/panchang/tamil", labelEn: "Tamil Panchangam", labelHi: "तमिल पंचांगम" },
        { path: "/panchang/odia", labelEn: "Odia Panji", labelHi: "ओड़िया पंजिका" },
        { path: "/panchang/malayalam", labelEn: "Malayalam Panchangam", labelHi: "मलयालम पंचांगम" },
        { path: "/panchang/marathi", labelEn: "Marathi Panchang", labelHi: "मराठी पंचांग" },
        { path: "/panchang/gujarati", labelEn: "Gujarati Panchang", labelHi: "गुजराती पंचांग" },
        { path: "/panchang/kannada", labelEn: "Kannada Panchang", labelHi: "कन्नड़ पंचांग" },
        { path: "/panchang/telugu", labelEn: "Telugu Panchangam", labelHi: "तेलुगु पंचांगम" },
        { path: "/panchang/nepali", labelEn: "Nepali Patro", labelHi: "नेपाली पात्रो" },
        { path: "/panchang/iskcon", labelEn: "ISKCON Panchang", labelHi: "इस्कॉन पंचांग" },
        { path: "/panchang/chandrabalam", labelEn: "Chandrabalam", labelHi: "चन्द्रबलम" },
        { path: "/panchang/utilities", labelEn: "Panchang Utilities", labelHi: "पंचांग उपयोगिताएँ" },
        { path: "/panchang/vinchudo", labelEn: "Vinchudo", labelHi: "विंचुड़ो" },
        { path: "/panchang/nakshatra", labelEn: "Nakshatra", labelHi: "नक्षत्र" }
      ]
    },
    {
      label: t('menu.calendars'),
      links: [
        { path: "/calendars/hindu", labelEn: "Hindu Calendar", labelHi: "हिन्दू कैलेंडर" },
        { path: "/calendars/indian", labelEn: "Indian Calendar", labelHi: "भारतीय कैलेंडर" },
        { path: "/calendars/tamil", labelEn: "Tamil Calendar", labelHi: "तमिल कैलेंडर" },
        { path: "/calendars/malayalam", labelEn: "Malayalam Calendar", labelHi: "मलयालम कैलेंडर" },
        { path: "/calendars/sankranti", labelEn: "Sankranti Calendar", labelHi: "संक्रांति कैलेंडर" },
        { path: "/calendars/diwali", labelEn: "Diwali Calendar", labelHi: "दीपावली कैलेंडर" },
        { path: "/calendars/durga-puja", labelEn: "Durga Puja Calendar", labelHi: "दुर्गा पूजा कैलेंडर" },
        { path: "/calendars/shardiya-navratri", labelEn: "Shardiya Navratri", labelHi: "शारदीय नवरात्रि" },
        { path: "/calendars/chaitra-navratri", labelEn: "Chaitra Navratri", labelHi: "चैत्र नवरात्रि" },
        { path: "/calendars/odia", labelEn: "Odia Calendar", labelHi: "ओड़िया कैलेंडर" },
        { path: "/calendars/bengali", labelEn: "Bengali Calendar", labelHi: "बंगाली कैलेंडर" },
        { path: "/calendars/gujarati", labelEn: "Gujarati Calendar", labelHi: "गुजराती कैलेंडर" },
        { path: "/calendars/marathi", labelEn: "Marathi Calendar", labelHi: "मराठी कैलेंडर" },
        { path: "/calendars/telugu", labelEn: "Telugu Calendar", labelHi: "तेलुगु कैलेंडर" },
        { path: "/calendars/iskcon", labelEn: "ISKCON Calendar", labelHi: "इस्कॉन कैलेंडर" }
      ]
    },
    {
      label: t('menu.muhurat'),
      links: [
        { path: "/muhurat/choghadiya", labelEn: "Choghadiya", labelHi: "चौघड़िया" },
        { path: "/muhurat/hora", labelEn: "Shubha Hora", labelHi: "शुभ होरा" },
        { path: "/muhurat/vivah", labelEn: "Vivah Muhurat", labelHi: "विवाह मुहूर्त" },
        { path: "/muhurat/griha-pravesh", labelEn: "Griha Pravesh", labelHi: "गृह प्रवेश" },
        { path: "/muhurat/property-purchase", labelEn: "Property Purchase", labelHi: "संपत्ति खरीद" },
        { path: "/muhurat/vehicle-purchase", labelEn: "Vehicle Purchase", labelHi: "वाहन खरीद" },
        { path: "/muhurat/lagna-table", labelEn: "Lagna Table", labelHi: "लग्न तालिका" },
        { path: "/muhurat/gowri-panchangam", labelEn: "Gowri Panchangam", labelHi: "गौरी पंचांगम" },
        { path: "/muhurat/jain-pachchakkhan", labelEn: "Jain Pachchakkhan", labelHi: "जैन पचखाण" },
        { path: "/muhurat/rahu-kala", labelEn: "Rahu Kala", labelHi: "राहु काल" },
        { path: "/muhurat/auspicious-yoga", labelEn: "Auspicious Yoga", labelHi: "शुभ योग" },
        { path: "/muhurat/panchaka-rahita", labelEn: "Panchaka Rahita", labelHi: "पंचक रहिता" },
        { path: "/muhurat/abhijit-muhurat", labelEn: "Abhijit Muhurat", labelHi: "अभिजित मुहूर्त" },
        { path: "/muhurat/do-ghati-muhurat", labelEn: "Do Ghati Muhurat", labelHi: "दो घटी मुहूर्त" },
        { path: "/muhurat/shubha-dates", labelEn: "Shubha Dates", labelHi: "शुभ तिथियां" }
      ]
    },
    {
      label: t('menu.festivals'),
      links: [
        { path: "/festivals/top-10", labelEn: "Top 10 Festivals", labelHi: "शीर्ष 10 त्योहार" },
        { path: "/festivals/hindu", labelEn: "Hindu Festivals", labelHi: "हिन्दू त्योहार" },
        { path: "/festivals/tamil", labelEn: "Tamil Festivals", labelHi: "तमिल त्योहार" },
        { path: "/festivals/malayalam", labelEn: "Malayalam Festivals", labelHi: "मलयालम त्योहार" },
        { path: "/festivals/sankranti", labelEn: "Sankranti Festivals", labelHi: "संक्रांति त्योहार" },
        { path: "/festivals/dashavatara", labelEn: "Dashavatara", labelHi: "दशावतार" },
        { path: "/festivals/navdurga", labelEn: "Navdurga", labelHi: "नवदुर्गा" },
        { path: "/festivals/puja-vidhi", labelEn: "Puja Vidhi", labelHi: "पूजा विधि" },
        { path: "/festivals/hindu-deities", labelEn: "Hindu Deities", labelHi: "हिन्दू देवी-देवता" },
        { path: "/festivals/regional-deities", labelEn: "Regional Deities", labelHi: "क्षेत्रीय देवी-देवता" },
        { path: "/festivals/gurus-saints", labelEn: "Gurus and Saints", labelHi: "गुरु और संत" },
        { path: "/festivals/pilgrim-places", labelEn: "Hindu Pilgrim Places", labelHi: "हिन्दू तीर्थ स्थल" },
        { path: "/festivals/vishnu-avatara", labelEn: "24 Vishnu Avatara", labelHi: "24 विष्णु अवतार" }
      ]
    },
    {
      label: t('menu.vrats'),
      links: [
        { path: "/vrat/sankashti-chaturthi", labelEn: "Sankashti Chaturthi", labelHi: "संकष्टी चतुर्थी" },
        { path: "/vrat/ekadashi", labelEn: "Ekadashi Dates", labelHi: "एकादशी तिथियां" },
        { path: "/vrat/dwadashi", labelEn: "Dwadashi Dates", labelHi: "द्वादशी तिथियां" },
        { path: "/vrat/purnima", labelEn: "Purnima Dates", labelHi: "पूर्णिमा तिथियां" },
        { path: "/vrat/amavasya", labelEn: "Amavasya Dates", labelHi: "अमावस्या तिथियां" },
        { path: "/vrat/ganesha-chaturthi", labelEn: "Ganesha Chaturthi", labelHi: "गणेश चतुर्थी" },
        { path: "/vrat/chandra-darshan", labelEn: "Chandra Darshan", labelHi: "चन्द्र दर्शन" },
        { path: "/vrat/pradosham", labelEn: "Pradosham Dates", labelHi: "प्रदोष तिथियां" },
        { path: "/vrat/sankranti-dates", labelEn: "Sankranti Dates", labelHi: "संक्रांति तिथियां" },
        { path: "/vrat/satyanarayana-puja", labelEn: "Satyanarayana Puja", labelHi: "सत्यनारायण पूजा" },
        { path: "/vrat/masik-shivaratri", labelEn: "Masik Shivaratri", labelHi: "मासिक शिवरात्रि" },
        { path: "/vrat/masik-durgashtami", labelEn: "Masik Durgashtami", labelHi: "मासिक दुर्गाष्टमी" },
        { path: "/vrat/masik-kalashtami", labelEn: "Masik Kalashtami", labelHi: "मासिक कालाष्टमी" },
        { path: "/vrat/skanda-sashti", labelEn: "Skanda Sashti", labelHi: "स्कन्द षष्ठी" },
        { path: "/vrat/karthigai", labelEn: "Karthigai Dates", labelHi: "कृत्तिका व्रत" },
        { path: "/vrat/shraddha", labelEn: "Shraddha Dates", labelHi: "श्राद्ध तिथियां" },
        { path: "/vrat/janmashtami-dates", labelEn: "Janmashtami Dates", labelHi: "जन्माष्टमी तिथियां" },
        { path: "/vrat/iskcon-ekadashi", labelEn: "ISKCON Ekadashi", labelHi: "इस्कॉन एकादशी" },
        { path: "/vrat/vrat-katha", labelEn: "Vrat Katha", labelHi: "व्रत कथा" }
      ]
    },
    {
      label: t('menu.jyotish'),
      links: [
        { path: "/jyotish/kundali", labelEn: "Kundali", labelHi: "कुण्डली" },
        { path: "/jyotish/horoscope-match", labelEn: "Horoscope Match", labelHi: "कुंडली मिलान" },
        { path: "/jyotish/gemstone-calculator", labelEn: "Gemstone Calculator", labelHi: "रत्न सुझाव" },
        { path: "/jyotish/rudraksha-calculator", labelEn: "Rudraksha Calculator", labelHi: "रुद्राक्ष सुझाव" },
        { path: "/jyotish/janma-kundali", labelEn: "Janma Kundali", labelHi: "जन्म कुंडली" },
        { path: "/jyotish/rashifal", labelEn: "Rashifal", labelHi: "राशिफल" },
        { path: "/jyotish/moonsign", labelEn: "Moonsign", labelHi: "चन्द्र राशि" },
        { path: "/jyotish/birthstar", labelEn: "Birthstar", labelHi: "जन्म नक्षत्र" },
        { path: "/jyotish/mangal-dosha", labelEn: "Mangal Dosha", labelHi: "मंगल दोष" },
        { path: "/jyotish/kalasarpa-yoga", labelEn: "Kalasarpa Yoga", labelHi: "कालसर्प योग" },
        { path: "/jyotish/shani-sadesati", labelEn: "Shani Sadesati", labelHi: "शनि साढ़े साती" },
        { path: "/jyotish/baby-name-finder", labelEn: "Baby Name Finder", labelHi: "नामकरण अक्षर" },
        { path: "/jyotish/name-initials", labelEn: "Name Initials", labelHi: "नाम का पहला अक्षर" },
        { path: "/jyotish/janma-lagna", labelEn: "Janma Lagna", labelHi: "जन्म लग्न" },
        { path: "/jyotish/sunsign", labelEn: "Sunsign", labelHi: "सूर्य राशि" },
        { path: "/jyotish/shraddha-calculator", labelEn: "Shraddha Calculator", labelHi: "श्राद्ध गणक" },
        { path: "/jyotish/sahasra-chandrodaya", labelEn: "Sahasra Chandrodaya", labelHi: "सहस्र चन्द्रदर्शन" },
        { path: "/jyotish/pancha-pakshi", labelEn: "Pancha Pakshi", labelHi: "पंच पक्षी" },
        { path: "/jyotish/prashnavali", labelEn: "Prashnavali", labelHi: "प्रश्नावली" }
      ]
    },
    {
      label: t('menu.lyrics'),
      links: [
        { path: "/lyrics/aarti-collection", labelEn: "Aarti Collection", labelHi: "आरती संग्रह" },
        { path: "/lyrics/chalisa-collection", labelEn: "Chalisa Collection", labelHi: "चालीसा संग्रह" },
        { path: "/lyrics/stotram-collection", labelEn: "Stotram Collection", labelHi: "स्तोत्रम संग्रह" },
        { path: "/lyrics/ashtakam-collection", labelEn: "Ashtakam Collection", labelHi: "अष्टकम संग्रह" },
        { path: "/lyrics/vedic-mantra", labelEn: "Vedic Mantra", labelHi: "वैदिक मंत्र" },
        { path: "/lyrics/vedic-yantra", labelEn: "Vedic Yantra", labelHi: "वैदिक यंत्र" },
        { path: "/lyrics/deities-namavali", labelEn: "Deities Namavali", labelHi: "देवी-देवता नामावली" },
        { path: "/lyrics/durga-saptashati", labelEn: "Durga Saptashati", labelHi: "दुर्गा सप्तशती" },
        { path: "/lyrics/sundarkand", labelEn: "Sundarkand", labelHi: "सुंदरकांड" },
        { path: "/lyrics/nama-ramayanam", labelEn: "Nama Ramayanam", labelHi: "नाम रामायणम्" }
      ]
    },
    {
      label: t('menu.planets'),
      links: [
        { path: "/planets/planetary-positions", labelEn: "Planetary Positions", labelHi: "ग्रहों की स्थिति" },
        { path: "/planets/planet-transit", labelEn: "Planet Transit", labelHi: "ग्रह गोचर" },
        { path: "/planets/planet-combustion", labelEn: "Planet Combustion", labelHi: "ग्रह अस्त" },
        { path: "/planets/planet-retrograde", labelEn: "Planet Retrograde", labelHi: "ग्रह वक्री" },
        { path: "/planets/eclipse-dates", labelEn: "Eclipse Dates", labelHi: "ग्रहण तिथियां" },
        { path: "/planets/solar-eclipse", labelEn: "Solar Eclipse", labelHi: "सूर्य ग्रहण" },
        { path: "/planets/lunar-eclipse", labelEn: "Lunar Eclipse", labelHi: "चन्द्र ग्रहण" },
        { path: "/planets/indian-seasons", labelEn: "Indian Seasons", labelHi: "भारतीय ऋतुएँ" },
        { path: "/planets/winter-solstice", labelEn: "Winter Solstice", labelHi: "मकर संक्रांति / उत्तरायण" },
        { path: "/planets/summer-solstice", labelEn: "Summer Solstice", labelHi: "कर्क संक्रांति / दक्षिणायन" }
      ]
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const query = searchQuery.toLowerCase();
    
    // Simple routing match based on query
    if (query.includes('panchang')) navigate('/panchang/daily');
    else if (query.includes('calendar') || query.includes('cal')) navigate('/calendars/hindu');
    else if (query.includes('choghadiya')) navigate('/muhurat/choghadiya');
    else if (query.includes('hora')) navigate('/muhurat/hora');
    else if (query.includes('vivah') || query.includes('marri')) navigate('/muhurat/vivah');
    else if (query.includes('griha') || query.includes('house')) navigate('/muhurat/griha-pravesh');
    else if (query.includes('fest') || query.includes('diwal') || query.includes('holi')) navigate('/festivals');
    else if (query.includes('vrat') || query.includes('fast') || query.includes('eka')) navigate('/vrats');
    else if (query.includes('horo') || query.includes('rashi')) navigate('/horoscope/daily');
    else if (query.includes('kundli') || query.includes('chart')) navigate('/astrology/kundli');
    else if (query.includes('match')) navigate('/astrology/match');
    else if (query.includes('sun') || query.includes('set')) navigate('/astronomy/sunrise');
    else if (query.includes('planet') || query.includes('graha')) navigate('/astronomy/planets');
    else if (query.includes('eclipse') || query.includes('grahana')) navigate('/astronomy/eclipse');
    else if (query.includes('ganesh')) navigate('/gods/ganesha');
    else if (query.includes('shiv')) navigate('/gods/shiva');
    else if (query.includes('durga')) navigate('/gods/durga');
    else navigate(`/festivals?search=${searchQuery}`);
    
    setSearchQuery('');
  };

  return (
    <>
      <header className="sticky top-0 z-[80] w-full border-b border-border-color bg-card-bg/95 backdrop-blur-md transition-all font-sans shadow-md">
        {/* Main top bar */}
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          
          {/* Logo / Brand */}
          <Link to="/" className="flex items-center space-x-2 shrink-0">
            {/* Custom Pandit SVG */}
            <div className="bg-saffron-900 text-gold p-1.5 rounded-full flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Priest outline */}
                <circle cx="32" cy="22" r="10" fill="#FFD700" />
                <path d="M12 50C12 40 20 32 32 32C44 32 52 40 52 50V56H12V50Z" fill="#9F2800" stroke="#FFD700" strokeWidth="2" />
                {/* Tilak */}
                <path d="M32 14V22" stroke="#9F2800" strokeWidth="2" />
                <circle cx="32" cy="24" r="1.5" fill="#FFD700" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-bold font-serif leading-tight text-saffron-900 dark:text-orange-500 tracking-tight">
                {t('siteName')}
              </span>
              <span className="text-[9px] uppercase tracking-widest text-text-secondary/70 font-semibold flex items-center">
                <Sparkles className="w-2.5 h-2.5 mr-0.5 text-gold" />
                {t('tagline')}
              </span>
            </div>
          </Link>

          {/* Clock - Desktop */}
          <div className="hidden lg:block">
            <LiveClock />
          </div>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center relative w-full max-w-xs xl:max-w-sm">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-text-secondary/50" />
            <input
              type="text"
              placeholder={t('searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2 rounded-full border border-border-color bg-bg-primary text-text-primary text-xs focus:outline-none focus:ring-1 focus:ring-saffron-900 focus:bg-white"
            />
            <button type="button" className="absolute right-3 top-2.5 text-text-secondary/50 hover:text-saffron-900">
              <Mic className="w-4 h-4" />
            </button>
          </form>

          {/* Actions panel */}
          <div className="flex items-center space-x-2 shrink-0">
            {/* Lang */}
            <LanguageSwitcher />

            {/* Theme */}
            <ThemeToggle />

            {/* Remove Ads button */}
            <button className="hidden sm:flex items-center space-x-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-saffron-900 to-amber-700 text-gold text-xs font-bold hover:shadow-lg transition-all duration-200">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('removeAds')}</span>
            </button>

            {/* Settings button */}
            <button
              onClick={() => setSettingsOpen(true)}
              className="p-2 rounded-full hover:bg-saffron-900/10 text-saffron-900 dark:text-orange-400"
              title="Open Settings"
              id="settings-trigger-btn"
            >
              <Settings className="w-5 h-5" />
            </button>

            {/* Hamburger (Mobile) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full hover:bg-saffron-900/10 text-saffron-900 dark:text-orange-400 xl:hidden"
              id="hamburger-btn"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Live Clock for Mobile */}
        <div className="lg:hidden flex justify-center pb-2 px-4">
          <LiveClock />
        </div>

        {/* Desktop Second Row Navigation */}
        <nav className="hidden xl:block border-t border-border-color/60 bg-bg-secondary/60">
          <div className="max-w-7xl mx-auto px-4 flex justify-between">
            <div className="flex space-x-1">
              {menuItems.map((menu, i) => (
                <div key={i} className="relative group">
                  <button className="px-3 py-3 text-xs font-semibold text-text-primary hover:text-saffron-900 hover:bg-saffron-900/5 transition-all flex items-center space-x-1">
                    <span>{menu.label}</span>
                  </button>
                  {/* Dropdown menu */}
                  {i === 0 ? (
                    <div className="absolute left-0 mt-0 w-[680px] bg-[#F5A623] border border-[#8B1A00] shadow-2xl rounded-b-xl overflow-hidden hidden group-hover:flex z-[90] saffron-dropdown">
                      {[
                        // Col 1
                        [
                          { path: "/panchang/monthly", labelEn: "Month Panchang", labelHi: "मासिक पंचांग" },
                          { path: "/panchang/daily", labelEn: "Dainik Panchang", labelHi: "दैनिक पंचांग" },
                          { path: "/panchang/assamese", labelEn: "Assamese Panjika", labelHi: "असमिया पंजिका" },
                          { path: "/panchang/bengali", labelEn: "Bengali Panjika", labelHi: "बंगाली पंजिका" },
                          { path: "/panchang/tamil", labelEn: "Tamil Panchangam", labelHi: "तमिल पंचांगम" }
                        ],
                        // Col 2
                        [
                          { path: "/panchang/odia", labelEn: "Odia Panji", labelHi: "ओड़िया पंजिका" },
                          { path: "/panchang/malayalam", labelEn: "Malayalam Panchangam", labelHi: "मलयालम पंचांगम" },
                          { path: "/panchang/marathi", labelEn: "Marathi Panchang", labelHi: "मराठी पंचांग" },
                          { path: "/panchang/gujarati", labelEn: "Gujarati Panchang", labelHi: "गुजराती पंचांग" },
                          { path: "/panchang/kannada", labelEn: "Kannada Panchang", labelHi: "कन्नड़ पंचांग" }
                        ],
                        // Col 3
                        [
                          { path: "/panchang/telugu", labelEn: "Telugu Panchangam", labelHi: "तेलुगु पंचांगम" },
                          { path: "/panchang/nepali", labelEn: "Nepali Patro", labelHi: "नेपाली पात्रो" },
                          { path: "/panchang/iskcon", labelEn: "ISKCON Panchang", labelHi: "इस्कॉन पंचांग" },
                          { path: "/panchang/chandrabalam", labelEn: "Chandrabalam", labelHi: "चन्द्रबलम" },
                          { path: "/panchang/utilities", labelEn: "Panchang Utilities", labelHi: "पंचांग उपयोगिताएँ" }
                        ],
                        // Col 4
                        [
                          { path: "/panchang/vinchudo", labelEn: "Vinchudo", labelHi: "विंचुड़ो" },
                          { path: "/panchang/nakshatra", labelEn: "Nakshatra", labelHi: "नक्षत्र" }
                        ]
                      ].map((col, colIdx) => {
                        // Pad column to 5 items to keep height consistent
                        const paddedCol = [...col];
                        while (paddedCol.length < 5) {
                          paddedCol.push({ empty: true });
                        }
                        
                        return (
                          <div key={colIdx} className="flex-1 flex flex-col border-r border-[#8B1A00] last:border-r-0">
                            {paddedCol.map((link, j) => {
                              if (link.empty) {
                                return (
                                  <div 
                                    key={`empty-${j}`} 
                                    className="px-4 py-3 border-b border-[#8B1A00] last:border-b-0 h-12 bg-[#F5A623]"
                                  />
                                );
                              }
                              return (
                                <Link
                                  key={j}
                                  to={link.path}
                                  className="block px-4 py-3 text-xs font-bold text-[#3E1B00] border-b border-[#8B1A00] last:border-b-0 hover:bg-[#E8901A] hover:text-[#FFF8F0] transition-colors h-12 flex items-center bg-[#F5A623]"
                                >
                                  {language === 'hi' ? link.labelHi : link.labelEn}
                                </Link>
                              );
                            })}
                          </div>
                        );
                      })}
                    </div>
                  ) : i === 3 ? (
                    <div className="absolute left-0 mt-0 w-[600px] bg-[#F5A623] border border-[#8B1A00] shadow-2xl rounded-b-xl overflow-hidden hidden group-hover:flex z-[90] saffron-dropdown">
                      {[
                        // Col 1
                        [
                          { path: "/festivals/top-10", labelEn: "Top 10 Festivals", labelHi: "शीर्ष 10 त्योहार" },
                          { path: "/festivals/hindu", labelEn: "Hindu Festivals", labelHi: "हिन्दू त्योहार" },
                          { path: "/festivals/tamil", labelEn: "Tamil Festivals", labelHi: "तमिल त्योहार" },
                          { path: "/festivals/malayalam", labelEn: "Malayalam Festivals", labelHi: "मलयालम त्योहार" },
                          { path: "/festivals/sankranti", labelEn: "Sankranti Festivals", labelHi: "संक्रांति त्योहार" }
                        ],
                        // Col 2
                        [
                          { path: "/festivals/dashavatara", labelEn: "Dashavatara", labelHi: "दशावतार" },
                          { path: "/festivals/navdurga", labelEn: "Navdurga", labelHi: "नवदुर्गा" },
                          { path: "/festivals/puja-vidhi", labelEn: "Puja Vidhi", labelHi: "पूजा विधि" },
                          { path: "/festivals/hindu-deities", labelEn: "Hindu Deities", labelHi: "हिन्दू देवी-देवता" },
                          { path: "/festivals/regional-deities", labelEn: "Regional Deities", labelHi: "क्षेत्रीय देवी-देवता" }
                        ],
                        // Col 3
                        [
                          { path: "/festivals/gurus-saints", labelEn: "Gurus and Saints", labelHi: "गुरु और संत" },
                          { path: "/festivals/pilgrim-places", labelEn: "Hindu Pilgrim Places", labelHi: "हिन्दू तीर्थ स्थल" },
                          { path: "/festivals/vishnu-avatara", labelEn: "24 Vishnu Avatara", labelHi: "24 विष्णु अवतार" }
                        ]
                      ].map((col, colIdx) => {
                        // Pad column to 5 items to keep height consistent
                        const paddedCol = [...col];
                        while (paddedCol.length < 5) {
                          paddedCol.push({ empty: true });
                        }
                        
                        return (
                          <div key={colIdx} className="flex-1 flex flex-col border-r border-[#8B1A00] last:border-r-0">
                            {paddedCol.map((link, j) => {
                              if (link.empty) {
                                return (
                                  <div 
                                    key={`empty-${j}`} 
                                    className="px-4 py-3 border-b border-[#8B1A00] last:border-b-0 h-12 bg-[#F5A623]"
                                  />
                                );
                              }
                              return (
                                <Link
                                  key={j}
                                  to={link.path}
                                  className="block px-4 py-3 text-xs font-bold text-[#2C1008] border-b border-[#8B1A00] last:border-b-0 hover:bg-[#E8901A] hover:text-[#FFF8F0] transition-colors h-12 flex items-center bg-[#F5A623]"
                                >
                                  {language === 'hi' ? link.labelHi : link.labelEn}
                                </Link>
                              );
                            })}
                          </div>
                        );
                      })}
                    </div>
                  ) : i === 7 ? (
                    <div className="absolute left-0 mt-0 w-[450px] bg-[#F5A623] border border-[#8B1A00] shadow-2xl rounded-b-xl overflow-hidden hidden group-hover:flex z-[90] saffron-dropdown">
                      {[
                        // Col 1
                        [
                          { path: "/planets/planetary-positions", labelEn: "Planetary Positions", labelHi: "ग्रहों की स्थिति" },
                          { path: "/planets/planet-transit", labelEn: "Planet Transit", labelHi: "ग्रह गोचर" },
                          { path: "/planets/planet-combustion", labelEn: "Planet Combustion", labelHi: "ग्रह अस्त" },
                          { path: "/planets/planet-retrograde", labelEn: "Planet Retrograde", labelHi: "ग्रह वक्री" },
                          { path: "/planets/eclipse-dates", labelEn: "Eclipse Dates", labelHi: "ग्रहण तिथियां" }
                        ],
                        // Col 2
                        [
                          { path: "/planets/solar-eclipse", labelEn: "Solar Eclipse", labelHi: "सूर्य ग्रहण" },
                          { path: "/planets/lunar-eclipse", labelEn: "Lunar Eclipse", labelHi: "चन्द्र ग्रहण" },
                          { path: "/planets/indian-seasons", labelEn: "Indian Seasons", labelHi: "भारतीय ऋतुएँ" },
                          { path: "/planets/winter-solstice", labelEn: "Winter Solstice", labelHi: "मकर संक्रांति / उत्तरायण" },
                          { path: "/planets/summer-solstice", labelEn: "Summer Solstice", labelHi: "कर्क संक्रांति / दक्षिणायन" }
                        ]
                      ].map((col, colIdx) => (
                        <div key={colIdx} className="flex-1 flex flex-col border-r border-[#8B1A00] last:border-r-0">
                          {col.map((link, j) => (
                            <Link
                              key={j}
                              to={link.path}
                              className="block px-4 py-3 text-xs font-bold text-[#2C1008] border-b border-[#8B1A00] last:border-b-0 hover:bg-[#E8901A] hover:text-[#FFF8F0] transition-colors h-12 flex items-center bg-[#F5A623]"
                            >
                              {language === 'hi' ? link.labelHi : link.labelEn}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  ) : (i === 1 || i === 2) ? (
                    <div className="absolute left-0 mt-0 w-[580px] bg-[#F5A623] border border-[#8B1A00] shadow-2xl rounded-b-xl overflow-hidden hidden group-hover:grid grid-cols-1 md:grid-cols-3 z-[90] saffron-dropdown">
                      {menu.links.map((link, j) => (
                        <Link
                          key={j}
                          to={link.path}
                          className="block px-4 py-3 text-xs font-bold text-[#2C1008] border-r border-b border-[#8B1A00] hover:bg-[#E8901A] hover:text-[#2C1008] transition-colors h-12 flex items-center bg-[#F5A623]"
                        >
                          {language === 'hi' ? link.labelHi : link.labelEn}
                        </Link>
                      ))}
                    </div>
                  ) : i === 4 ? (
                    <div className="absolute left-0 mt-0 w-[800px] bg-[#F5A623] border border-[#8B1A00] shadow-2xl rounded-b-xl overflow-hidden hidden group-hover:flex z-[90] saffron-dropdown">
                      {[
                        // Col 1
                        [
                          { path: "/vrat/sankashti-chaturthi", labelEn: "Sankashti Chaturthi", labelHi: "संकष्टी चतुर्थी" },
                          { path: "/vrat/ekadashi", labelEn: "Ekadashi Dates", labelHi: "एकादशी तिथियां" },
                          { path: "/vrat/dwadashi", labelEn: "Dwadashi Dates", labelHi: "द्वादशी तिथियां" },
                          { path: "/vrat/purnima", labelEn: "Purnima Dates", labelHi: "पूर्णिमा तिथियां" },
                          { path: "/vrat/amavasya", labelEn: "Amavasya Dates", labelHi: "अमावस्या तिथियां" }
                        ],
                        // Col 2
                        [
                          { path: "/vrat/ganesha-chaturthi", labelEn: "Ganesha Chaturthi", labelHi: "गणेश चतुर्थी" },
                          { path: "/vrat/chandra-darshan", labelEn: "Chandra Darshan", labelHi: "चन्द्र दर्शन" },
                          { path: "/vrat/pradosham", labelEn: "Pradosham Dates", labelHi: "प्रदोष तिथियां" },
                          { path: "/vrat/sankranti-dates", labelEn: "Sankranti Dates", labelHi: "संक्रांति तिथियां" },
                          { path: "/vrat/satyanarayana-puja", labelEn: "Satyanarayana Puja", labelHi: "सत्यनारायण पूजा" }
                        ],
                        // Col 3
                        [
                          { path: "/vrat/masik-shivaratri", labelEn: "Masik Shivaratri", labelHi: "मासिक शिवरात्रि" },
                          { path: "/vrat/masik-durgashtami", labelEn: "Masik Durgashtami", labelHi: "मासिक दुर्गाष्टमी" },
                          { path: "/vrat/masik-kalashtami", labelEn: "Masik Kalashtami", labelHi: "मासिक कालाष्टमी" },
                          { path: "/vrat/skanda-sashti", labelEn: "Skanda Sashti", labelHi: "स्कन्द षष्ठी" },
                          { path: "/vrat/karthigai", labelEn: "Karthigai Dates", labelHi: "कृत्तिका व्रत" }
                        ],
                        // Col 4
                        [
                          { path: "/vrat/shraddha", labelEn: "Shraddha Dates", labelHi: "श्राद्ध तिथियां" },
                          { path: "/vrat/janmashtami-dates", labelEn: "Janmashtami Dates", labelHi: "जन्माष्टमी तिथियां" },
                          { path: "/vrat/iskcon-ekadashi", labelEn: "ISKCON Ekadashi", labelHi: "इस्कॉन एकादशी" },
                          { path: "/vrat/vrat-katha", labelEn: "Vrat Katha", labelHi: "व्रत कथा" }
                        ]
                      ].map((col, colIdx) => {
                        // Pad column to 5 items to keep height consistent
                        const paddedCol = [...col];
                        while (paddedCol.length < 5) {
                          paddedCol.push({ empty: true });
                        }
                        
                        return (
                          <div key={colIdx} className="flex-1 flex flex-col border-r border-[#8B1A00] last:border-r-0">
                            {paddedCol.map((link, j) => {
                              if (link.empty) {
                                return (
                                  <div 
                                    key={`empty-${j}`} 
                                    className="px-4 py-3 border-b border-[#8B1A00] last:border-b-0 h-12 bg-[#F5A623]"
                                  />
                                );
                              }
                              return (
                                <Link
                                  key={j}
                                  to={link.path}
                                  className="block px-4 py-3 text-xs font-bold text-[#2C1008] border-b border-[#8B1A00] last:border-b-0 hover:bg-[#E8901A] hover:text-[#FFF8F0] transition-colors h-12 flex items-center bg-[#F5A623]"
                                >
                                  {language === 'hi' ? link.labelHi : link.labelEn}
                                </Link>
                              );
                            })}
                          </div>
                        );
                      })}
                    </div>
                  ) : i === 5 ? (
                    <div className="absolute left-0 mt-0 w-[800px] bg-[#F5A623] border border-[#8B1A00] shadow-2xl rounded-b-xl overflow-hidden hidden group-hover:flex z-[90] saffron-dropdown">
                      {[
                        // Col 1
                        [
                          { path: "/jyotish/kundali", labelEn: "Kundali", labelHi: "कुण्डली" },
                          { path: "/jyotish/horoscope-match", labelEn: "Horoscope Match", labelHi: "कुंडली मिलान" },
                          { path: "/jyotish/gemstone-calculator", labelEn: "Gemstone Calculator", labelHi: "रत्न सुझाव" },
                          { path: "/jyotish/rudraksha-calculator", labelEn: "Rudraksha Calculator", labelHi: "रुद्राक्ष सुझाव" },
                          { path: "/jyotish/janma-kundali", labelEn: "Janma Kundali", labelHi: "जन्म कुंडली" }
                        ],
                        // Col 2
                        [
                          { path: "/jyotish/rashifal", labelEn: "Rashifal", labelHi: "राशिफल" },
                          { path: "/jyotish/moonsign", labelEn: "Moonsign", labelHi: "चन्द्र राशि" },
                          { path: "/jyotish/birthstar", labelEn: "Birthstar", labelHi: "जन्म नक्षत्र" },
                          { path: "/jyotish/mangal-dosha", labelEn: "Mangal Dosha", labelHi: "मंगल दोष" },
                          { path: "/jyotish/kalasarpa-yoga", labelEn: "Kalasarpa Yoga", labelHi: "कालसर्प योग" }
                        ],
                        // Col 3
                        [
                          { path: "/jyotish/shani-sadesati", labelEn: "Shani Sadesati", labelHi: "शनि साढ़े साती" },
                          { path: "/jyotish/baby-name-finder", labelEn: "Baby Name Finder", labelHi: "नामकरण अक्षर" },
                          { path: "/jyotish/name-initials", labelEn: "Name Initials", labelHi: "नाम का पहला अक्षर" },
                          { path: "/jyotish/janma-lagna", labelEn: "Janma Lagna", labelHi: "जन्म लग्न" },
                          { path: "/jyotish/sunsign", labelEn: "Sunsign", labelHi: "सूर्य राशि" }
                        ],
                        // Col 4
                        [
                          { path: "/jyotish/shraddha-calculator", labelEn: "Shraddha Calculator", labelHi: "श्राद्ध गणक" },
                          { path: "/jyotish/sahasra-chandrodaya", labelEn: "Sahasra Chandrodaya", labelHi: "सहस्र चन्द्रदर्शन" },
                          { path: "/jyotish/pancha-pakshi", labelEn: "Pancha Pakshi", labelHi: "पंच पक्षी" },
                          { path: "/jyotish/prashnavali", labelEn: "Prashnavali", labelHi: "प्रश्नावली" }
                        ]
                      ].map((col, colIdx) => {
                        const paddedCol = [...col];
                        while (paddedCol.length < 5) {
                          paddedCol.push({ empty: true });
                        }
                        return (
                          <div key={colIdx} className="flex-1 flex flex-col border-r border-[#8B1A00] last:border-r-0">
                            {paddedCol.map((link, j) => {
                              if (link.empty) {
                                return (
                                  <div 
                                    key={`empty-${j}`} 
                                    className="px-4 py-3 border-b border-[#8B1A00] last:border-b-0 h-12 bg-[#F5A623]"
                                  />
                                );
                              }
                              return (
                                <Link
                                  key={j}
                                  to={link.path}
                                  className="block px-4 py-3 text-xs font-bold text-[#2C1008] border-b border-[#8B1A00] last:border-b-0 hover:bg-[#E8901A] hover:text-[#FFF8F0] transition-colors h-12 flex items-center bg-[#F5A623]"
                                >
                                  {language === 'hi' ? link.labelHi : link.labelEn}
                                </Link>
                              );
                            })}
                          </div>
                        );
                      })}
                    </div>
                  ) : i === 6 ? (
                    <div className="absolute left-0 mt-0 w-[450px] bg-[#F5A623] border border-[#8B1A00] shadow-2xl rounded-b-xl overflow-hidden hidden group-hover:flex z-[90] saffron-dropdown">
                      {[
                        // Col 1
                        [
                          { path: "/lyrics/aarti-collection", labelEn: "Aarti Collection", labelHi: "आरती संग्रह" },
                          { path: "/lyrics/chalisa-collection", labelEn: "Chalisa Collection", labelHi: "चालीसा संग्रह" },
                          { path: "/lyrics/stotram-collection", labelEn: "Stotram Collection", labelHi: "स्तोत्रम संग्रह" },
                          { path: "/lyrics/ashtakam-collection", labelEn: "Ashtakam Collection", labelHi: "अष्टकम संग्रह" },
                          { path: "/lyrics/vedic-mantra", labelEn: "Vedic Mantra", labelHi: "वैदिक मंत्र" }
                        ],
                        // Col 2
                        [
                          { path: "/lyrics/vedic-yantra", labelEn: "Vedic Yantra", labelHi: "वैदिक यंत्र" },
                          { path: "/lyrics/deities-namavali", labelEn: "Deities Namavali", labelHi: "देवी-देवता नामावली" },
                          { path: "/lyrics/durga-saptashati", labelEn: "Durga Saptashati", labelHi: "दुर्गा सप्तशती" },
                          { path: "/lyrics/sundarkand", labelEn: "Sundarkand", labelHi: "सुंदरकांड" },
                          { path: "/lyrics/nama-ramayanam", labelEn: "Nama Ramayanam", labelHi: "नाम रामायणम्" }
                        ]
                      ].map((col, colIdx) => (
                        <div key={colIdx} className="flex-1 flex flex-col border-r border-[#8B1A00] last:border-r-0">
                          {col.map((link, j) => (
                            <Link
                              key={j}
                              to={link.path}
                              className="block px-4 py-3 text-xs font-bold text-[#2C1008] border-b border-[#8B1A00] last:border-b-0 hover:bg-[#E8901A] hover:text-[#FFF8F0] transition-colors h-12 flex items-center bg-[#F5A623]"
                            >
                              {language === 'hi' ? link.labelHi : link.labelEn}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="absolute left-0 mt-0 w-48 bg-card-bg border border-border-color shadow-xl rounded-b-xl overflow-hidden hidden group-hover:block z-[90] solid-dropdown">
                      {menu.links.map((link, j) => (
                        <Link
                          key={j}
                          to={link.path}
                          className="block px-4 py-2.5 text-xs text-text-primary hover:bg-saffron-900 hover:text-white transition-colors"
                        >
                          {language === 'hi' ? link.labelHi : link.labelEn}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </nav>

        {/* Mobile menu expanded */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-card-bg border-t border-border-color max-h-[calc(100vh-5rem)] overflow-y-auto p-4 space-y-4">
            <form onSubmit={handleSearch} className="md:hidden flex items-center relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-text-secondary/50" />
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-border-color bg-bg-primary text-text-primary text-xs"
              />
            </form>
            <div className="space-y-3">
              {menuItems.map((menu, i) => (
                <div key={i} className="space-y-1">
                  <h4 className="text-xs font-bold text-saffron-900 dark:text-orange-400 uppercase tracking-wide px-2">
                    {menu.label}
                  </h4>
                  <div className="grid grid-cols-2 gap-1.5 pl-2">
                    {menu.links.map((link, j) => (
                      <Link
                        key={j}
                        to={link.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-3 py-2 rounded-lg bg-bg-secondary text-xs text-text-primary hover:bg-saffron-900/10 hover:text-saffron-900"
                      >
                        {language === 'hi' ? link.labelHi : link.labelEn}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Remove Ads button for mobile */}
            <button className="w-full flex items-center justify-center space-x-1 py-2.5 rounded-xl bg-gradient-to-r from-saffron-900 to-amber-700 text-gold text-xs font-bold shadow-md">
              <Sparkles className="w-4 h-4 animate-bounce" />
              <span>{t('removeAds')}</span>
            </button>
          </div>
        )}
      </header>

      {/* Settings Panel slide drawer */}
      <SettingsPanel isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
}
