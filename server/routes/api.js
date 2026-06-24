import express from 'express';
import mongoose from 'mongoose';
import UserPreference from '../models/UserPreference.js';
import { getDailyPanchang } from '../../client/src/utils/calculations/panchangCalc.js';
import { getFestivalsForDate, getUpcomingFestivals } from '../../client/src/utils/festivalDB.js';
import { searchCities, getCityById } from '../../client/src/utils/cityData.js';

const router = express.Router();

// Mock Horoscope Predictions database for 12 Rashis
const horoscopePredictions = {
  en: {
    Aries: {
      sanskrit: "Mesha",
      symbol: "♈",
      general: "Today brings dynamic energy and fresh perspectives. You will find success in starting new projects.",
      career: "Opportunities for leadership will arise. Be proactive but avoid impulsive decisions.",
      finance: "Keep a tab on unnecessary expenditures. An old investment might yield small gains today.",
      love: "Communication is key. Share your feelings honestly with your partner to avoid misunderstandings."
    },
    Taurus: {
      sanskrit: "Vrishabha",
      symbol: "♉",
      general: "Patience and stability will be your strengths today. Focus on completing pending tasks.",
      career: "A productive day at work. Your dedication will be appreciated by seniors.",
      finance: "Good day for planning long-term investments. Property matters look favorable.",
      love: "Your partner will offer strong emotional support. Enjoy a quiet evening together."
    },
    Gemini: {
      sanskrit: "Mithuna",
      symbol: "♊",
      general: "A day filled with intellectual curiosity and social interactions. Keep your focus sharp.",
      career: "Excellent day for meetings, brainstorming, and writing. Avoid multi-tasking excessively.",
      finance: "Steady finances. A friend might seek financial advice or a minor loan.",
      love: "Interesting conversations will spice up your relationship. Single Geminis might meet someone intellectual."
    },
    Cancer: {
      sanskrit: "Karka",
      symbol: "♋",
      general: "Listen to your intuition today. Spend some quality time with family to recharge.",
      career: "Work demands caution. Do not get involved in office politics. Stay neutral.",
      finance: "A day to conserve wealth. Refrain from major purchases or signing agreements.",
      love: "Deep emotional connections will strengthen. Show appreciation for the small things your partner does."
    },
    Leo: {
      sanskrit: "Simha",
      symbol: "♌",
      general: "Your charisma is at an all-time high. Go ahead and express your ideas boldly.",
      career: "Recognition or praise at work is likely. A perfect time to pitch creative ideas.",
      finance: "Wealth inflows are indicated. You might spend on luxury or self-improvement.",
      love: "Romance is in the air. A creative gesture will delight your loved one. Singles feel confident."
    },
    Virgo: {
      sanskrit: "Kanya",
      symbol: "♍",
      general: "An analytical approach will help you solve complex problems today. Stay organized.",
      career: "Detail-oriented tasks will succeed. A good day to clean up your workspace and schedule.",
      finance: "Budgeting will bring peace of mind. Avoid speculative trading today.",
      love: "Practical conversations about the future are favored. Help your partner resolve a practical issue."
    },
    Libra: {
      sanskrit: "Tula",
      symbol: "♎",
      general: "Balance and harmony will prevail. A great day to resolve old conflicts.",
      career: "Teamwork will lead to success. Collaborative projects will progress smoothly.",
      finance: "Moderate day. You might receive pending dues. Balance your spendings.",
      love: "Relationships are harmonious. A good time to go out on a romantic date."
    },
    Scorpio: {
      sanskrit: "Vrishchika",
      symbol: "♏",
      general: "Intensity and determination define your day. Deep transformations are happening within.",
      career: "Research and investigation tasks will yield breakthroughs. Stay focused.",
      finance: "Secret gains or sudden cash flow is possible. Manage it wisely.",
      love: "Passionate emotions. Avoid being possessive; give your partner space."
    },
    Sagittarius: {
      sanskrit: "Dhanu",
      symbol: "♐",
      general: "Optimism and adventure are calling you. Expanding your horizons is favored.",
      career: "A great day for training, teaching, or traveling. Think long-term.",
      finance: "Expenses on travel or learning are indicated. Plan accordingly.",
      love: "A shared journey or intellectual debate will bring you closer to your partner."
    },
    Capricorn: {
      sanskrit: "Makara",
      symbol: "♑",
      general: "Hard work and discipline will lay the foundation for future rewards. Stay resilient.",
      career: "Heavy workload but you have the stamina to handle it. Set clear priorities.",
      finance: "Financial stability. Save for future security and avoid speculative risks.",
      love: "Commitment and reliability are highlighted. Your partner values your presence."
    },
    Aquarius: {
      sanskrit: "Kumbha",
      symbol: "♒",
      general: "Innovation and original thinking will set you apart. Embrace your uniqueness.",
      career: "A good day for tech-related projects, social work, or networking.",
      finance: "Gains through group activities or social networks. Plan your investments.",
      love: "A friendly, open approach in love. Single Aquarians might find love within a friend circle."
    },
    Pisces: {
      sanskrit: "Meena",
      symbol: "♓",
      general: "Your creativity and empathy are highly active today. Take time for spiritual practices.",
      career: "Artistic and compassionate works will flourish. Avoid signing binding legal drafts.",
      finance: "Inflows look good, but check your spending on emotional impulses.",
      love: "Highly romantic and dreamy day. Connect on a spiritual level with your partner."
    }
  },
  hi: {
    Aries: {
      sanskrit: "मेष",
      symbol: "♈",
      general: "आज का दिन नई ऊर्जा और नए दृष्टिकोण लेकर आया है। नए कार्यों को शुरू करने में सफलता मिलेगी।",
      career: "नेतृत्व के अवसर मिलेंगे। सक्रिय रहें लेकिन जल्दबाजी में फैसले लेने से बचें।",
      finance: "अनावश्यक खर्चों पर नियंत्रण रखें। पुराना निवेश आज लाभ दे सकता है।",
      love: "बातचीत ही कुंजी है। गलतफहमियों से बचने के लिए अपने साथी के साथ खुलकर बात करें।"
    },
    Taurus: {
      sanskrit: "वृषभ",
      symbol: "♉",
      general: "धैर्य और स्थिरता आज आपकी ताकत होगी। लंबित कार्यों को पूरा करने पर ध्यान दें।",
      career: "कार्यक्षेत्र में उत्पादक दिन। वरिष्ठों द्वारा आपके समर्पण की सराहना की जाएगी।",
      finance: "दीर्घकालिक निवेश की योजना बनाने के लिए अच्छा दिन। संपत्ति के मामले अनुकूल दिख रहे हैं।",
      love: "आपका साथी मजबूत भावनात्मक समर्थन देगा। उनके साथ एक शांत शाम बिताएं।"
    },
    Gemini: {
      sanskrit: "मिथुन",
      symbol: "♊",
      general: "आज का दिन बौद्धिक जिज्ञासा और सामाजिक संपर्कों से भरा रहेगा। अपना ध्यान केंद्रित रखें।",
      career: "बैठकों, विचार-मंथन और लेखन के लिए उत्कृष्ट दिन। अत्यधिक मल्टी-टास्किंग से बचें।",
      finance: "स्थिर वित्त। कोई मित्र वित्तीय सलाह या छोटा ऋण मांग सकता है।",
      love: "रोचक बातचीत आपके रिश्ते में मिठास घोलेगी। अविवाहित जातक किसी बौद्धिक व्यक्ति से मिल सकते हैं।"
    },
    Cancer: {
      sanskrit: "कर्क",
      symbol: "♋",
      general: "आज अपने अंतर्ज्ञान की सुनें। तरोताजा होने के लिए परिवार के साथ कुछ समय बिताएं।",
      career: "काम में सावधानी बरतने की जरूरत है। ऑफिस की राजनीति से दूर रहें, तटस्थ रहें।",
      finance: "धन संचय करने का दिन। बड़े खर्चों या नए समझौतों पर हस्ताक्षर करने से बचें।",
      love: "गहरे भावनात्मक संबंध मजबूत होंगे। आपका साथी आपके छोटे-छोटे प्रयासों की सराहना करेगा।"
    },
    Leo: {
      sanskrit: "सिंह",
      symbol: "♌",
      general: "आपका आकर्षण चरम पर है। आगे बढ़ें और अपने विचारों को खुलकर व्यक्त करें।",
      career: "कार्यक्षेत्र में पहचान या प्रशंसा मिलने की संभावना है। रचनात्मक प्रस्तावों के लिए सही समय है।",
      finance: "धन आगमन के संकेत हैं। आप विलासिता या आत्म-सुधार पर खर्च कर सकते हैं।",
      love: "प्यार में रोमांच रहेगा। एक सुंदर प्रयास आपके प्रिय को खुश करेगा। आत्मविश्वास महसूस करेंगे।"
    },
    Virgo: {
      sanskrit: "कन्या",
      symbol: "♍",
      general: "विश्लेषणात्मक दृष्टिकोण आज आपको जटिल समस्याओं को हल करने में मदद करेगा। व्यवस्थित रहें।",
      career: "बारीकी से किए गए कार्यों में सफलता मिलेगी। अपने कार्यक्षेत्र को व्यवस्थित करने का दिन है।",
      finance: "बजट बनाना मानसिक शांति लाएगा। आज सट्टेबाजी और शेयर बाजार से दूर रहें।",
      love: "भविष्य के बारे में व्यावहारिक बातचीत अनुकूल रहेगी। अपने साथी की किसी व्यावहारिक समस्या को सुलझाएं।"
    },
    Libra: {
      sanskrit: "तुला",
      symbol: "♎",
      general: "संतुलन और सद्भाव बना रहेगा। पुराने मतभेदों को सुलझाने का बेहतरीन समय है।",
      career: "टीम वर्क से सफलता मिलेगी। सहयोगात्मक परियोजनाओं में अच्छी प्रगति होगी।",
      finance: "सामान्य दिन। रुका हुआ धन मिल सकता है। खर्च और बचत का संतुलन बनाएं।",
      love: "रिश्तों में मधुरता रहेगी। एक रोमांटिक डेट पर जाने के लिए अच्छा समय है।"
    },
    Scorpio: {
      sanskrit: "वृश्चिक",
      symbol: "♏",
      general: "दृढ़ संकल्प आज आपकी पहचान है। आपके भीतर गहरे बदलाव आ रहे हैं।",
      career: "शोध और जांच से जुड़े कार्यों में सफलता मिलेगी। अपने लक्ष्य पर ध्यान केंद्रित रखें।",
      finance: "अचानक धन लाभ या गुप्त आय की संभावना है। इसका प्रबंधन समझदारी से करें।",
      love: "भावनाएं तीव्र रहेंगी। साथी पर अधिकार जताने से बचें, उन्हें उनकी स्पेस दें।"
    },
    Sagittarius: {
      sanskrit: "धनु",
      symbol: "♐",
      general: "आशावाद और रोमांच आपको पुकार रहे हैं। नई चीजों को सीखने और ज्ञान बढ़ाने का समय है।",
      career: "शिक्षण, प्रशिक्षण या यात्रा के लिए बेहतरीन दिन। भविष्य की सोचें।",
      finance: "यात्रा या शिक्षा पर खर्च होने की संभावना है। योजनाबद्ध तरीके से काम करें।",
      love: "एक साथ की गई यात्रा या कोई बौद्धिक चर्चा आपको अपने साथी के और करीब लाएगी।"
    },
    Capricorn: {
      sanskrit: "मकर",
      symbol: "♑",
      general: "कड़ी मेहनत और अनुशासन भविष्य में पुरस्कारों की नींव रखेंगे। दृढ़ रहें।",
      career: "काम का दबाव रहेगा, लेकिन आपके पास इसे संभालने की क्षमता है। प्राथमिकताओं को तय करें।",
      finance: "वित्तीय स्थिरता बनी रहेगी। भविष्य के लिए बचत करें और जोखिम भरे निवेश से बचें।",
      love: "प्रतिबद्धता और विश्वसनीयता महत्वपूर्ण हैं। आपका साथी आपके साथ की कद्र करता है।"
    },
    Aquarius: {
      sanskrit: "कुंभ",
      symbol: "♒",
      general: "नवाचार और मौलिक सोच आपको दूसरों से अलग बनाएगी। अपनी विशिष्टता को अपनाएं।",
      career: "तकनीकी परियोजनाओं, सामाजिक कार्यों या नेटवर्किंग के लिए एक अच्छा दिन है।",
      finance: "सामाजिक नेटवर्क या समूह गतिविधियों के माध्यम से लाभ। अपने निवेश की योजना बनाएं।",
      love: "प्रेम में एक खुला और दोस्ताना दृष्टिकोण रहेगा। अविवाहितों को दोस्तों के समूह में प्यार मिल सकता है।"
    },
    Pisces: {
      sanskrit: "मीन",
      symbol: "♓",
      general: "आपकी रचनात्मकता और सहानुभूति आज अत्यधिक सक्रिय हैं। आध्यात्मिक साधना के लिए समय निकालें।",
      career: "कलात्मक और सेवा संबंधी कार्यों में उन्नति होगी। कानूनी कागजों पर हस्ताक्षर करने में जल्दबाजी न करें।",
      finance: "धन का प्रवाह ठीक रहेगा, लेकिन भावनात्मक आवेग में आकर खरीदारी करने से बचें।",
      love: "अत्यधिक रोमांटिक और स्वप्निल दिन। अपने साथी के साथ आध्यात्मिक रूप से जुड़ें।"
    }
  }
};

// Route 1: Get Daily Panchang
router.get('/panchang', (req, res) => {
  try {
    const { date, cityId, lat, lng, timezone } = req.query;
    const parsedDate = date ? new Date(date) : new Date();
    
    // Default Delhi if city not found
    let targetLat = 28.6139;
    let targetLng = 77.2090;
    let tzOffset = 5.5; // Delhi offset
    let cityName = "New Delhi";

    if (cityId) {
      const city = getCityById(cityId);
      if (city) {
        targetLat = city.lat;
        targetLng = city.lng;
        cityName = city.name;
      }
    } else if (lat && lng) {
      targetLat = parseFloat(lat);
      targetLng = parseFloat(lng);
      cityName = "Selected Location";
    }

    const panchangData = getDailyPanchang(parsedDate, targetLat, targetLng, tzOffset);
    return res.json({
      success: true,
      cityName,
      panchang: panchangData
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

// Route 2: Get Festivals
router.get('/festivals', (req, res) => {
  try {
    const { date, cityId, days } = req.query;
    const parsedDate = date ? new Date(date) : new Date();
    const daysLimit = days ? parseInt(days) : 7;
    
    let targetLat = 28.6139;
    let targetLng = 77.2090;
    let tzOffset = 5.5;

    if (cityId) {
      const city = getCityById(cityId);
      if (city) {
        targetLat = city.lat;
        targetLng = city.lng;
      }
    }

    const upcoming = getUpcomingFestivals(parsedDate, targetLat, targetLng, tzOffset, daysLimit);
    return res.json({
      success: true,
      festivals: upcoming
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

// Route 3: Search Cities
router.get('/cities', (req, res) => {
  try {
    const { query } = req.query;
    const results = searchCities(query);
    return res.json({
      success: true,
      cities: results
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

// Route 4: Get Horoscope
router.get('/horoscope', (req, res) => {
  try {
    const { rashi, lang } = req.query;
    const activeLang = (lang === 'hi' || lang === 'en') ? lang : 'en';
    
    if (rashi && horoscopePredictions[activeLang][rashi]) {
      return res.json({
        success: true,
        rashi,
        lang: activeLang,
        prediction: horoscopePredictions[activeLang][rashi]
      });
    }
    
    // Return all
    return res.json({
      success: true,
      lang: activeLang,
      predictions: horoscopePredictions[activeLang]
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

// Route 5: Get / Set User Preferences
router.get('/preferences/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Graceful fallback if database is not connected
    if (mongoose.connection.readyState !== 1) {
      return res.json({
        success: true,
        offline: true,
        preferences: {
          userId,
          defaultCity: { id: "delhi", name: "New Delhi", hindiName: "नई दिल्ली", lat: 28.6139, lng: 77.2090, timezone: "Asia/Kolkata", country: "India" },
          language: 'en',
          calendarSystem: 'purnimanta',
          timeFormat: '12h',
          theme: 'light'
        }
      });
    }

    let prefs = await UserPreference.findOne({ userId });
    if (!prefs) {
      // Return default
      return res.json({
        success: true,
        isNew: true,
        preferences: {
          userId,
          defaultCity: { id: "delhi", name: "New Delhi", hindiName: "नई दिल्ली", lat: 28.6139, lng: 77.2090, timezone: "Asia/Kolkata", country: "India" },
          language: 'en',
          calendarSystem: 'purnimanta',
          timeFormat: '12h',
          theme: 'light'
        }
      });
    }
    return res.json({
      success: true,
      preferences: prefs
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/preferences', async (req, res) => {
  try {
    const { userId, defaultCity, language, calendarSystem, timeFormat, theme } = req.body;
    if (!userId) {
      return res.status(400).json({ success: false, message: "userId is required" });
    }
    
    // Graceful fallback if database is not connected
    if (mongoose.connection.readyState !== 1) {
      return res.json({
        success: true,
        offline: true,
        preferences: {
          userId,
          defaultCity,
          language,
          calendarSystem,
          timeFormat,
          theme
        }
      });
    }

    let prefs = await UserPreference.findOne({ userId });
    if (!prefs) {
      prefs = new UserPreference({ userId });
    }
    
    if (defaultCity) prefs.defaultCity = defaultCity;
    if (language) prefs.language = language;
    if (calendarSystem) prefs.calendarSystem = calendarSystem;
    if (timeFormat) prefs.timeFormat = timeFormat;
    if (theme) prefs.theme = theme;
    
    await prefs.save();
    return res.json({
      success: true,
      preferences: prefs
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
