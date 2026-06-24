import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePanchang } from '../context/PanchangContext';
import { getDailyPanchang, formatDecimalHours } from '../utils/calculations/panchangCalc';
import { getZodiacSign } from '../utils/calculations/astroEngine';
import { getNakshatra } from '../utils/calculations/panchang';
import { getFestivalsForDate } from '../utils/festivalDB';
import { Sparkles, Printer, Calendar, ArrowLeftRight, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// Components
import CitySelector from '../components/common/CitySelector';
import DateNavigator from '../components/panchang/DateNavigator';
import PanchangShareBar from '../components/panchang/PanchangShareBar';
import PanchangCard from '../components/panchang/PanchangCard';
import SunMoonTimings from '../components/panchang/SunMoonTimings';

// Regional Database Configurations
const regionalConfigs = {
  odia: {
    titleEn: "Odia Panji",
    titleHi: "ଓଡ଼ିଆ ପଞ୍ଜିକା / ओड़िया पंजिका",
    eraName: "Odia Sana Year",
    eraOffset: -593,
    monthsEn: ["Baisakha", "Jyestha", "Asadha", "Srabana", "Bhadra", "Aswina", "Kartika", "Margasira", "Pausa", "Magha", "Phalguna", "Chaitra"],
    monthsScript: ["ବୈଶାଖ", "ଜ୍ୟେଷ୍ଠ", "ଆଷାଢ଼", "ଶ୍ରାବଣ", "ଭାଦ୍ରବ", "ଆଶ୍ୱିନ", "କାର୍ତ୍ତିକ", "ମାର୍ଗଶିର", "ପୌଷ", "ମାଘ", "ଫାଲ୍‌ଗୁନ", "ଚୈତ୍ର"],
    festivals: [
      { name: "Ratha Yatra (Chariot Festival)", date: "07-07", desc: "Grand chariot procession of Lord Jagannath in Puri." },
      { name: "Raja Parba (Sankranti)", date: "06-14", desc: "Three-day agricultural festival celebrating earth fertility." },
      { name: "Nuakhai (Harvest Festival)", date: "09-08", desc: "Harvest festival of Western Odisha." }
    ],
    scriptLabel: "Odia Script (ଓଡ଼ିଆ)"
  },
  assamese: {
    titleEn: "Assamese Panjika",
    titleHi: "অসমীয়া পঞ্জিকা / असमिया पंजिका",
    eraName: "Assamese Samvat (Bhaskarabda)",
    eraOffset: -593, // starts in Bohag (April 14)
    monthsEn: ["Bohag", "Jeth", "Ahar", "Shaon", "Bhado", "Ahin", "Kati", "Aghon", "Puh", "Magh", "Phagun", "Sot"],
    monthsScript: ["ব’হাগ", "জেঠ", "আহাৰ", "শাওন", "ভাদ", "আহিন", "কাতি", "অঘোণ", "পুহ", "মাঘ", "ফাগুন", "চ’ত"],
    festivals: [
      { name: "Rongali Bihu (Bohag Bihu)", date: "04-14", desc: "Assamese New Year festival celebrating harvest and spring." },
      { name: "Kongali Bihu (Kati Bihu)", date: "10-17", desc: "A quiet festival of lamps in agricultural fields." },
      { name: "Bhogali Bihu (Magh Bihu)", date: "01-14", desc: "Harvest festival of feasting and bonfire building." },
      { name: "Durga Puja (Assam Utsav)", date: "10-11", desc: "Grand regional celebrations of Goddess Durga." }
    ],
    scriptLabel: "Assamese Script (অসমীয়া)"
  },
  bengali: {
    titleEn: "Bengali Panjika",
    titleHi: "বঙালী পঞ্জিকা / बंगाली पंजिका",
    eraName: "Bengali Saal (Bangabda)",
    eraOffset: -593, // starts in Baishakh (April 14)
    monthsEn: ["Baishakh", "Jyaistha", "Ashadha", "Shravana", "Bhadra", "Ashwin", "Kartika", "Agrahayana", "Pausha", "Magha", "Phalguna", "Chaitra"],
    monthsScript: ["বৈশাখ", "জ্যৈষ্ঠ", "আষাঢ়", "শ্রাবণ", "ভাদ্র", "আশ্বিন", "কার্তিক", "অগ্রহায়ণ", "পৌষ", "মাঘ", "ফাল্গুন", "চৈত্র"],
    festivals: [
      { name: "Poila Baishakh (Bengali New Year)", date: "04-14", desc: "Traditional New Year celebrations with Noboborsho feast." },
      { name: "Durga Puja (Maha Saptami onwards)", date: "10-10", desc: "The grandest socio-religious festival of Bengal." },
      { name: "Kali Puja & Diwali", date: "10-31", desc: "Worship of Goddess Kali at midnight with clay lamps." },
      { name: "Jagaddhatri Puja", date: "11-09", desc: "Traditional worship of Goddess Jagaddhatri." },
      { name: "Saraswati Puja", date: "02-13", desc: "Worship of the Goddess of learning." }
    ],
    scriptLabel: "Bengali Script (বাংলা)"
  },
  tamil: {
    titleEn: "Tamil Panchangam",
    titleHi: "तमिल पंचांगम",
    eraName: "Tamil Year Cycle",
    eraOffset: 0,
    monthsEn: ["Chithirai", "Vaikasi", "Aani", "Aadi", "Aavani", "Purattasi", "Aippasi", "Karthigai", "Margazhi", "Thai", "Maasi", "Panguni"],
    monthsScript: ["சித்திரை", "வைகாசி", "ஆனி", "ஆடி", "ஆவணி", "புரட்டாசி", "ஐப்பசி", "கார்த்திகை", "மார்கழி", "தை", "மாசி", "பங்குனி"],
    festivals: [
      { name: "Thai Pongal", date: "01-14", desc: "Four-day harvest festival dedicated to the Sun God." },
      { name: "Puthandu (Tamil New Year)", date: "04-14", desc: "Beginning of the Tamil solar calendar." },
      { name: "Karthigai Deepam", date: "12-14", desc: "Festival of lights observed in Tamil homes." },
      { name: "Aadi Perukku", date: "08-03", desc: "Tribute festival celebrating life-giving monsoon rivers." },
      { name: "Panguni Uthiram", date: "03-24", desc: "Auspicious celestial weddings of Hindu gods." }
    ],
    scriptLabel: "Tamil Script (தமிழ்)"
  },
  malayalam: {
    titleEn: "Malayalam Panchangam",
    titleHi: "मलयालम पंचांगम",
    eraName: "Malayalam Era (Kollavarsham)",
    eraOffset: -825, // starts in Chingam (mid-August)
    monthsEn: ["Chingam", "Kanni", "Thulam", "Vrischikam", "Dhanu", "Makaram", "Kumbham", "Meenam", "Medam", "Edavam", "Mithunam", "Karkidakam"],
    monthsScript: ["ചിങ്ങം", "കന്നി", "തുലാം", "വൃശ്ചികം", "ധനു", "മകരം", "കുംഭം", "മീനം", "മേടം", "ഇടവം", "മിഥുനം", "കർക്കടകം"],
    festivals: [
      { name: "Thiru Onam", date: "09-15", desc: "Harvest festival of Kerala celebrating return of King Mahabali." },
      { name: "Vishu", date: "04-14", desc: "Astrological New Year and spring festival sighting Vishukkani." },
      { name: "Thrissur Pooram", date: "04-28", desc: "The largest elephant and temple festival of Kerala." },
      { name: "Thiruvathira", date: "12-25", desc: "Fasting and dancing dedicated to Lord Shiva and Parvati." }
    ],
    scriptLabel: "Malayalam Script (മലയാളം)"
  },
  marathi: {
    titleEn: "Marathi Panchang",
    titleHi: "मराठी पंचांग",
    eraName: "Shalivahana Shaka Samvat",
    eraOffset: -78,
    monthsEn: ["Chaitra", "Vaisakha", "Jyeshtha", "Ashadha", "Shravana", "Bhadrapada", "Ashwin", "Kartika", "Margashirsha", "Pausha", "Magha", "Phalguna"],
    monthsScript: ["चैत्र", "वैशाख", "ज्येष्ठ", "आषाढ़", "श्रावण", "भाद्रपद", "अश्विन", "कार्तिक", "मार्गशीर्ष", "पौष", "माघ", "फाल्गुन"],
    festivals: [
      { name: "Gudi Padwa", date: "03-29", desc: "Marathi New Year and harvesting festival of Maharashtra." },
      { name: "Ganesh Chaturthi", date: "09-07", desc: "Ten-day grand public festival of Lord Ganesha." },
      { name: "Narali Purnima", date: "08-19", desc: "Coconut day observed by coastal fishing communities." },
      { name: "Bail Pola", date: "09-02", desc: "Thanksgiving festival for bulls and oxen." }
    ],
    scriptLabel: "Devanagari Marathi (मराठी)"
  },
  gujarati: {
    titleEn: "Gujarati Panchang",
    titleHi: "ગુજરાતી પંચાંગ / गुजराती पंचांग",
    eraName: "Vikram Samvat (Gujarati Style)",
    eraOffset: 57, // increments day after Diwali (Bestu Varash)
    monthsEn: ["Kartak", "Magshar", "Posh", "Maha", "Phagun", "Chaitra", "Vaishakh", "Jeth", "Ashadh", "Shravan", "Bhadarvo", "Aaso"],
    monthsScript: ["કારતક", "માગશર", "પોષ", "મહા", "ફાગણ", "ચૈત્ર", "વૈશાখ", "જેઠ", "અષાઢ", "શ્રાવણ", "ભાદરવો", "આસો"],
    festivals: [
      { name: "Bestu Varash (Gujarati New Year)", date: "11-01", desc: "Gujarati New Year starting day after Diwali." },
      { name: "Labh Pancham", date: "11-05", desc: "First working day of the Gujarati business year." },
      { name: "Uttarayan (Kite Festival)", date: "01-14", desc: "Kite flying harvest festival celebrating solar entry into Capricorn." },
      { name: "Dev Diwali", date: "11-15", desc: "Festival of lights for gods." }
    ],
    scriptLabel: "Gujarati Script (ગુજરાતી)"
  },
  kannada: {
    titleEn: "Kannada Panchangam",
    titleHi: "कन्नड़ पंचांगम",
    eraName: "Shalivahana Shaka Samvat",
    eraOffset: -78,
    monthsEn: ["Chaitra", "Vaishakha", "Jyeshtha", "Ashadha", "Shravana", "Bhadrapada", "Ashwayuja", "Kartika", "Margashira", "Pushya", "Magha", "Phalguna"],
    monthsScript: ["ಚೈತ್ರ", "ವೈಶಾಖ", "ಜ್ಯೇಷ್ಠ", "ಆಷಾಢ", "ಶ್ರಾವಣ", "ಭಾದ್ರಪದ", "ಆಶ್ವಯುಜ", "ಕಾರ್ತಿಕ", "ಮಾರ್ಗಶಿರ", "ಪುಷ್ಯ", "ಮಾಘ", "ಫಾಲ್ಗುಣ"],
    festivals: [
      { name: "Yugadi (Ugadi)", date: "03-29", desc: "Deccan New Year festival marking the spring onset." },
      { name: "Gowri-Ganesha Festival", date: "09-06", desc: "Worship of Mother Gowri followed by Lord Ganesha." },
      { name: "Ayudha Puja & Vijayadashami", date: "10-12", desc: "Worship of tools, vehicles and books during Dasara." },
      { name: "Kannada Rajyotsava", date: "11-01", desc: "Karnataka State formation day celebrations." }
    ],
    scriptLabel: "Kannada Script (ಕನ್ನಡ)"
  },
  telugu: {
    titleEn: "Telugu Panchangam",
    titleHi: "तेलुगु पंचांगम",
    eraName: "Shalivahana Shaka Samvat",
    eraOffset: -78,
    monthsEn: ["Chaitra", "Vaisakha", "Jyeshtha", "Ashadha", "Sravana", "Bhadrapada", "Aswayuja", "Kartika", "Margasira", "Pushya", "Magha", "Phalguna"],
    monthsScript: ["చైత్రము", "వైశాఖము", "జ్యేష్ఠము", "ఆషాఢము", "శ్రావణము", "భాద్రపదము", "ఆశ్వయుజము", "కార్తీకము", "మార్గశిరము", "పుష్యము", "మాఘము", "ఫాల్గుణము"],
    festivals: [
      { name: "Ugadi", date: "03-29", desc: "Telugu New Year, drinking traditional Ugadi Pachadi." },
      { name: "Bhogi & Makara Sankranti", date: "01-14", desc: "Harvest festival of bonfires and colourful muggulu." },
      { name: "Sri Rama Navami", date: "04-06", desc: "Marriage celebrations of Lord Rama and Sita in temples." },
      { name: "Karthika Deepotsavam", date: "11-14", desc: "Auspicious lighting of lamps in Shiva and Vishnu temples." }
    ],
    scriptLabel: "Telugu Script (తెలుగు)"
  },
  nepali: {
    titleEn: "Nepali Patro",
    titleHi: "नेपाली पात्रो",
    eraName: "Bikram Sambat (BS)",
    eraOffset: 57, // Starts mid-April (Baishakh 1st)
    monthsEn: ["Baishakh", "Jestha", "Ashadh", "Shrawan", "Bhadra", "Ashwin", "Kartik", "Mangsir", "Poush", "Magh", "Falgun", "Chaitra"],
    monthsScript: ["बैशाख", "जेठ", "असार", "साउन", "भदौ", "असोज", "कार्तिक", "मंसिर", "पुस", "माघ", "फागुन", "चैत"],
    festivals: [
      { name: "Dashain (Maha Astami onwards)", date: "10-10", desc: "Largest national festival of Nepal, receiving Tika." },
      { name: "Tihar (Deepawali)", date: "11-01", desc: "Festival of lights, worshiping crows, dogs, cows, and siblings." },
      { name: "Chhath Puja", date: "11-06", desc: "Worship of the rising and setting Sun at river banks." },
      { name: "Indra Jatra", date: "09-17", desc: "Kathmandu valley street festival of chariots and masked dances." },
      { name: "Gai Jatra", date: "08-20", desc: "Festival of cows remembering departed souls." }
    ],
    scriptLabel: "Nepali Devanagari (नेपाली)"
  },
  iskcon: {
    titleEn: "Vaishnava ISKCON Calendar",
    titleHi: "इस्कॉन पंचांग",
    eraName: "Gaurabda Year",
    eraOffset: -1486, // Caitanya Mahaprabhu appearance (1486 AD)
    monthsEn: ["Kesava", "Narayana", "Madhava", "Govinda", "Visnu", "Madhusudana", "Trivikrama", "Vamana", "Sridhara", "Hrsikesa", "Padmanabha", "Damodara"],
    monthsScript: ["केशव", "नारायण", "माधव", "गोविंद", "विष्णु", "मधुसूदन", "त्रिविक्रम", "वामन", "श्रीधर", "हृषिकेश", "पद्मनाभ", "दामोदर"],
    festivals: [
      { name: "Gaura Purnima", date: "03-05", desc: "Appearance Day of Chaitanya Mahaprabhu, ecstatic kirtans." },
      { name: "Krishna Janmashtami", date: "09-04", desc: "Appearance Day of Lord Krishna, fast till midnight." },
      { name: "Radhashtami", date: "09-10", desc: "Appearance Day of Srimati Radharani, fast till noon." },
      { name: "Srila Prabhupada Vyasa Puja", date: "09-05", desc: "Appearance Day of ISKCON Founder-Acarya." },
      { name: "Rama Navami", date: "04-06", desc: "Appearance Day of Lord Ramachandra, fast till sunset." }
    ],
    scriptLabel: "Sanskrit Devotional"
  }
};

// 60 Tamil Year Cycle names
const tamilYears = [
  "Prabhava", "Vibhava", "Sukla", "Pramodoota", "Prajopti", "Angirasa", "Srimukha", "Bhava", "Yuva", "Dhatu",
  "Eesvara", "Bahudhanya", "Pramathi", "Vikrama", "Vishu", "Chitrabhana", "Subhanu", "Dharana", "Parthiba", "Vyaya",
  "Sarvajith", "Sarvadhari", "Virodhi", "Vikruthi", "Kara", "Nandhana", "Vijaya", "Jaya", "Manmadha", "Dhunmuki",
  "Hevilambi", "Vilambi", "Vikari", "Sarvari", "Plava", "Subakruth", "Sobakruth", "Krodhi", "Visvavasu", "Paridhabhi",
  "Pramadheesa", "Ananda", "Rakshasa", "Nala", "Pingala", "Kalayukthi", "Siddharthi", "Raudhri", "Dunmathi", "Dundubhi",
  "Rudhrothkari", "Raktakshi", "Krodhana", "Akshaya", "Prabhava", "Vibhava", "Sukla", "Pramodoota", "Prajopti", "Angirasa"
];

export default function RegionalPanchang() {
  const { region } = useParams();
  const { selectedCity, language } = usePanchang();
  const { t } = useTranslation();
  const [date, setDate] = useState(new Date());
  const [panchang, setPanchang] = useState(null);
  const [loading, setLoading] = useState(false);

  // Nepali converter widget state
  const [nepaliYear, setNepaliYear] = useState('');
  const [nepaliMonth, setNepaliMonth] = useState('Baishakh');
  const [nepaliDay, setNepaliDay] = useState(1);
  const [convertedGregorian, setConvertedGregorian] = useState('');

  const config = regionalConfigs[region.toLowerCase()] || regionalConfigs.marathi;

  const calculateRegionalPanchang = () => {
    setLoading(true);
    setTimeout(() => {
      const lat = selectedCity.lat;
      const lng = selectedCity.lng;
      const tzOffset = 5.5; // IST
      const data = getDailyPanchang(date, lat, lng, tzOffset);

      // Extract planetary longitudes
      const sunPlanet = data.planets.find(p => p.nameEn === "Sun");
      const sunLon = sunPlanet ? sunPlanet.longitude : 0;
      const sunRashi = getZodiacSign(sunLon);

      // Calculate Regional Month Index based on solar longitude
      const monthIdx = Math.floor(sunLon / 30) % 12;

      // Era Year
      let eraYear = date.getFullYear() + config.eraOffset;
      if (region === 'gujarati') {
        // Gujarati increments VS after Diwali (approx Nov/Oct)
        if (date.getMonth() >= 10) eraYear += 1;
      }

      // Tamil Year Name from 60 year cycle
      let tamilYearName = "";
      if (region === 'tamil') {
        const cycleIdx = (date.getFullYear() - 1987 + 60) % 60;
        tamilYearName = tamilYears[cycleIdx];
      }

      // Check for regional festivals matching the date
      const formattedDate = `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
      const matchingFest = config.festivals.find(f => f.date === formattedDate);

      // Gowri Panchangam slots (Tamil Nadu traditional - sunrise to sunset split into 8 slots)
      const length = data.sunset - data.sunrise;
      const part = length / 8;
      const gowriSequences = [
        ["Amudha", "Uthi", "Chola", "Roga", "Labha", "Kala", "Suga", "Amudha"], // Sunday
        ["Kapala", "Uthi", "Amudha", "Roga", "Chola", "Kala", "Suga", "Kapala"], // Monday
        ["Suga", "Kapala", "Uthi", "Roga", "Amudha", "Kala", "Chola", "Suga"]    // Tuesday etc
      ];
      const gowriSlots = (gowriSequences[date.getDay()] || gowriSequences[0]).map((name, idx) => {
        const start = data.sunrise + idx * part;
        const end = data.sunrise + (idx + 1) * part;
        return {
          name,
          start: formatDecimalHours(start),
          end: formatDecimalHours(end),
          nature: ["Amudha", "Chola", "Labha", "Suga"].includes(name) ? "Good" : "Bad"
        };
      });

      setPanchang({
        ...data,
        eraYear,
        tamilYearName,
        regionalMonth: config.monthsEn[monthIdx],
        regionalMonthScript: config.monthsScript[monthIdx],
        matchingFest,
        gowriSlots
      });
      setLoading(false);
    }, 200);
  };

  useEffect(() => {
    calculateRegionalPanchang();
  }, [date, selectedCity, region]);

  // Nepali converter handler
  const handleNepaliConvert = (e) => {
    e.preventDefault();
    // Simplified BS to AD conversion: BS - 57 years, approx month shifts
    const yr = parseInt(nepaliYear);
    if (!isNaN(yr)) {
      const adYear = yr - 57;
      const monthOffsets = {
        Baishakh: 3, // April
        Jestha: 4, // May
        Ashadh: 5,
        Shrawan: 6,
        Bhadra: 7,
        Ashwin: 8,
        Kartik: 9,
        Mangsir: 10,
        Poush: 11,
        Magh: 0, // Jan
        Falgun: 1, // Feb
        Chaitra: 2 // Mar
      };
      const monthIdx = monthOffsets[nepaliMonth];
      const convDate = new Date(adYear, monthIdx, nepaliDay + 14); // Mid-month offset
      setConvertedGregorian(convDate.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }));
    }
  };

  if (!panchang) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6 font-sans print:p-0 print:m-0">
      
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-border-color pb-4 gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-serif font-black text-saffron-900 tracking-tight flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-gold" />
            <span>{config.titleEn} ({language === 'hi' ? config.titleHi : config.titleEn})</span>
          </h1>
          <p className="text-xs text-text-secondary mt-1">
            Regional calculations computed for <span className="font-semibold text-saffron-900">{selectedCity.name}</span>
          </p>
        </div>

        <div className="flex flex-wrap gap-2 items-center">
          <CitySelector />
          <button
            onClick={() => window.print()}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-full border border-border-color bg-white hover:bg-saffron-900/10 hover:text-saffron-900 text-xs font-bold text-text-primary transition-all"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>
        </div>
      </div>

      {/* Date Navigator */}
      <DateNavigator date={date} onChange={setDate} />

      {/* Share Bar */}
      <PanchangShareBar title={config.titleEn} date={date} />

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* LEFT 2 COLUMNS: Regional details, Month/Year parameters */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Era & Month Banner */}
          <div className="w-full rounded-2xl bg-gradient-to-br from-amber-700 via-saffron-900 to-stone-900 border border-saffron-850 p-6 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="px-2 py-0.5 rounded bg-gold text-saffron-900 text-[10px] font-black uppercase tracking-wider">
                {config.eraName}
              </span>
              <h2 className="text-3xl font-serif font-bold text-gold mt-1">
                {panchang.regionalMonth} ({panchang.regionalMonthScript})
              </h2>
              <p className="text-xs text-stone-200">
                Transliterated Month: {panchang.regionalMonth} | Year: {panchang.eraYear}
              </p>
            </div>

            <div className="border-l border-white/10 pl-6 space-y-1 text-left">
              <div className="text-[10px] uppercase font-bold text-stone-400">Regional Script Label</div>
              <div className="text-lg font-bold text-gold font-serif">{panchang.regionalMonthScript}</div>
              {region === 'tamil' && (
                <div className="text-xs text-stone-200 mt-1 font-semibold">Tamil Year: {panchang.tamilYearName}</div>
              )}
            </div>
          </div>

          {/* Regional Festivals */}
          <h2 className="text-lg font-serif font-black text-text-primary border-b border-border-color/30 pb-2">
            Regional Observations & Festivals
          </h2>
          <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs text-left">
            {panchang.matchingFest ? (
              <div className="bg-saffron-900/5 border-l-4 border-l-saffron-900 p-4 rounded-xl space-y-2">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-saffron-900 text-sm">{panchang.matchingFest.name}</h4>
                  <span className="text-[9px] bg-saffron-900 text-white font-bold px-2 py-0.5 rounded-full">Observed Today</span>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">{panchang.matchingFest.desc}</p>
              </div>
            ) : (
              <div className="text-xs text-text-secondary">
                No specific festivals matching this date in the {config.titleEn} database.
              </div>
            )}
            
            {/* List all configuration festivals for reference */}
            <div className="mt-4 pt-4 border-t border-border-color/30">
              <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary/70 mb-2">Major Regional Holidays list:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {config.festivals.map((f, i) => (
                  <div key={i} className="p-2.5 rounded-lg border border-border-color/40 bg-bg-secondary/40 text-left">
                    <span className="font-bold text-text-primary block">{f.name}</span>
                    <span className="text-[10px] text-saffron-900 font-semibold">Approx Date: {f.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tithi, Nakshatra, Yoga, Karana */}
          <h2 className="text-lg font-serif font-black text-text-primary border-b border-border-color/30 pb-2">
            Almanac Elements (Panchangam)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <PanchangCard label="Tithi" value={panchang.tithi.name} endTime={panchang.tithi.endTime} isAuspicious={true} />
            <PanchangCard label="Nakshatra" value={panchang.nakshatra.name} endTime={panchang.nakshatra.endTime} isAuspicious={true} />
            <PanchangCard label="Yoga" value={panchang.yoga.name} endTime={panchang.yoga.endTime} isAuspicious={true} />
            <PanchangCard label="Karana" value={panchang.karana.name} endTime="Active" isAuspicious={true} />
          </div>

          {/* Rise & Set Grid */}
          <SunMoonTimings
            sunrise={panchang.sunrise}
            sunset={panchang.sunset}
            moonrise={panchang.moonrise}
            moonset={panchang.moonset}
            timezone="Asia/Kolkata"
          />

        </div>

        {/* RIGHT COLUMN: Specific widgets (Gowri Table or Nepali Date Converter) */}
        <div className="space-y-6">
          
          {/* Tamil Specific Gowri Panchangam */}
          {region === 'tamil' && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs text-left space-y-4">
              <div className="border-b border-border-color/30 pb-2">
                <h3 className="font-serif font-bold text-sm text-saffron-900">Gowri Panchangam (கௌரி பஞ்சாங்கம்)</h3>
                <p className="text-[10px] text-text-secondary/70">Auspicious and inauspicious solar divisions of the day.</p>
              </div>
              <div className="divide-y divide-border-color/30 text-xs">
                {panchang.gowriSlots.map((slot, i) => (
                  <div key={i} className="flex justify-between items-center py-2.5">
                    <div>
                      <span className="font-bold text-text-primary capitalize">{slot.name}</span>
                      <span className="text-[9px] text-text-secondary/60 block">{slot.start} - {slot.end}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${slot.nature === 'Good' ? 'bg-green-150 text-green-700' : 'bg-red-150 text-red-700'}`}>
                      {slot.nature === 'Good' ? 'Auspicious' : 'Inauspicious'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Nepali Specific Date Converter */}
          {region === 'nepali' && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs text-left space-y-4">
              <div className="border-b border-border-color/30 pb-2">
                <h3 className="font-serif font-bold text-sm text-saffron-900">Nepali BS ↔ AD Date Converter</h3>
                <p className="text-[10px] text-text-secondary/70">Convert Bikram Sambat dates to Gregorian calendar dates.</p>
              </div>
              <form onSubmit={handleNepaliConvert} className="space-y-3 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-text-secondary">Nepali Year (BS)</label>
                  <input
                    type="number"
                    value={nepaliYear}
                    onChange={(e) => setNepaliYear(e.target.value)}
                    placeholder="e.g. 2083"
                    className="w-full p-2 rounded-lg border border-border-color bg-bg-primary text-text-primary focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-text-secondary">Nepali Month</label>
                  <select
                    value={nepaliMonth}
                    onChange={(e) => setNepaliMonth(e.target.value)}
                    className="w-full p-2 rounded-lg border border-border-color bg-bg-primary text-text-primary focus:outline-none"
                  >
                    {config.monthsEn.map((m, i) => (
                      <option key={i} value={m}>{m}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-text-secondary">Nepali Day</label>
                  <input
                    type="number"
                    value={nepaliDay}
                    onChange={(e) => setNepaliDay(e.target.value)}
                    min="1"
                    max="32"
                    className="w-full p-2 rounded-lg border border-border-color bg-bg-primary text-text-primary focus:outline-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-1 py-2 rounded-xl bg-saffron-900 text-gold text-xs font-bold hover:shadow-md transition-shadow"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" />
                  <span>Convert to AD</span>
                </button>
              </form>

              {convertedGregorian && (
                <div className="p-3 bg-saffron-900/5 rounded-xl text-xs text-left border border-saffron-900/20">
                  <span className="font-semibold text-text-secondary block">Gregorian AD Date:</span>
                  <span className="font-bold text-saffron-900 text-sm mt-0.5 block">{convertedGregorian}</span>
                </div>
              )}
            </div>
          )}

          {/* ISKCON Specific Vaishnava fasting notifications */}
          {region === 'iskcon' && (
            <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs text-left space-y-4">
              <div className="border-b border-border-color/30 pb-2">
                <h3 className="font-serif font-bold text-sm text-saffron-900">Vaishnava Ekadashi rules</h3>
                <p className="text-[10px] text-text-secondary/70">Fasting rules for Vaishnavas.</p>
              </div>
              <div className="space-y-3 text-xs leading-relaxed">
                <div className="p-3 bg-amber-500/10 border-l-4 border-l-amber-600 rounded text-amber-800">
                  <span className="font-bold block">Next Ekadashi Fasting:</span>
                  <span>Fast on Ekadashi tithi (11th lunar day). Break fast (Parana) next morning during Dwadashi tithi.</span>
                </div>
                <div className="space-y-2">
                  <span className="font-bold text-text-primary block">Chaturmasya Rules:</span>
                  <ul className="list-disc pl-4 text-text-secondary space-y-1">
                    <li>1st Month: Fasting from leafy greens</li>
                    <li>2nd Month: Fasting from yogurt</li>
                    <li>3rd Month: Fasting from milk</li>
                    <li>4th Month: Fasting from mustard oil & urad dal</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Location details card */}
          <div className="bg-card-bg border border-border-color rounded-2xl p-5 shadow-xs text-left space-y-2">
            <h3 className="font-serif font-bold text-sm text-text-primary">Calculation parameters</h3>
            <div className="text-xs text-text-secondary space-y-1">
              <p>Latitude: {selectedCity.lat.toFixed(4)}° N</p>
              <p>Longitude: {selectedCity.lng.toFixed(4)}° E</p>
              <p>Timezone: GMT+05:30 (India)</p>
              <p>Ephemeris: Lahiri Ayanamsha (Sidereal)</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
