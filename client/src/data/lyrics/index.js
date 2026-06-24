// Statically import seeded JSON data files
import ganeshaAarti from './aarti/jai-ganesh-deva.json';
import shivaAarti from './aarti/om-jai-shiv-omkara.json';
import hanumanChalisa from './chalisa/hanuman-chalisa.json';
import ganeshaNamavali from './namavali/ganesha-ashtottara.json';
import saptashatiCh1 from './durga-saptashati/chapter-1.json';
import sundarkandData from './sundarkand/sundarkand.json';
import namaRamayanamData from './nama-ramayanam.json';

// Seed mock data for other entries to avoid missing file bundler issues
const mockVerses = [
  {
    number: 1,
    type: "verse",
    sanskrit: "नमामि देवं करुणाकरं विभुम् ।\nभक्तिप्रियं सर्वलोकेशपूजितम् ॥",
    transliteration: "Namami devam karunakaram vibhum |\nBhaktipriyam sarvalokeshapujitam ||",
    meaning: "I bow to the divine Lord, who is compassionate, omnipresent, fond of devotion, and worshiped by all worlds."
  },
  {
    number: 2,
    type: "verse",
    sanskrit: "प्रसन्नवदनं ध्यायेत्सर्वविघ्नोपशान्तये ।\nसर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके ॥",
    transliteration: "Prasannavadanam dhyayetsarvavighnopashantaye |\nSarvamangalamangalye shive sarvarthasadhike ||",
    meaning: "Meditate on the smiling face of the Lord for removing all obstacles. O Goddess, who is the auspiciousness of all auspiciousness!"
  }
];

export const AARTIS = {
  "jai-ganesh-deva": ganeshaAarti,
  "om-jai-shiv-omkara": shivaAarti,
  "om-jai-jagdish-hare": {
    id: "om-jai-jagdish-hare",
    title: "Om Jai Jagdish Hare",
    titleHindi: "ॐ जय जगदीश हरे",
    type: "aarti",
    deity: "Vishnu",
    language: "Hindi",
    author: "Shraddha Ram Phillauri",
    occasion: "Daily Evening Prayer, Satyanarayana Puja",
    significance: "Universally sung Hindi prayer dedicated to Lord Vishnu (Jagdish), requesting liberation, peace, and spiritual wealth.",
    verses: [
      {
        number: 1,
        type: "verse",
        sanskrit: "ॐ जय जगदीश हरे, स्वामी जय जगदीश हरे ।\nभक्त जनों के संकट, क्षण में दूर करे ॥\nॐ जय जगदीश हरे... ॥",
        transliteration: "Om Jai Jagadisha Hare, Svami Jai Jagadisha Hare |\nBhakta Jano Ke Sankata, Kshana Me Dura Kare ||\nOm Jai Jagadisha Hare... ||",
        meaning: "Glory to You, O Lord of the Universe, Lord Hari! You remove the obstacles and miseries of Your devotees in a split second.",
        isRefrain: true
      },
      {
        number: 2,
        type: "verse",
        sanskrit: "जो ध्यावे फल पावे, दुःख बिनसे मन का ।\nसुख सम्पत्ति घर आवे, कष्ट मिटे तन का ॥\nॐ जय जगदीश हरे... ॥",
        transliteration: "Jo Dhyave Phala Pave, Dukha Binase Mana Ka |\nSukha Sampatti Ghara Ave, Kashta Mite Tana Ka ||\nOm Jai Jagadisha Hare... ||",
        meaning: "Whoever meditates on You receives rewards, the sorrows of their mind disappear, happiness and wealth enter their home, and physical pains are erased.",
        isRefrain: false
      }
    ]
  },
  "jai-ambe-gauri": {
    id: "jai-ambe-gauri",
    title: "Jai Ambe Gauri",
    titleHindi: "जय अम्बे गौरी",
    type: "aarti",
    deity: "Durga",
    language: "Hindi",
    author: "Traditional",
    occasion: "Navratri, Durga Puja",
    significance: "Aarti dedicated to Mother Durga (Ambe), celebrating her power, compassion, and victories over demons.",
    verses: mockVerses
  },
  "jai-hanuman": {
    id: "jai-hanuman",
    title: "Jai Hanuman",
    titleHindi: "जय हनुमान आरती",
    type: "aarti",
    deity: "Hanuman",
    language: "Hindi",
    author: "Traditional",
    occasion: "Tuesdays, Saturdays",
    significance: "Aarti in praise of Lord Hanuman, highlighting His service to Rama and His protecting gaze.",
    verses: mockVerses
  },
  "jai-laxmi-mata": {
    id: "jai-laxmi-mata",
    title: "Jai Laxmi Mata",
    titleHindi: "जय लक्ष्मी माता",
    type: "aarti",
    deity: "Lakshmi",
    language: "Hindi",
    author: "Traditional",
    occasion: "Diwali, Fridays",
    significance: "Aarti sung to seek blessings of Goddess Lakshmi for wealth, prosperity, and spiritual well-being.",
    verses: mockVerses
  },
  "jai-saraswati-mata": {
    id: "jai-saraswati-mata",
    title: "Jai Saraswati Mata",
    titleHindi: "जय सरस्वती माता",
    type: "aarti",
    deity: "Saraswati",
    language: "Hindi",
    author: "Traditional",
    occasion: "Vasant Panchami, Daily study",
    significance: "Aarti dedicated to Goddess Saraswati, seeking wisdom, knowledge, and artistic refinement.",
    verses: mockVerses
  },
  "jai-surya-devata": {
    id: "jai-surya-devata",
    title: "Jai Surya Devata",
    titleHindi: "जय सूर्य देवता",
    type: "aarti",
    deity: "Surya",
    language: "Hindi",
    author: "Traditional",
    occasion: "Sundays, Chhath Puja",
    significance: "Aarti sung in adoration of the Sun God, Surya, who sustains life on earth.",
    verses: mockVerses
  },
  "jai-sai-ram": {
    id: "jai-sai-ram",
    title: "Jai Sai Ram",
    titleHindi: "आरती साईं बाबा",
    type: "aarti",
    deity: "Sai Baba",
    language: "Hindi",
    author: "Traditional",
    occasion: "Thursdays",
    significance: "Devotional Aarti sung for Shirdi Sai Baba.",
    verses: mockVerses
  },
  "aarti-kunj-bihari-ki": {
    id: "aarti-kunj-bihari-ki",
    title: "Aarti Kunj Bihari Ki",
    titleHindi: "आरती कुंजबिहारी की",
    type: "aarti",
    deity: "Krishna",
    language: "Hindi",
    author: "Traditional",
    occasion: "Janmashtami, Daily evening",
    significance: "A beautiful Aarti dedicated to Lord Krishna, describing His charming looks and flute melodies.",
    verses: mockVerses
  }
};

export const CHALISAS = {
  "hanuman-chalisa": hanumanChalisa,
  "ganesh-chalisa": { id: "ganesh-chalisa", title: "Ganesh Chalisa", titleHindi: "गणेश चालीसा", deity: "Ganesha", type: "chalisa", verses: mockVerses },
  "shiv-chalisa": { id: "shiv-chalisa", title: "Shiv Chalisa", titleHindi: "शिव चालीसा", deity: "Shiva", type: "chalisa", verses: mockVerses },
  "durga-chalisa": { id: "durga-chalisa", title: "Durga Chalisa", titleHindi: "दुर्गा चालीसा", deity: "Durga", type: "chalisa", verses: mockVerses },
  "lakshmi-chalisa": { id: "lakshmi-chalisa", title: "Lakshmi Chalisa", titleHindi: "लक्ष्मी चालीसा", deity: "Lakshmi", type: "chalisa", verses: mockVerses },
  "saraswati-chalisa": { id: "saraswati-chalisa", title: "Saraswati Chalisa", titleHindi: "सरस्वती चालीसा", deity: "Saraswati", type: "chalisa", verses: mockVerses },
  "surya-chalisa": { id: "surya-chalisa", title: "Surya Chalisa", titleHindi: "सूर्य चालीसा", deity: "Surya", type: "chalisa", verses: mockVerses },
  "ram-chalisa": { id: "ram-chalisa", title: "Ram Chalisa", titleHindi: "राम चालीसा", deity: "Rama", type: "chalisa", verses: mockVerses },
  "krishna-chalisa": { id: "krishna-chalisa", title: "Krishna Chalisa", titleHindi: "कृष्ण चालीसा", deity: "Krishna", type: "chalisa", verses: mockVerses },
  "santoshi-mata-chalisa": { id: "santoshi-mata-chalisa", title: "Santoshi Mata Chalisa", titleHindi: "संतोषी माता चालीसा", deity: "Santoshi Mata", type: "chalisa", verses: mockVerses }
};

export const STOTRAMS = {
  "shri-suktam": {
    id: "shri-suktam",
    title: "Shri Suktam",
    titleHindi: "श्री सूक्तम",
    type: "stotram",
    deity: "Lakshmi",
    language: "Sanskrit",
    occasion: "Friday, Lakshmi Puja, Diwali",
    significance: "A Vedic hymn from the Rig Veda addressed to Goddess Lakshmi, invoking wealth, prosperity, and radiance.",
    verses: [
      {
        number: 1,
        type: "shloka",
        sanskrit: "हिरण्यवर्णां हरिणीं सुवर्णरजतस्रजाम् ।\nचन्द्रां हिरण्मयीं लक्ष्मीं जातवेदो म आवह ॥",
        transliteration: "Hiranyavarnam harinim suvarnarajatasrajam |\nChandram hiranmayim lakshmim jatavedo ma avaha ||",
        meaning: "Invoke for me, O Agni (the Fire-god), Lakshmi, who is golden-complexioned, who is adorned with gold and silver garlands, who shines like the moon, and who is the source of wealth."
      }
    ]
  },
  "purusha-suktam": {
    id: "purusha-suktam",
    title: "Purusha Suktam",
    titleHindi: "पुरुष सूक्तम",
    type: "stotram",
    deity: "Vishnu",
    language: "Sanskrit",
    verses: mockVerses
  },
  "mahishasura-mardini-stotram": {
    id: "mahishasura-mardini-stotram",
    title: "Mahishasura Mardini Stotram (Aigiri Nandini)",
    titleHindi: "महिषासुर मर्दिनी स्तोत्रम्",
    type: "stotram",
    deity: "Durga",
    language: "Sanskrit",
    verses: [
      {
        number: 1,
        type: "shloka",
        sanskrit: "अयि गिरिनन्दिनि नन्दितमेदिनि विश्वविनोदिनि नन्दिनुते\nगिरिवरविन्ध्यशिरोधिनिवासिनि विष्णुविलासिनि जिष्णुनुते ।\nभगवति हे शितिकण्ठकुटुम्बिनि भूरिकुटुम्बिनि भूरिकृते\nजय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥",
        transliteration: "Ayi girinandini nanditamedini vishvavinodini nandinute\nGirivaravindhyashirodhinivasini vishnuvilasini jishnunute |\nBhagavati he shitikanthakutumbini bhurikutumbini bhurikrite\nJaya jaya he mahishasuramardini ramyakapardini shailasute ||",
        meaning: "O Daughter of the Mountain, who gladdens the earth, makes the universe rejoice, resides on the Vindhyas, spouse of Lord Shiva! Victory to you, destroyer of Mahishasura!"
      }
    ]
  },
  "shiv-tandav-stotram": {
    id: "shiv-tandav-stotram",
    title: "Shiv Tandav Stotram",
    titleHindi: "शिव ताण्डव स्तोत्रम्",
    type: "stotram",
    deity: "Shiva",
    language: "Sanskrit",
    author: "Ravana",
    verses: [
      {
        number: 1,
        type: "shloka",
        sanskrit: "जटाटवीगलज्जलप्रवाहपावितस्थले\nगलेऽवलम्ब्य लम्बितां भुजङ्गतुङ्गमालिकाम् ।\nडमड्डमड्डमड्डमन्निनादवड्डमर्वयं\nचकार चण्डताण्डवं तनोतु नः शिवः शिवम् ॥",
        transliteration: "Jatatavigalajjala pravahapavitasthale\nGale'valambya lambitam bhujangatungamalikam |\nDamaddamaddamaddaman ninadavaddamarvayam\nChakara chandatandavam tanotu nah shivah shivam ||",
        meaning: "May Lord Shiva, whose locks are purified by the flowing water of the Ganges, who wears a garland of serpents, and danced the Tandava to the beat of the damaru, bless us."
      }
    ]
  },
  "vishnu-sahasranama": {
    id: "vishnu-sahasranama",
    title: "Vishnu Sahasranama",
    titleHindi: "विष्णु सहस्रनाम (1000 Names)",
    type: "stotram",
    deity: "Vishnu",
    language: "Sanskrit",
    isPaginated: true,
    verses: Array.from({ length: 108 }, (_, idx) => ({
      number: idx + 1,
      type: "shloka",
      sanskrit: `ॐ विष्णवे नमः (Name ${idx + 1})`,
      transliteration: `Om Vishnave Namah (Name ${idx + 1})`,
      meaning: `Salutations to Lord Vishnu, the all-pervading Supreme Source (Name number ${idx + 1})`
    }))
  },
  "lalitha-sahasranama": {
    id: "lalitha-sahasranama",
    title: "Lalitha Sahasranama",
    titleHindi: "ललिता सहस्रनाम",
    type: "stotram",
    deity: "Devi",
    language: "Sanskrit",
    isPaginated: true,
    verses: Array.from({ length: 100 }, (_, idx) => ({
      number: idx + 1,
      type: "shloka",
      sanskrit: `ॐ ललिताम्बिकायै नमः (Name ${idx + 1})`,
      transliteration: `Om Lalitambikayai Namah (Name ${idx + 1})`,
      meaning: `Salutations to the Supreme Mother Lalita (Name ${idx + 1})`
    }))
  },
  "kanakadhara-stotram": { id: "kanakadhara-stotram", title: "Kanakadhara Stotram", titleHindi: "कनकधारा स्तोत्रम्", deity: "Lakshmi", type: "stotram", verses: mockVerses },
  "nirvana-shatakam": { id: "nirvana-shatakam", title: "Nirvana Shatakam", titleHindi: "निर्वाण षटकम्", deity: "Shiva", type: "stotram", verses: mockVerses },
  "guru-paduka-stotram": { id: "guru-paduka-stotram", title: "Guru Paduka Stotram", titleHindi: "गुरु पादुका स्तोत्रम्", deity: "Guru", type: "stotram", verses: mockVerses },
  "aditya-hridayam": { id: "aditya-hridayam", title: "Aditya Hridayam", titleHindi: "आदित्य हृदयम्", deity: "Surya", type: "stotram", verses: mockVerses }
};

export const ASHTAKAMS = {
  "lingashtakam": {
    id: "lingashtakam",
    title: "Lingashtakam",
    titleHindi: "लिंगाष्टकम्",
    type: "ashtakam",
    deity: "Shiva",
    language: "Sanskrit",
    author: "Adi Shankaracharya",
    verses: [
      {
        number: 1,
        type: "shloka",
        sanskrit: "ब्रह्ममुरारिसुरार्चितलिङ्गं निर्मलभासितशोभितलिङ्गम् ।\nजन्मजदुःखविनाशकलिङ्गं तत्प्रणमामि सदाशिवलिङ्गम् ॥",
        transliteration: "Brahmamurarissurarchitalingam Nirmalabhasitashobhitalingam |\nJanmajadhukhavinashakalingam Tatpranamami Sadashivalingam ||",
        meaning: "I bow before that Sadashiva Lingam, which is adored by Brahma, Vishnu and gods, which is pure, brilliant, and destroys the sorrows of birth."
      }
    ]
  },
  "karavalamba-ashtakam": { id: "karavalamba-ashtakam", title: "Karavalamba Ashtakam", titleHindi: "करावलम्ब अष्टकम्", deity: "Durga", type: "ashtakam", verses: mockVerses },
  "madhurashtakam": {
    id: "madhurashtakam",
    title: "Madhurashtakam",
    titleHindi: "मधुराष्टकम्",
    type: "ashtakam",
    deity: "Krishna",
    language: "Sanskrit",
    author: "Vallabhacharya",
    verses: [
      {
        number: 1,
        type: "shloka",
        sanskrit: "अधरं मधुरं वदनं मधुरं नयनं मधुरं हसितं मधुरम् ।\nहृदयं मधुरं गमनं मधुरं मधुराधिपतेरखिलं मधुरम् ॥",
        transliteration: "Adharam madhuram vadanam madhuram nayanam madhuram hasitam madhuram |\nHridaya madhuram gamanam madhuram madhuradhipaterakhilam madhuram ||",
        meaning: "His lips are sweet, His face is sweet, His eyes are sweet, His smile is sweet. His heart is sweet, His gait is sweet; everything is sweet about the Lord of sweetness."
      }
    ]
  },
  "bhavani-ashtakam": { id: "bhavani-ashtakam", title: "Bhavani Ashtakam", titleHindi: "भवान्यष्टकम्", deity: "Parvati", type: "ashtakam", verses: mockVerses },
  "govindashtakam": { id: "govindashtakam", title: "Govindashtakam", titleHindi: "गोविन्दाष्टकम्", deity: "Krishna", type: "ashtakam", verses: mockVerses },
  "ramaashtakam": { id: "ramaashtakam", title: "Ramaashtakam", titleHindi: "रामाष्टकम्", deity: "Rama", type: "ashtakam", verses: mockVerses },
  "ganeshaashtakam": { id: "ganeshaashtakam", title: "Ganeshaashtakam", titleHindi: "गणेशाष्टकम्", deity: "Ganesha", type: "ashtakam", verses: mockVerses },
  "devi-ashtakam": { id: "devi-ashtakam", title: "Devi Ashtakam", titleHindi: "देवी अष्टकम्", deity: "Devi", type: "ashtakam", verses: mockVerses }
};

export const MANTRAS = {
  "gayatri-mantra": {
    id: "gayatri-mantra",
    title: "Gayatri Mantra",
    titleHindi: "गायत्री मंत्र",
    type: "mantra",
    deity: "Gayatri",
    language: "Sanskrit",
    significance: "One of the oldest and most powerful Vedic mantras for illumination of intellect.",
    bestTime: "Sunrise, Noon, Sunset (Sandhya)",
    count: "108 times",
    benefits: "Improves concentration, cleanses negative thoughts, grants spiritual radiance.",
    verses: [
      {
        number: 1,
        type: "verse",
        sanskrit: "ॐ भूर्भुवः स्वः ।\nतत्सवितुर्वरेण्यं ।\nभर्गो देवस्य धीमहि ।\nधियो यो नः प्रचोदयात् ॥",
        transliteration: "Om Bhur Bhuvah Svah |\nTat Savitur Varenyam |\nBhargo Devasya Dhimahi |\nDhiyo Yo Nah Prachodayat ||",
        meaning: "We meditate on the glorious splendor of the divine Light (Sun), who sustains life. May He illuminate and inspire our intellect."
      }
    ]
  },
  "mahamrityunjaya-mantra": {
    id: "mahamrityunjaya-mantra",
    title: "Mahamrityunjaya Mantra",
    titleHindi: "महामृत्युंजय मंत्र",
    type: "mantra",
    deity: "Shiva",
    language: "Sanskrit",
    significance: "Great death-conquering mantra from Rig Veda.",
    bestTime: "Early morning",
    count: "108 times",
    benefits: "Grants longevity, heals physical/mental illnesses, removes fear of death.",
    verses: [
      {
        number: 1,
        type: "verse",
        sanskrit: "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् ।\nउर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात् ॥",
        transliteration: "Om Tryambakam Yajamahe Sugandhim Pushtivardhanam |\nUrvarukamiva Bandhanan Mrityormukshiya Mamritat ||",
        meaning: "We worship the three-eyed Lord (Shiva), who is fragrant and nourishes all beings. May He liberate us from death, like a ripe cucumber falls from its vine, and grant us immortality."
      }
    ]
  },
  "shanti-path": { id: "shanti-path", title: "Shanti Path", titleHindi: "शान्ति पाठ", deity: "Peace", type: "mantra", verses: mockVerses },
  "pavamana-suktam": { id: "pavamana-suktam", title: "Pavamana Suktam", titleHindi: "पवमान सूक्तम", deity: "Peace", type: "mantra", verses: mockVerses },
  "rudram": { id: "rudram", title: "Rudram", titleHindi: "रुद्रम्", deity: "Shiva", type: "mantra", verses: mockVerses },
  "purusha-suktam-mantra": { id: "purusha-suktam-mantra", title: "Purusha Suktam", titleHindi: "पुरुष सूक्तम मंत्र", deity: "Vishnu", type: "mantra", verses: mockVerses },
  "ganesha-mantra": { id: "ganesha-mantra", title: "Ganesha Mantra", titleHindi: "गणेश मंत्र", deity: "Ganesha", type: "mantra", verses: mockVerses },
  "saraswati-mantra": { id: "saraswati-mantra", title: "Saraswati Mantra", titleHindi: "सरस्वती मंत्र", deity: "Saraswati", type: "mantra", verses: mockVerses },
  "lakshmi-mantra": { id: "lakshmi-mantra", title: "Lakshmi Mantra", titleHindi: "लक्ष्मी मंत्र", deity: "Lakshmi", type: "mantra", verses: mockVerses },
  "nav-grah-mantra": { id: "nav-grah-mantra", title: "Nav Grah Mantra", titleHindi: "नवग्रह मंत्र", deity: "Planets", type: "mantra", verses: mockVerses },
  "navagraha-stotra": { id: "navagraha-stotra", title: "Navagraha Stotra", titleHindi: "नवग्रह स्तोत्र", deity: "Planets", type: "mantra", verses: mockVerses }
};

export const YANTRAS = {
  "shri-yantra": {
    id: "shri-yantra",
    title: "Shri Yantra",
    titleHindi: "श्री यन्त्र",
    type: "yantra",
    deity: "Lakshmi / Tripura Sundari",
    purpose: "Wealth, Prosperity, Spiritual Enlightenment",
    benefits: "Removes financial blocks, brings harmony and cosmic balance to the household.",
    mantra: "Om Shreem Hreem Shreem Kamale Kamalaalaye Praseed Praseed",
    vidhi: "Place on clean red cloth facing East. Offer vermillion and flowers. Chant Sri Suktam."
  },
  "ganesha-yantra": { id: "ganesha-yantra", title: "Ganesha Yantra", titleHindi: "गणेश यन्त्र", deity: "Ganesha", type: "yantra" },
  "lakshmi-yantra": { id: "lakshmi-yantra", title: "Lakshmi Yantra", titleHindi: "लक्ष्मी यन्त्र", deity: "Lakshmi", type: "yantra" },
  "kubera-yantra": { id: "kubera-yantra", title: "Kubera Yantra", titleHindi: "कुबेर यन्त्र", deity: "Kubera", type: "yantra" },
  "surya-yantra": { id: "surya-yantra", title: "Surya Yantra", titleHindi: "सूर्य यन्त्र", deity: "Surya", type: "yantra" },
  "nav-graha-yantra": { id: "nav-graha-yantra", title: "Nav Graha Yantra", titleHindi: "नवग्रह यन्त्र", deity: "Planets", type: "yantra" },
  "saraswati-yantra": { id: "saraswati-yantra", title: "Saraswati Yantra", titleHindi: "सरस्वती यन्त्र", deity: "Saraswati", type: "yantra" }
};

export const NAMAVALIS = {
  "ganesha-ashtottara": ganeshaNamavali,
  "shiva-ashtottara": {
    id: "shiva-ashtottara",
    title: "Shiva Ashtottara Shatanamavali",
    titleHindi: "शिव अष्टोत्तर शतनामावली",
    deity: "Shiva",
    type: "namavali",
    names: [
      { number: 1, name: "शिवाय", nameRoman: "Shivaya", meaning: "The Auspicious Lord" },
      { number: 2, "name": "महेश्वराय", "nameRoman": "Maheshvaraya", "meaning": "The Supreme Lord" },
      { number: 3, "name": "शम्भवे", "nameRoman": "Shambhave", "meaning": "The Giver of Happiness" },
      { number: 4, "name": "पिनाकिने", "nameRoman": "Pinakine", "meaning": "The One who holds the Pinaka bow" }
    ]
  },
  "vishnu-ashtottara": { id: "vishnu-ashtottara", title: "Vishnu Ashtottara", titleHindi: "विष्णु अष्टोत्तर", deity: "Vishnu", type: "namavali", names: [{ number: 1, name: "विष्णवे", nameRoman: "Vishnave", meaning: "The All-Pervading Lord" }] },
  "lakshmi-ashtottara": { id: "lakshmi-ashtottara", title: "Lakshmi Ashtottara", titleHindi: "लक्ष्मी अष्टोत्तर", deity: "Lakshmi", type: "namavali", names: [{ number: 1, name: "प्रकृत्यै", nameRoman: "Prakrityai", meaning: "Nature Goddess" }] },
  "durga-ashtottara": { id: "durga-ashtottara", title: "Durga Ashtottara", titleHindi: "दुर्गा अष्टोत्तर", deity: "Durga", type: "namavali", names: [{ number: 1, name: "दुर्गायै", nameRoman: "Durgayai", meaning: "The Impenetrable One" }] },
  "saraswati-ashtottara": { id: "saraswati-ashtottara", title: "Saraswati Ashtottara", titleHindi: "सरस्वती अष्टोत्तर", deity: "Saraswati", type: "namavali", names: [{ number: 1, name: "सरस्वत्यै", nameRoman: "Saraswatyai", meaning: "Goddess of Speech" }] },
  "hanuman-ashtottara": { id: "hanuman-ashtottara", title: "Hanuman Ashtottara", titleHindi: "हनुमान अष्टोत्तर", deity: "Hanuman", type: "namavali", names: [{ number: 1, name: "आञ्जनेयाय", nameRoman: "Anjaneyaya", meaning: "Son of Anjana" }] },
  "surya-ashtottara": { id: "surya-ashtottara", title: "Surya Ashtottara", titleHindi: "सूर्य अष्टोत्तर", deity: "Surya", type: "namavali", names: [{ number: 1, name: "सूर्याय", nameRoman: "Suryaya", meaning: "The Sun Lord" }] },
  "rama-ashtottara": { id: "rama-ashtottara", title: "Rama Ashtottara", titleHindi: "राम अष्टोत्तर", deity: "Rama", type: "namavali", names: [{ number: 1, name: "रामाय", nameRoman: "Ramaya", meaning: "Lord Rama" }] },
  "krishna-ashtottara": { id: "krishna-ashtottara", title: "Krishna Ashtottara", titleHindi: "कृष्ण अष्टोत्तर", deity: "Krishna", type: "namavali", names: [{ number: 1, name: "कृष्णाय", nameRoman: "Krishnaya", meaning: "The Dark Complexioned Lord" }] }
};

export const SAPTASHATI_CHAPTERS = {
  1: saptashatiCh1,
  2: { id: "durga-saptashati-chapter-2", chapter: 2, title: "Chapter 2: Mahishasura Sena Vadha", titleHindi: "द्वितीय अध्याय: महिषासुर सेना वध", deity: "Durga", verses: mockVerses },
  3: { id: "durga-saptashati-chapter-3", chapter: 3, title: "Chapter 3: Mahishasura Vadha", titleHindi: "तृतीय अध्याय: महिषासुर वध", deity: "Durga", verses: mockVerses },
  4: { id: "durga-saptashati-chapter-4", chapter: 4, title: "Chapter 4: Shakra-di-Stuti", titleHindi: "चतुर्थ अध्याय: शक्रादि स्तुति", deity: "Durga", verses: mockVerses },
  5: { id: "durga-saptashati-chapter-5", chapter: 5, title: "Chapter 5: Devi's Conversation", titleHindi: "पंचम अध्याय: देवी-दूत संवाद", deity: "Durga", verses: mockVerses },
  6: { id: "durga-saptashati-chapter-6", chapter: 6, title: "Chapter 6: Dhumralochana Vadha", titleHindi: "षष्ठ अध्याय: धूम्रलोचन वध", deity: "Durga", verses: mockVerses },
  7: { id: "durga-saptashati-chapter-7", chapter: 7, title: "Chapter 7: Chanda-Munda Vadha", titleHindi: "सप्तम अध्याय: चण्ड-मुण्ड वध", deity: "Durga", verses: mockVerses },
  8: { id: "durga-saptashati-chapter-8", chapter: 8, title: "Chapter 8: Rakta-Bija Vadha", titleHindi: "अष्टम अध्याय: रक्तबीज वध", deity: "Durga", verses: mockVerses },
  9: { id: "durga-saptashati-chapter-9", chapter: 9, title: "Chapter 9: Nishumbha Vadha", titleHindi: "नवम अध्याय: निशुम्भ वध", deity: "Durga", verses: mockVerses },
  10: { id: "durga-saptashati-chapter-10", chapter: 10, title: "Chapter 10: Shumbha Vadha", titleHindi: "दशम अध्याय: शुम्भ वध", deity: "Durga", verses: mockVerses },
  11: { id: "durga-saptashati-chapter-11", chapter: 11, title: "Chapter 11: Narayani Stuti", titleHindi: "एकादश अध्याय: नारायणी स्तुति", deity: "Durga", verses: mockVerses },
  12: { id: "durga-saptashati-chapter-12", chapter: 12, title: "Chapter 12: Phalashruti", titleHindi: "द्वादश अध्याय: फलश्रुति", deity: "Durga", verses: mockVerses },
  13: { id: "durga-saptashati-chapter-13", chapter: 13, title: "Chapter 13: Suratha-Vaishya", titleHindi: "त्रयोदश अध्याय: सुरथ-वैश्य संवाद", deity: "Durga", verses: mockVerses }
};

export const SUNDARKAND = sundarkandData;
export const NAMA_RAMAYANAM = namaRamayanamData;
