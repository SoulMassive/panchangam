// Master Festival Database for Hindu Almanac Portal
// Contains 105 structured festival records with date rules, multi-day configurations, and resolver helper functions.

import { getDailyPanchang } from "../calculations/panchangCalc.js";
import { getJulianDate, getCenturies, getSunLongitude, getAyanamsha, normalize360 } from "../calculations/astroEngine.js";

export const ALL_FESTIVALS = [
  // ==========================================
  // THE TOP 10 FESTIVALS
  // ==========================================
  {
    id: 'diwali',
    name: 'Diwali',
    nameHi: 'दीपावली',
    alternateNames: ['Deepavali', 'Deepotsav', 'Tihar'],
    dateRule: { type: 'tithi', month: 'Kartika', paksha: 'Krishna', tithi: 15 }, // Amavasya
    duration: 5,
    category: 'major',
    deity: ['Lakshmi', 'Ganesha', 'Kuber'],
    region: 'all',
    significance: 'Victory of light over darkness, return of Lord Rama to Ayodhya after 14 years of exile, and celebration of spiritual and material prosperity.',
    rituals: ['Laxmi-Ganesha Puja at Pradosh time', 'Lighting clay diyas and candles around homes', 'Exchanging sweets and gifts', 'Creating colorful Rangoli designs', 'Performing Govardhan Puja and Yamadeep'],
    fastingRules: 'Fasting from sunrise until Laxmi Puja is completed in the evening.',
    pujaItems: ['Goddess Lakshmi & Ganesha Idol', 'Silver coins', 'Earthen diyas & ghee/oil', 'Flowers & garlands', 'Sweets, fruits, coconut', 'Kumkum, roli, rice (akshat)', 'Kalash & mango leaves'],
    color: '#FFD700',
    subDays: [
      { dayNumber: 1, name: 'Dhanteras', tithiOffset: -2 },
      { dayNumber: 2, name: 'Chhoti Diwali / Naraka Chaturdashi', tithiOffset: -1 },
      { dayNumber: 3, name: 'Diwali (Lakshmi Puja)', tithiOffset: 0 },
      { dayNumber: 4, name: 'Govardhan Puja', tithiOffset: 1 },
      { dayNumber: 5, name: 'Bhai Dooj', tithiOffset: 2 }
    ]
  },
  {
    id: 'holi',
    name: 'Holi',
    nameHi: 'होली',
    alternateNames: ['Festival of Colors', 'Dhuleti', 'Dol Yatra', 'Manjal Kuli'],
    dateRule: { type: 'tithi', month: 'Phalguna', paksha: 'Shukla', tithi: 15 }, // Purnima
    duration: 2,
    category: 'major',
    deity: ['Vishnu (Narasimha)', 'Krishna', 'Radha'],
    region: 'all',
    significance: 'Triumph of devotee Prahlada over demoness Holika, arrival of the vibrant spring season, and the play of divine love between Radha and Krishna.',
    rituals: ['Holika Dahan bonfire on Purnima night', 'Throwing colored gulal powder on friends and family', 'Singing traditional folk songs (Hori)', 'Sharing Gujiya, Thandai, and savory snacks'],
    fastingRules: 'Fasting during the day of Holika Dahan until the bonfire is lit at night.',
    pujaItems: ['Cow dung cakes', 'Dry wood logs', 'Ganga water', 'Flowers', 'Gulal', 'Freshly harvested wheat grains'],
    color: '#E040FB',
    subDays: [
      { dayNumber: 1, name: 'Holika Dahan', tithiOffset: 0 },
      { dayNumber: 2, name: 'Dhulandi / Color Play', tithiOffset: 1 }
    ]
  },
  {
    id: 'shardiya_navratri',
    name: 'Shardiya Navratri',
    nameHi: 'शारदीय नवरात्रि',
    alternateNames: ['Nine Nights of Durga', 'Maha Navratri'],
    dateRule: { type: 'tithi', month: 'Ashvina', paksha: 'Shukla', tithi: 1 },
    duration: 10,
    category: 'major',
    deity: ['Durga', 'Lalitha', 'Saraswati'],
    region: 'all',
    significance: 'Worship of the nine divine forms of Goddess Durga representing supreme cosmic energy (Navdurga).',
    rituals: ['Ghatasthapana (installation of sacred pot)', 'Sowing barley seeds (Jowar)', 'Performing Kanya Puja on Ashtami/Navami', 'Garba & Dandiya Raas dances', 'Vijayadashami effigy burning'],
    fastingRules: 'Strict 9-day fasting avoiding grains, onions, garlic; consuming milk, fruits, and buckwheat.',
    pujaItems: ['Clay pot & clean soil', 'Barley seeds', 'Coconut & mango leaves', 'Mata ki Chunri', 'Akhand Jyot oil lamp', 'Durga Saptashati book'],
    color: '#FF3D00',
    subDays: [
      { dayNumber: 1, name: 'Navratri Day 1: Shailputri Puja (Ghatasthapana)', tithiOffset: 0 },
      { dayNumber: 2, name: 'Navratri Day 2: Brahmacharini Puja', tithiOffset: 1 },
      { dayNumber: 3, name: 'Navratri Day 3: Chandraghanta Puja', tithiOffset: 2 },
      { dayNumber: 4, name: 'Navratri Day 4: Kushmanda Puja', tithiOffset: 3 },
      { dayNumber: 5, name: 'Navratri Day 5: Skandamata Puja', tithiOffset: 4 },
      { dayNumber: 6, name: 'Navratri Day 6: Katyayani Puja', tithiOffset: 5 },
      { dayNumber: 7, name: 'Navratri Day 7: Kalaratri Puja', tithiOffset: 6 },
      { dayNumber: 8, name: 'Navratri Day 8: Mahagauri Puja (Durga Ashtami)', tithiOffset: 7 },
      { dayNumber: 9, name: 'Navratri Day 9: Siddhidatri Puja (Maha Navami)', tithiOffset: 8 },
      { dayNumber: 10, name: 'Navratri Day 10: Vijayadashami / Dussehra', tithiOffset: 9 }
    ]
  },
  {
    id: 'ganesh_chaturthi',
    name: 'Ganesh Chaturthi',
    nameHi: 'गणेश चतुर्थी',
    alternateNames: ['Vinayaka Chaturthi', 'Ganeshotsav'],
    dateRule: { type: 'tithi', month: 'Bhadrapada', paksha: 'Shukla', tithi: 4 },
    duration: 10,
    category: 'major',
    deity: ['Ganesha'],
    region: 'all',
    significance: 'Commemorates the descent of Lord Ganesha to Earth from Mount Kailash with his mother Parvati.',
    rituals: ['Pranapratishtha (infusing life in clay Ganesha idol)', 'Shodashopachar 16-step daily aartis', 'Offering 21 modaks and durva grass', 'Grand Visarjan processions in water bodies'],
    fastingRules: 'Partial fasting during the day; food taken after evening Ganesh Puja.',
    pujaItems: ['Clay Ganesha idol', 'Red flowers & hibiscus', '21 blades of Durva grass', '21 Modaks', 'Sandalwood paste', 'Red vermilion (Sindoor)', 'Incense & camphor'],
    color: '#FF9100',
    subDays: [
      { dayNumber: 1, name: 'Ganesha Installation', tithiOffset: 0 },
      { dayNumber: 1.5, name: 'One & Half Day Visarjan', tithiOffset: 1 },
      { dayNumber: 5, name: 'Gauri-Ganpati Visarjan', tithiOffset: 4 },
      { dayNumber: 7, name: 'Seventh Day Visarjan', tithiOffset: 6 },
      { dayNumber: 10, name: 'Anant Chaturdashi (Grand Visarjan)', tithiOffset: 10 }
    ]
  },
  {
    id: 'krishna_janmashtami',
    name: 'Janmashtami',
    nameHi: 'कृष्ण जन्माष्टमी',
    alternateNames: ['Krishna Jayanti', 'Gokulashtami', 'Saatam Aatham'],
    dateRule: { type: 'tithi', month: 'Bhadrapada', paksha: 'Krishna', tithi: 8 }, // In Purnimanta, it falls in Bhadrapada Krishna
    duration: 1,
    category: 'major',
    deity: ['Krishna'],
    region: 'all',
    significance: 'Celebrating the birth of Lord Krishna, who appeared at midnight to eliminate King Kansa and restore Dharma.',
    rituals: ['Decorating swings (Jhulas) for Baby Krishna', 'Chanting Bhagavad Gita verses', 'Breaking pots of butter (Dahi Handi)', 'Fasting until midnight birth time'],
    fastingRules: 'Fasting until midnight (Nishita Kaal) without grains, broken by taking panchamrita and sweets.',
    pujaItems: ['Ladoo Gopal idol', 'Baby swing', 'Yellow silk clothes', 'Flute & peacock feather', 'Panchamrit ingredients', 'Coriander seeds panjiri', 'Butter & mishri'],
    color: '#00B0FF',
  },
  {
    id: 'maha_shivratri',
    name: 'Maha Shivratri',
    nameHi: 'महाशिवरात्रि',
    alternateNames: ['Great Night of Shiva', 'Shivaratri'],
    dateRule: { type: 'tithi', month: 'Phalguna', paksha: 'Krishna', tithi: 14 },
    duration: 1,
    category: 'major',
    deity: ['Shiva', 'Parvati'],
    region: 'all',
    significance: 'Commemorates the marriage of Shiva and Parvati, and the night Shiva performed the cosmic dance of creation and destruction (Tandava).',
    rituals: ['Night-long prayers and vigil (Jagaran)', 'Offering milk, water, and honey abhishek to Shiva Lingam', 'Offering Bilva leaves and dhatura fruits', '4 Prahar pujas every 3 hours'],
    fastingRules: 'Strict dry fasting or milk/fruit fasting for 24 hours, broken on the next morning.',
    pujaItems: ['Shiva Lingam', 'Bilva leaves (three-leafed)', 'Dhatura fruit & flowers', 'Raw milk & sugarcane juice', 'Sandalwood paste & ashes (Bhasma)', 'Honey & ghee'],
    color: '#311B92',
  },
  {
    id: 'ram_navami',
    name: 'Ram Navami',
    nameHi: 'राम नवमी',
    alternateNames: ['Sri Rama Navami', 'Rama Jayanti'],
    dateRule: { type: 'tithi', month: 'Chaitra', paksha: 'Shukla', tithi: 9 },
    duration: 1,
    category: 'major',
    deity: ['Rama', 'Sita', 'Lakshmana', 'Hanuman'],
    region: 'all',
    significance: 'Birth anniversary of Lord Rama, the ideal king and seventh avatar of Lord Vishnu.',
    rituals: ['Performing puja at noon (Madhyahna birth time)', 'Reading Rama Charit Manas and Ramayana', 'Satyasingh/processions with decorated chariots', 'Chanting Ram dhun songs'],
    fastingRules: 'Partial or full fasting until noon birth puja, followed by phalahari food.',
    pujaItems: ['Rama-Sita-Lakshmana idol', 'Bow and arrow symbols', 'Saffron paste', 'Yellow flowers', 'Kheer (sweet pudding)', 'Tulsi leaves'],
    color: '#FF6D00',
  },
  {
    id: 'durga_puja',
    name: 'Durga Puja',
    nameHi: 'दुर्गा पूजा',
    alternateNames: ['Pujo', 'Durgotsav', 'Akalbodhan'],
    dateRule: { type: 'tithi', month: 'Ashvina', paksha: 'Shukla', tithi: 6 }, // Starts Shashti
    duration: 5,
    category: 'major',
    deity: ['Durga', 'Mahishasura'],
    region: 'East',
    significance: 'Celebrating Goddess Durga vanquishing the demon Mahishasura, symbolizing the victory of cosmic righteousness.',
    rituals: ['Pran Pratishtha of massive clay idols in Pandals', 'Sandhi Puja during the junction of Ashtami & Navami', 'Sindoor Khela (vermilion play) by married women', 'Visarjan processions with drums (Dhak)'],
    fastingRules: 'Fasting on Ashtami during the Sandhi Puja block.',
    pujaItems: ['Holy water from 7 rivers', 'Bel leaves & vermilion', 'Dhunuchi (incense burner)', 'Red sarees & fruits', 'Rice and pulses for bhog'],
    color: '#C2185B',
    subDays: [
      { dayNumber: 1, name: 'Maha Shashti (Akalbodhan)', tithiOffset: 0 },
      { dayNumber: 2, name: 'Maha Saptami', tithiOffset: 1 },
      { dayNumber: 3, name: 'Maha Ashtami (Sandhi Puja)', tithiOffset: 2 },
      { dayNumber: 4, name: 'Maha Navami', tithiOffset: 3 },
      { dayNumber: 5, name: 'Vijayadashami / Bisarjan', tithiOffset: 4 }
    ]
  },
  {
    id: 'makar_sankranti',
    name: 'Makar Sankranti',
    nameHi: 'मकर संक्रांति',
    alternateNames: ['Uttarayan', 'Pongal', 'Lohri', 'Magh Bihu', 'Khichdi'],
    dateRule: { type: 'solar', solarMonth: 'Makara', fixedDate: '01-14' }, // January 14
    duration: 1,
    category: 'major',
    deity: ['Surya'],
    region: 'all',
    significance: 'The transition of the Sun into Capricorn (Makara), marking the end of winter solstice and start of Uttarayan (sunward journey north).',
    rituals: ['Bathing in holy rivers (Ganga Sagar)', 'Kite flying competitions (Gujarat)', 'Eating Til-Gur sweets (sesame and jaggery)', 'Cooking Pongal rice pots outdoors'],
    fastingRules: 'No strict fasting, but meals are consumed after taking a holy dip and performing charity.',
    pujaItems: ['Sesame seeds (Til)', 'Jaggery (Gur)', 'Rice & yellow lentils', 'Kites & thread', 'Sun god copper idol'],
    color: '#FFEA00',
  },
  {
    id: 'rath_yatra',
    name: 'Rath Yatra',
    nameHi: 'रथ यात्रा',
    alternateNames: ['Chariot Festival of Puri', 'Gundicha Yatra'],
    dateRule: { type: 'tithi', month: 'Ashadha', paksha: 'Shukla', tithi: 2 },
    duration: 9,
    category: 'major',
    deity: ['Jagannath', 'Balabhadra', 'Subhadra'],
    region: 'East',
    significance: 'Annual journey of Lord Jagannath with siblings to their aunt\'s temple, the Gundicha Temple.',
    rituals: ['Pulling massive wooden chariots by thousands of hands', 'Chhera Pahanra (sweeping chariots by Puri King)', 'Providing Chappan Bhog to deities', 'Return chariot ride (Bahuda Yatra)'],
    fastingRules: 'Pilgrims don\'t fast, but eat strictly vegetarian Mahaprasad.',
    pujaItems: ['Jagannath wooden miniatures', 'Tulsi malas', 'Chariot ropes', 'Earthen lamps', 'Sweets & coconut'],
    color: '#D84315',
    subDays: [
      { dayNumber: 1, name: 'Rath Yatra Begins', tithiOffset: 0 },
      { dayNumber: 5, name: 'Hera Panchami', tithiOffset: 3 },
      { dayNumber: 9, name: 'Bahuda Yatra (Return Journey)', tithiOffset: 7 }
    ]
  },

  // ==========================================
  // TAMIL REGIONAL FESTIVALS
  // ==========================================
  {
    id: 'bhogi_pongal',
    name: 'Bhogi Pongal',
    nameHi: 'भोगी पोंगल',
    alternateNames: ['Bhogi'],
    dateRule: { type: 'solar', solarMonth: 'Margazhi', fixedDate: '01-13' },
    duration: 1,
    category: 'regional',
    deity: ['Indra'],
    region: 'South',
    significance: 'Worshipping Lord Indra for rains, discarding old household items, cleaning homes to invite fresh energy.',
    rituals: ['Burning old household items in a bonfire', 'Drawing large Kolams (floor decorations)', 'Playing drums (Bhogi kottu)'],
    fastingRules: 'None.',
    pujaItems: ['Kolam powder', 'Clay pots', 'Turmeric plant'],
    color: '#6A1B9A'
  },
  {
    id: 'thai_pongal',
    name: 'Thai Pongal',
    nameHi: 'थाई पोंगल',
    alternateNames: ['Main Pongal'],
    dateRule: { type: 'solar', solarMonth: 'Thai', fixedDate: '01-14' },
    duration: 1,
    category: 'regional',
    deity: ['Surya'],
    region: 'South',
    significance: 'Harvest festival thanking the Sun god for life and crop yields.',
    rituals: ['Boiling fresh rice and milk in clay pots until it spills over ("Pongalo Pongal!")', 'Worshipping Sun outdoors', 'Wearing new clothes'],
    fastingRules: 'None.',
    pujaItems: ['Clay pot', 'Sugarcane stalks', 'Fresh harvest rice', 'Milk & jaggery', 'Coconut'],
    color: '#7B1FA2'
  },
  {
    id: 'mattu_pongal',
    name: 'Mattu Pongal',
    nameHi: 'माट्टु पोंगल',
    alternateNames: ['Cattle Pongal'],
    dateRule: { type: 'solar', solarMonth: 'Thai', fixedDate: '01-15' },
    duration: 1,
    category: 'regional',
    deity: ['Nandi', 'Krishna'],
    region: 'South',
    significance: 'Expressing gratitude to cows and bulls that help in agriculture.',
    rituals: ['Bathing cattle and painting their horns', 'Tying garlands and bells around cow necks', 'Jallikattu (bull-taming event) in villages'],
    fastingRules: 'None.',
    pujaItems: ['Horn paints', 'Garlands & bells', 'Pongal rice for cows'],
    color: '#8E24AA'
  },
  {
    id: 'kanum_pongal',
    name: 'Kanum Pongal',
    nameHi: 'कानुम पोंगल',
    alternateNames: ['Kanuma'],
    dateRule: { type: 'solar', solarMonth: 'Thai', fixedDate: '01-16' },
    duration: 1,
    category: 'regional',
    deity: ['Surya'],
    region: 'South',
    significance: 'Family unions and social visits. Sisters pray for the wealth and longevity of their brothers.',
    rituals: ['Placing leftover Pongal on turmeric leaves for birds', 'Family outings and visiting relatives', 'Performing traditional folk dances'],
    fastingRules: 'None.',
    pujaItems: ['Turmeric leaves', 'Leftover Pongal rice', 'Betel leaves'],
    color: '#9C27B0'
  },
  {
    id: 'tamil_new_year',
    name: 'Puthandu',
    nameHi: 'पुथांडु (तमिल नव वर्ष)',
    alternateNames: ['Chithirai Puthandu'],
    dateRule: { type: 'solar', solarMonth: 'Chithirai', fixedDate: '04-14' },
    duration: 1,
    category: 'regional',
    deity: ['Brahma', 'Surya'],
    region: 'South',
    significance: 'The beginning of the Tamil New Year, aligned with the spring equinox.',
    rituals: ['Viewing auspicious items (Puthandu Kani) first thing in the morning', 'Reading the new Panchangam', 'Eating sweet, sour, and bitter neem flower pachadi'],
    fastingRules: 'None.',
    pujaItems: ['Raw gold, money, mirror', 'Fruits & vegetables', 'Neem flowers', 'New Tamil calendar'],
    color: '#AB47BC'
  },
  {
    id: 'aadi_perukku',
    name: 'Aadi Perukku',
    nameHi: 'आदि पेरुक्कु',
    alternateNames: ['Pathinettam Perukku'],
    dateRule: { type: 'solar', solarMonth: 'Aadi', fixedDate: '08-02' }, // Aadi 18th day (approx August 2/3)
    duration: 1,
    category: 'regional',
    deity: ['Ganga', 'Kaveri'],
    region: 'South',
    significance: 'Water-ritual celebrating the rising water levels in rivers during monsoons, thanking nature.',
    rituals: ['Bathing in rivers', 'Offering rice, flowers, and lit lamps to Kaveri river', 'Creating sweet tamarind rice feasts'],
    fastingRules: 'None.',
    pujaItems: ['Rice with turmeric', 'Flowers', 'Earthen lamps', 'Sandalwood & kumkum'],
    color: '#3F51B5'
  },
  {
    id: 'aadi_pooram',
    name: 'Aadi Pooram',
    nameHi: 'आदि पूरम',
    alternateNames: ['Andal Jayanti'],
    dateRule: { type: 'tithi', month: 'Shravana', paksha: 'Shukla', tithi: 5 }, // Aligned to Pooram nakshatra in Tamil Aadi month
    duration: 1,
    category: 'regional',
    deity: ['Andal (Goddess Devi)'],
    region: 'South',
    significance: 'The birth star anniversary of Andal, one of the 12 Alvars and writer of Tiruppavai.',
    rituals: ['Decorating Andal with glass bangles', 'Chanting Tiruppavai hymns', 'Vibrant temple processions'],
    fastingRules: 'Fasting until noon prayers.',
    pujaItems: ['Glass bangles', 'Yellow threads', 'Tulsi garlands', 'Sweet rice payasam'],
    color: '#E91E63'
  },
  {
    id: 'thaipusam',
    name: 'Thaipusam',
    nameHi: 'थाईपुसम',
    alternateNames: ['Thai Poosam'],
    dateRule: { type: 'tithi', month: 'Pausha', paksha: 'Shukla', tithi: 15 }, // Purnima of Tamil Thai month
    duration: 1,
    category: 'regional',
    deity: ['Murugan'],
    region: 'South',
    significance: 'Celebrating Murugan receiving the divine Vel spear from Goddess Parvati to destroy demon Surapadman.',
    rituals: ['Carrying Kavadi (wooden arches decorated with peacock feathers) on shoulders', 'Piercing skin/tongue with small spears', 'Walking barefoot to Murugan temples'],
    fastingRules: 'Strict vegetarian fasting for 48 days or 1 week prior to festival.',
    pujaItems: ['Kavadi frame', 'Milk pots (Pal Kudam)', 'Vibhuti (sacred ash)', 'Camphor'],
    color: '#00E676'
  },
  {
    id: 'panguni_uthiram',
    name: 'Panguni Uthiram',
    nameHi: 'पंगुनी उथिरम',
    dateRule: { type: 'tithi', month: 'Phalguna', paksha: 'Shukla', tithi: 15 }, // Tamil Panguni Purnima
    duration: 1,
    category: 'regional',
    deity: ['Shiva', 'Parvati', 'Murugan', 'Devasena'],
    region: 'South',
    significance: 'Celebrating the divine weddings of Shiva-Parvati, Murugan-Devasena, and Rama-Sita on this auspicious full moon.',
    rituals: ['Performing celestial wedding rituals (Kalyanotsavam) in temples', 'Carrying milk pots', 'Fasting for happy marriages'],
    fastingRules: 'Fasting from morning until the temple wedding rituals conclude in evening.',
    pujaItems: ['Wedding garlands', 'Mangalsutra threads', 'Turmeric & betel nuts', 'Sweets'],
    color: '#FF1744'
  },
  {
    id: 'chithirai_festival',
    name: 'Chithirai Madurai Festival',
    nameHi: 'चित्तिरई उत्सव (मदुरै)',
    alternateNames: ['Meenakshi Kalyanotsavam'],
    dateRule: { type: 'tithi', month: 'Chaitra', paksha: 'Shukla', tithi: 10 }, // Approx 10th to 15th of Chaitra Shukla
    duration: 15,
    category: 'regional',
    deity: ['Meenakshi', 'Sundareswarar', 'Alagar'],
    region: 'South',
    significance: 'Commemorates the coronation and celestial wedding of Goddess Meenakshi to Lord Sundareswarar.',
    rituals: ['Flag hoisting (Kodi Etram)', 'Coronation (Pattabhishekham)', 'Chariot pulling', 'Lord Alagar entering Vaigai river on a golden horse'],
    fastingRules: 'None.',
    pujaItems: ['Temple flags', 'Flowers', 'Panchamirtham'],
    color: '#4CAF50'
  },
  {
    id: 'karthigai_deepam',
    name: 'Karthigai Deepam',
    nameHi: 'कार्तिकेय दीपम',
    alternateNames: ['Festival of Lights of South'],
    dateRule: { type: 'tithi', month: 'Kartika', paksha: 'Shukla', tithi: 15 }, // Kartika Purnima
    duration: 1,
    category: 'regional',
    deity: ['Shiva', 'Murugan'],
    region: 'South',
    significance: 'Celebrating Lord Shiva manifesting as an infinite pillar of fire (Annamalai hill) to remove Brahma and Vishnu\'s ego.',
    rituals: ['Lighting rows of clay lamps (Agal vilakkus) around homes', 'Lighting the massive flame at Tiruvannamalai hill top', 'Burning charcoal crackers (Karthigai Chuttu)'],
    fastingRules: 'Fasting until the evening flame is lit on the mountain.',
    pujaItems: ['Agal Vilakku clay lamps', 'Oil & cotton wicks', 'Puffed rice (Pori) & jaggery offering'],
    color: '#FFC107'
  },
  {
    id: 'skanda_sashti',
    name: 'Skanda Sashti',
    nameHi: 'स्कन्द षष्ठी',
    alternateNames: ['Kanda Sashti Kavacham Festival'],
    dateRule: { type: 'tithi', month: 'Kartika', paksha: 'Shukla', tithi: 6 },
    duration: 6,
    category: 'regional',
    deity: ['Murugan'],
    region: 'South',
    significance: 'The six days Lord Murugan fought demon Surapadman, culminating in Soorasamharam (slaying demon).',
    rituals: ['Fasting for 6 days', 'Chanting Kanda Sashti Kavacham hymns daily', 'Viewing Soorasamharam enactment in temples'],
    fastingRules: 'Rigorous 6-day fast; some consume only one meal a day or only water/milk.',
    pujaItems: ['Murugan Vel', 'Vibhuti', 'Red flowers', 'Ghee lamp'],
    color: '#81C784'
  },

  // ==========================================
  // KERALA / MALAYALAM REGIONAL FESTIVALS
  // ==========================================
  {
    id: 'onam',
    name: 'Onam',
    nameHi: 'ओणम',
    alternateNames: ['Thiruvonam', 'Kerala Harvest Festival'],
    dateRule: { type: 'solar', solarMonth: 'Chingam', fixedDate: '08-25' }, // Roughly late August / September (derived by Shravana Nakshatra in Chingam)
    duration: 10,
    category: 'regional',
    deity: ['Vamana', 'Mahabali'],
    region: 'South',
    significance: 'Commemorates the annual visit of the legendary righteous King Mahabali from netherworld, and the Vamana avatar of Vishnu.',
    rituals: ['Designing intricate flower carpets (Pookalam) daily', 'Serving the grand 26-dish feast (Onam Sadya) on banana leaves', 'Pulling snake boats (Vallam Kali) in rivers', 'Tiger body painting dances (Puli Kali)'],
    fastingRules: 'None. A festival of feasting and abundance.',
    pujaItems: ['Fresh flowers of various colors', 'Clay pyramids representing Thrikkakara Appan (Vamana)', 'Brass lamp (Nilavilakku)', 'New Kerala Kasavu sarees/mundus'],
    color: '#2E7D32',
    subDays: [
      { dayNumber: 1, name: 'Atham (Pookalam Begins)', tithiOffset: 0 },
      { dayNumber: 2, name: 'Chithira', tithiOffset: 1 },
      { dayNumber: 3, name: 'Chodhi', tithiOffset: 2 },
      { dayNumber: 4, name: 'Vishakam', tithiOffset: 3 },
      { dayNumber: 5, name: 'Anizham (Boat Races Begin)', tithiOffset: 4 },
      { dayNumber: 6, name: 'Thriketa', tithiOffset: 5 },
      { dayNumber: 7, name: 'Moolam', tithiOffset: 6 },
      { dayNumber: 8, name: 'Pooradam (Idol making)', tithiOffset: 7 },
      { dayNumber: 9, name: 'Uthradom (First Onam)', tithiOffset: 8 },
      { dayNumber: 10, name: 'Thiruvonam (Main Day - Grand Feast)', tithiOffset: 9 }
    ]
  },
  {
    id: 'vishu',
    name: 'Vishu',
    nameHi: 'विषु (मलयालम नव वर्ष)',
    alternateNames: ['Malayalam New Year'],
    dateRule: { type: 'solar', solarMonth: 'Medam', fixedDate: '04-14' }, // Sun enters Aries
    duration: 1,
    category: 'regional',
    deity: ['Krishna', 'Vishnu'],
    region: 'South',
    significance: 'Malayalam New Year, representing the vernal equinox.',
    rituals: ['Viewing Vishu Kani (auspicious setup of gold, flowers, rice, fruits) at dawn', 'Elders giving money to youngsters (Vishu Kaineettam)', 'Eating Vishu Kanji and Vishu Katta'],
    fastingRules: 'None.',
    pujaItems: ['Uruli brass vessel', 'Kani Konna yellow flowers', 'Krishna idol', 'Coins, mirror, cucumber', 'Raw rice'],
    color: '#FBC02D'
  },
  {
    id: 'thiruvathira',
    name: 'Thiruvathira',
    nameHi: 'तिरुवातिरा',
    alternateNames: ['Arudra Darshan Kerala'],
    dateRule: { type: 'tithi', month: 'Margashirsha', paksha: 'Shukla', tithi: 15 }, // Arudra star in Malayalam Dhanu month
    duration: 1,
    category: 'regional',
    deity: ['Shiva'],
    region: 'South',
    significance: 'Women pray to Lord Shiva for marital bliss and longevity of their husbands.',
    rituals: ['Married women fast all day without rice', 'Performing Thiruvathirakali circular group dance around a lamp', 'Eating Thiruvathira Puzhuku (root vegetable dish)'],
    fastingRules: 'Rice-less fast; consuming arrowroot powder, tubers, and fruits.',
    pujaItems: ['Nilavilakku lamp', 'Ten sacred flowers (Dasapushpam)', 'Arrowroot powder (Koova)'],
    color: '#D81B60'
  },
  {
    id: 'thrissur_pooram',
    name: 'Thrissur Pooram',
    nameHi: 'त्रिशूर पूरम',
    alternateNames: ['Mother of all Poorams'],
    dateRule: { type: 'solar', solarMonth: 'Medam', fixedDate: '05-02' }, // Pooram nakshatra in Medam month (approx late April/May)
    duration: 1,
    category: 'regional',
    deity: ['Shiva (Vadakkunnathan)'],
    region: 'South',
    significance: 'Grand temple festival bringing together 10 major temples around Thrissur.',
    rituals: ['Procession of 30 caparisoned elephants', 'Kudamattom (rapidly changing colorful parasols on elephants)', 'Panchavadyam orchestra with 200+ artists', 'Spectacular midnight fireworks display'],
    fastingRules: 'None.',
    pujaItems: ['Elephant ornaments', 'Brass lamps', 'Traditional instruments'],
    color: '#E65100'
  },
  {
    id: 'attukal_pongala',
    name: 'Attukal Pongala',
    nameHi: 'अट्टुकाल पोंगाला',
    alternateNames: ['Largest Gathering of Women'],
    dateRule: { type: 'tithi', month: 'Magha', paksha: 'Shukla', tithi: 15 }, // Pooram star in Malayalam Kumbham month (Feb/Mar)
    duration: 1,
    category: 'regional',
    deity: ['Attukal Devi (Kannaki/Bhadrakali)'],
    region: 'South',
    significance: 'Offerings made by women to the goddess, creating a Guinness World Record for the largest annual gathering of women.',
    rituals: ['Millions of women cook sweet rice in earthen pots on brick stoves in streets', 'Offering Pongala sweet rice to Attukal Bhagavati'],
    fastingRules: 'Devotees fast until the pot boils over and the priest sprinkles holy water.',
    pujaItems: ['Earthen pot', 'Firewood & bricks', 'Rice, jaggery, grated coconut'],
    color: '#AD1457'
  },

  // ==========================================
  // SANKRANTI / PLANETARY TRANSITS
  // ==========================================
  {
    id: 'kumbha_sankranti',
    name: 'Kumbha Sankranti',
    nameHi: 'कुंभ संक्रांति',
    dateRule: { type: 'solar', solarMonth: 'Kumbha', fixedDate: '02-13' },
    duration: 1,
    category: 'sankranti',
    deity: ['Surya'],
    region: 'all',
    significance: 'Sun enters Aquarius. Auspicious for bathing in holy rivers, especially during Kumbh Mela.',
    rituals: ['Ganga Snan', 'Donating cows, food, and clothes to Brahmins', 'Chanting Gayatri Mantra'],
    fastingRules: 'Fasting during the Punya Kaal window.',
    pujaItems: ['Copper vessel', 'Water, vermilion, red flowers'],
    color: '#0D47A1'
  },
  {
    id: 'meena_sankranti',
    name: 'Meena Sankranti',
    nameHi: 'मीन संक्रांति',
    dateRule: { type: 'solar', solarMonth: 'Meena', fixedDate: '03-14' },
    duration: 1,
    category: 'sankranti',
    deity: ['Surya'],
    region: 'all',
    significance: 'Sun enters Pisces. Marks the end of solar winter and starting of spring transitions. Kharmas (inauspicious month) begins.',
    rituals: ['Sun prayers', 'Giving food and clothing to poor'],
    fastingRules: 'None.',
    pujaItems: ['Wheat, copper coin, sesame seeds'],
    color: '#1565C0'
  },
  {
    id: 'mesha_sankranti',
    name: 'Mesha Sankranti',
    nameHi: 'मेष संक्रांति',
    alternateNames: ['Solar New Year', 'Vaisakhi', 'Puthandu', 'Pohela Boishakh'],
    dateRule: { type: 'solar', solarMonth: 'Mesha', fixedDate: '04-14' },
    duration: 1,
    category: 'sankranti',
    deity: ['Surya'],
    region: 'all',
    significance: 'Sun enters Aries. Celebrated as the Solar New Year across India.',
    rituals: ['Bathing in rivers', 'Offering sattu (roasted grain flour) and jaggery', 'Performing New Year prayers'],
    fastingRules: 'None.',
    pujaItems: ['Sattu', 'Panchamrit', 'New clothes'],
    color: '#E65100'
  },
  {
    id: 'vrishabha_sankranti',
    name: 'Vrishabha Sankranti',
    nameHi: 'वृषभ संक्रांति',
    dateRule: { type: 'solar', solarMonth: 'Vrishabha', fixedDate: '05-15' },
    duration: 1,
    category: 'sankranti',
    deity: ['Surya', 'Nandi'],
    region: 'all',
    significance: 'Sun enters Taurus. Worshipping Lord Shiva and his vehicle Nandi.',
    rituals: ['Bathing in sacred water', 'Donating a cow or bull symbol', 'Worshipping Nandi bull'],
    fastingRules: 'None.',
    pujaItems: ['Cow dung, milk, Bilva leaves'],
    color: '#2E7D32'
  },
  {
    id: 'mithuna_sankranti',
    name: 'Mithuna Sankranti',
    nameHi: 'मिथुन संक्रांति',
    dateRule: { type: 'solar', solarMonth: 'Mithuna', fixedDate: '06-15' },
    duration: 1,
    category: 'sankranti',
    deity: ['Surya'],
    region: 'all',
    significance: 'Sun enters Gemini. Raja Parba (Earth goddess menstruation festival) celebrated in Odisha.',
    rituals: ['Donating grains and copper utensils', 'Hanging swings in trees (Odisha)'],
    fastingRules: 'None.',
    pujaItems: ['Copper vessels', 'Turmeric paste', 'Mangoes'],
    color: '#00897B'
  },
  {
    id: 'karka_sankranti',
    name: 'Karka Sankranti',
    nameHi: 'कर्क संक्रांति',
    dateRule: { type: 'solar', solarMonth: 'Karka', fixedDate: '07-16' },
    duration: 1,
    category: 'sankranti',
    deity: ['Surya'],
    region: 'all',
    significance: 'Sun enters Cancer. Marks the beginning of Dakshinayan (southward journey of the Sun) and solar monsoon season.',
    rituals: ['Donating umbrellas, shoes, and salt', 'Lord Vishnu prayers'],
    fastingRules: 'None.',
    pujaItems: ['Umbrella, grains, copper coins'],
    color: '#0097A7'
  },
  {
    id: 'simha_sankranti',
    name: 'Simha Sankranti',
    nameHi: 'सिंह संक्रांति',
    dateRule: { type: 'solar', solarMonth: 'Simha', fixedDate: '08-16' },
    duration: 1,
    category: 'sankranti',
    deity: ['Surya'],
    region: 'all',
    significance: 'Sun enters Leo. Devotees offer fresh ghee and dairy products.',
    rituals: ['Eating fresh cow ghee (traditional belief protects from insect bites)', 'Charity of grains'],
    fastingRules: 'None.',
    pujaItems: ['Cow ghee', 'Milk, honey', 'Wheat grains'],
    color: '#FF8F00'
  },
  {
    id: 'kanya_sankranti',
    name: 'Kanya Sankranti',
    nameHi: 'कन्या संक्रांति',
    dateRule: { type: 'solar', solarMonth: 'Kanya', fixedDate: '09-17' },
    duration: 1,
    category: 'sankranti',
    deity: ['Surya', 'Vishwakarma'],
    region: 'all',
    significance: 'Sun enters Virgo. Celebrated alongside Vishwakarma Puja, the architect of the universe.',
    rituals: ['Worshipping tools, machinery, and vehicles', 'Flying kites (West Bengal)'],
    fastingRules: 'None.',
    pujaItems: ['Tools/instruments', 'Flowers, incense, sweets'],
    color: '#FF6F00'
  },
  {
    id: 'tula_sankranti',
    name: 'Tula Sankranti',
    nameHi: 'तुला संक्रांति',
    dateRule: { type: 'solar', solarMonth: 'Tula', fixedDate: '10-17' },
    duration: 1,
    category: 'sankranti',
    deity: ['Surya', 'Lakshmi'],
    region: 'all',
    significance: 'Sun enters Libra. Marking the start of harvest season in East India. Garbha Sankranti in Odisha.',
    rituals: ['Offering fresh grain stalks to Lakshmi', 'Lighting evening lamps'],
    fastingRules: 'None.',
    pujaItems: ['Paddy grains', 'Rice flour lamps', 'Lotus flower'],
    color: '#FF5722'
  },
  {
    id: 'vrischika_sankranti',
    name: 'Vrischika Sankranti',
    nameHi: 'वृश्चिक संक्रांति',
    dateRule: { type: 'solar', solarMonth: 'Vrischika', fixedDate: '11-16' },
    duration: 1,
    category: 'sankranti',
    deity: ['Surya'],
    region: 'all',
    significance: 'Sun enters Scorpio. Auspicious window for ancestors shraddha and solar charity.',
    rituals: ['Kartika Snan', 'Lighting deepams in temples', 'Offering sesame seeds'],
    fastingRules: 'None.',
    pujaItems: ['Black sesame seeds', 'Rice, pulses', 'Earthen lamp'],
    color: '#E64A19'
  },
  {
    id: 'dhanu_sankranti',
    name: 'Dhanu Sankranti',
    nameHi: 'धनु संक्रांति',
    dateRule: { type: 'solar', solarMonth: 'Dhanu', fixedDate: '12-16' },
    duration: 1,
    category: 'sankranti',
    deity: ['Surya'],
    region: 'all',
    significance: 'Sun enters Sagittarius. Kharmas (inauspicious transit month) begins, stopping all marriages and house-warmings.',
    rituals: ['Worshipping Lord Surya and Lord Vishnu', 'Dhanu Mela (Odisha)'],
    fastingRules: 'None.',
    pujaItems: ['Panchamrit', 'Yellow flowers', 'Sweet rice offerings'],
    color: '#3E2723'
  },

  // ==========================================
  // AVATARS OF VISHNU (DASHAVATARA & MORE)
  // ==========================================
  {
    id: 'matsya_jayanti',
    name: 'Matsya Jayanti',
    nameHi: 'मत्स्य जयंती',
    dateRule: { type: 'tithi', month: 'Chaitra', paksha: 'Shukla', tithi: 3 },
    duration: 1,
    category: 'avatar',
    deity: ['Vishnu (Matsya)'],
    region: 'all',
    significance: 'Birth anniversary of the fish avatar of Lord Vishnu, who saved the Vedas and King Manu from a cosmic deluge.',
    rituals: ['Prayers to Lord Vishnu', 'Offering flour balls to fish in rivers/ponds', 'Donating water pots'],
    fastingRules: 'Partial fasting from sunrise to sunset.',
    pujaItems: ['Vishnu idol', 'Yellow clothes', 'Lotus flowers', 'Sweet offering'],
    color: '#FFB300'
  },
  {
    id: 'kurma_jayanti',
    name: 'Kurma Jayanti',
    nameHi: 'कूर्म जयंती',
    dateRule: { type: 'tithi', month: 'Vaisakha', paksha: 'Shukla', tithi: 15 }, // Purnima
    duration: 1,
    category: 'avatar',
    deity: ['Vishnu (Kurma)'],
    region: 'all',
    significance: 'Celebrating the tortoise avatar of Vishnu, who supported Mount Mandara on his back during the Churning of the Ocean (Samudra Manthan).',
    rituals: ['Offering prayers to Kurma/Vishnu', 'Donating to animal charities', 'Shiva Lingam abhishek'],
    fastingRules: 'Fasting on Purnima day.',
    pujaItems: ['Kurma bronze figure', 'Panchamrit', 'Sandalwood', 'Basil leaves'],
    color: '#FFA000'
  },
  {
    id: 'varaha_jayanti',
    name: 'Varaha Jayanti',
    nameHi: 'वराह जयंती',
    dateRule: { type: 'tithi', month: 'Bhadrapada', paksha: 'Shukla', tithi: 3 },
    duration: 1,
    category: 'avatar',
    deity: ['Vishnu (Varaha)'],
    region: 'all',
    significance: 'Celebrating the boar avatar of Vishnu, who rescued the Earth goddess Bhudevi from demon Hiranyaksha.',
    rituals: ['Installing clay Varaha idols', 'Worshipping soil/Mother Earth', 'Donating grains'],
    fastingRules: 'Fasting during the day, broken in the evening.',
    pujaItems: ['Varaha idol', 'Fresh soil/clay pot', 'Yellow flowers', 'Coconuts'],
    color: '#FF8F00'
  },
  {
    id: 'narasimha_jayanti',
    name: 'Narasimha Chaturdashi',
    nameHi: 'नृसिंह जयंती',
    alternateNames: ['Narasimha Jayanti'],
    dateRule: { type: 'tithi', month: 'Vaisakha', paksha: 'Shukla', tithi: 14 },
    duration: 1,
    category: 'avatar',
    deity: ['Vishnu (Narasimha)', 'Prahlad'],
    region: 'all',
    significance: 'Birth anniversary of the half-man, half-lion avatar of Vishnu, who appeared at dusk to protect devotee Prahlad and kill demon Hiranyakashipu.',
    rituals: ['Performing Narasimha abhishek at sunset (dusk)', 'Chanting Narasimha Kavacham', 'Fasting without water'],
    fastingRules: 'Strict fast until dusk (sunset time) when Lord Narasimha appeared.',
    pujaItems: ['Narasimha-Lakshmi idol', 'Red sandal paste', 'Tulsi leaves', 'Gram flour laddoos', 'Camphor'],
    color: '#FF6F00'
  },
  {
    id: 'vamana_jayanti',
    name: 'Vamana Jayanti',
    nameHi: 'वामन जयंती',
    dateRule: { type: 'tithi', month: 'Bhadrapada', paksha: 'Shukla', tithi: 12 },
    duration: 1,
    category: 'avatar',
    deity: ['Vishnu (Vamana)', 'Mahabali'],
    region: 'all',
    significance: 'Birth anniversary of the dwarf avatar of Vishnu, who subdued the demon king Mahabali with three steps.',
    rituals: ['Worshipping Vamana idols', 'Donating umbrellas, shoes, and clothes to young boys', 'Charity'],
    fastingRules: 'Fasting until noon.',
    pujaItems: ['Vamana representation (wooden/brass)', 'Umbrella', 'Water pot', 'Curd & honey'],
    color: '#F57C00'
  },
  {
    id: 'parashurama_jayanti',
    name: 'Parashurama Jayanti',
    nameHi: 'परशुराम जयंती',
    dateRule: { type: 'tithi', month: 'Vaisakha', paksha: 'Shukla', tithi: 3 }, // Akshaya Tritiya
    duration: 1,
    category: 'avatar',
    deity: ['Vishnu (Parashurama)'],
    region: 'all',
    significance: 'Birth anniversary of the sixth avatar of Lord Vishnu, a Brahmin warrior carrying an axe.',
    rituals: ['Axe worship (Shastra Puja)', 'Keeping fast', 'Performing havan'],
    fastingRules: 'Partial fasting during the day.',
    pujaItems: ['Axe / weapon symbol', 'Yellow flowers', 'Ghee, barley', 'Sandalwood'],
    color: '#E65100'
  },
  {
    id: 'buddha_purnima',
    name: 'Buddha Purnima',
    nameHi: 'बुद्ध पूर्णिमा',
    alternateNames: ['Buddha Jayanti', 'Vesak'],
    dateRule: { type: 'tithi', month: 'Vaisakha', paksha: 'Shukla', tithi: 15 },
    duration: 1,
    category: 'avatar',
    deity: ['Vishnu (Buddha)'],
    region: 'all',
    significance: 'Celebrating the birth, enlightenment (Nirvana), and death (Parinirvana) of Gautama Buddha, accepted as an avatar of Vishnu in Puranas.',
    rituals: ['Meditating and reciting Buddhist suttas', 'Worshipping Bodhi trees', 'Feeding birds and poor', 'Abstaining from non-vegetarian foods'],
    fastingRules: 'Auspicious full moon fast.',
    pujaItems: ['Buddha statue', 'White flowers', 'Kheer (sweet rice pudding)', 'Incense'],
    color: '#FFB300'
  },
  {
    id: 'kalki_jayanti',
    name: 'Kalki Jayanti',
    nameHi: 'कल्कि जयंती',
    dateRule: { type: 'tithi', month: 'Shravana', paksha: 'Shukla', tithi: 6 },
    duration: 1,
    category: 'avatar',
    deity: ['Vishnu (Kalki)'],
    region: 'all',
    significance: 'Dedicated to the future tenth avatar of Vishnu, prophesied to appear on a white horse to destroy evil at the end of Kali Yuga.',
    rituals: ['Chanting Vishnu Sahasranama', 'Reading Kalki Purana passages', 'Prayers for world peace'],
    fastingRules: 'Fasting until sunset.',
    pujaItems: ['White horse symbol/painting', 'Lotus flowers', 'Yellow rice', 'Ghee lamp'],
    color: '#FF5722'
  },

  // ==========================================
  // OTHER MAIN LUNI-SOLAR FESTIVALS
  // ==========================================
  {
    id: 'basant_panchami',
    name: 'Basant Panchami',
    nameHi: 'बसंत पंचमी',
    alternateNames: ['Saraswati Puja'],
    dateRule: { type: 'tithi', month: 'Magha', paksha: 'Shukla', tithi: 5 },
    duration: 1,
    category: 'major',
    deity: ['Saraswati'],
    region: 'all',
    significance: 'Worship of the goddess of knowledge, Saraswati, marking the advent of spring (Basant).',
    rituals: ['Vidyarambham (introducing letters to toddlers)', 'Wearing yellow dresses', 'Flying yellow kites', 'Placing books and instruments near the goddess'],
    fastingRules: 'Fasting until Saraswati Puja is completed at midday.',
    pujaItems: ['Saraswati idol', 'Yellow flowers', 'Yellow rice offering', 'Books & pens', 'Veena/instrument'],
    color: '#FFD54F'
  },
  {
    id: 'ratha_saptami',
    name: 'Ratha Saptami',
    nameHi: 'रथ सप्तमी',
    alternateNames: ['Surya Jayanti'],
    dateRule: { type: 'tithi', month: 'Magha', paksha: 'Shukla', tithi: 7 },
    duration: 1,
    category: 'major',
    deity: ['Surya'],
    region: 'all',
    significance: 'The birth of the Sun god, Surya, and the turning of his chariot towards the northern hemisphere.',
    rituals: ['Taking a bath with Arka leaves on shoulders and head at sunrise', 'Cooking milk porridge in copper pots under the Sun', 'Drawing Sun chariot Rangolis'],
    fastingRules: 'Fasting until sunrise prayers.',
    pujaItems: ['Arka leaves (Calotropis)', 'Copper pot', 'Milk & jaggery', 'Kumkum'],
    color: '#FFB300'
  },
  {
    id: 'bhishma_ashtami',
    name: 'Bhishma Ashtami',
    nameHi: 'भीष्म अष्टमी',
    dateRule: { type: 'tithi', month: 'Magha', paksha: 'Shukla', tithi: 8 },
    duration: 1,
    category: 'vrat',
    deity: ['Bhishma'],
    region: 'all',
    significance: 'Death anniversary of Bhishma Pitamaha, who voluntarily left his body on this auspicious day (having the boon of Ichha-Mrityu).',
    rituals: ['Performing Bhishma Tarpan (libations) in water bodies', 'Ancestor worship'],
    fastingRules: 'None, but Tarpan is performed before eating.',
    pujaItems: ['Kusha grass', 'Black sesame seeds', 'Ganga water'],
    color: '#607D8B'
  },
  {
    id: 'rang_panchami',
    name: 'Rang Panchami',
    nameHi: 'रंग पंचमी',
    dateRule: { type: 'tithi', month: 'Phalguna', paksha: 'Krishna', tithi: 5 },
    duration: 1,
    category: 'major',
    deity: ['Krishna', 'Radha'],
    region: 'West',
    significance: 'Celebrated five days after Holi in Maharashtra and Madhya Pradesh, representing the victory over five elements.',
    rituals: ['Playing with colored water', 'Throwing gulal in the air', 'Preparing sweet puran polis'],
    fastingRules: 'None.',
    pujaItems: ['Gulal powder', 'Water color', 'Sweets'],
    color: '#80DEEA'
  },
  {
    id: 'gudi_padwa',
    name: 'Gudi Padwa',
    nameHi: 'गुड़ी पड़वा',
    alternateNames: ['Marathi New Year'],
    dateRule: { type: 'tithi', month: 'Chaitra', paksha: 'Shukla', tithi: 1 },
    duration: 1,
    category: 'major',
    deity: ['Brahma', 'Rama'],
    region: 'West',
    significance: 'The Marathi Hindu New Year. Commemorates Lord Rama\'s victory return and the day Brahma created the universe.',
    rituals: ['Hoisting a decorated Gudi flag outside homes', 'Eating bitter neem leaves mixed with jaggery', 'Eating sweet Shrikhand and Puri'],
    fastingRules: 'None.',
    pujaItems: ['Gudi flag staff', 'Copper pot', 'Neem & mango leaves', 'Garland & sugar candies'],
    color: '#FF7043'
  },
  {
    id: 'ugadi',
    name: 'Ugadi',
    nameHi: 'उगादी (तेलुगु नव वर्ष)',
    alternateNames: ['Telugu New Year', 'Yugadi'],
    dateRule: { type: 'tithi', month: 'Chaitra', paksha: 'Shukla', tithi: 1 },
    duration: 1,
    category: 'major',
    deity: ['Brahma'],
    region: 'South',
    significance: 'The Hindu New Year for Telugu and Kannada regions, meaning start of Yuga.',
    rituals: ['Eating Ugadi Pachadi (6 tastes: sweet, sour, bitter, salty, spicy, tangy)', 'Panchanga Sravanam (reading predictions)', 'Decorating doors with mango leaves'],
    fastingRules: 'None.',
    pujaItems: ['Ugadi Pachadi ingredients (neem flowers, raw mango, tamarind, jaggery, chilli, salt)', 'Fresh mango leaves'],
    color: '#E64A19'
  },
  {
    id: 'akshaya_tritiya',
    name: 'Akshaya Tritiya',
    nameHi: 'अक्षय तृतीया',
    alternateNames: ['Akha Teej'],
    dateRule: { type: 'tithi', month: 'Vaisakha', paksha: 'Shukla', tithi: 3 },
    duration: 1,
    category: 'major',
    deity: ['Lakshmi', 'Vishnu (Parashurama)'],
    region: 'all',
    significance: 'A day of unending success. Believed to be the day Treta Yuga began, Ganga descended, and Parashurama was born.',
    rituals: ['Purchasing gold or silver ornaments', 'Donating water, umbrellas, and barley to the needy', 'Starting new business accounts'],
    fastingRules: 'Auspicious day for charity and fasts.',
    pujaItems: ['Gold coin/item', 'Water pot (Kalash)', 'Sandalwood', 'Barley'],
    color: '#FFC107'
  },
  {
    id: 'vat_savitri',
    name: 'Vat Savitri Vrat',
    nameHi: 'वट सावित्री व्रत',
    dateRule: { type: 'tithi', month: 'Jyeshtha', paksha: 'Krishna', tithi: 15 }, // Amavasya in Purnimanta system
    duration: 1,
    category: 'vrat',
    deity: ['Savitri', 'Satyavan', 'Yama'],
    region: 'North/West',
    significance: 'Married women pray for the long life of their husbands, honoring Savitri who rescued her husband Satyavan from Yama.',
    rituals: ['Tying a red thread around a Banyan tree (Vat Vriksha) while circumambulating 108 times', 'Offering fruits and wet grams to banyan tree', 'Listening to Savitri-Satyavan katha'],
    fastingRules: 'Strict fasting; broken after wrapping the tree and doing puja.',
    pujaItems: ['Banyan tree branches/access', 'Red cotton thread', 'Sprouted grains (grams)', 'Wet pulses', 'Sita-Satyavan katha book'],
    color: '#4A148C'
  },
  {
    id: 'ganga_dussehra',
    name: 'Ganga Dussehra',
    nameHi: 'गंगा दशहरा',
    dateRule: { type: 'tithi', month: 'Jyeshtha', paksha: 'Shukla', tithi: 10 },
    duration: 1,
    category: 'major',
    deity: ['Ganga'],
    region: 'North',
    significance: 'The day Goddess Ganga descended from heaven to Earth via Shiva\'s locks to purify souls.',
    rituals: ['Taking a bath in Ganga river', 'Lighting clay lamps (Deep Daan) in river', 'Donating hand fans and melons'],
    fastingRules: 'Bathing fast; broken after prayers.',
    pujaItems: ['Ganga water pot', 'Clay lamps', 'Watermelon', 'Barley'],
    color: '#00E5FF'
  },
  {
    id: 'guru_purnima',
    name: 'Guru Purnima',
    nameHi: 'गुरु पूर्णिमा',
    alternateNames: ['Vyasa Purnima'],
    dateRule: { type: 'tithi', month: 'Ashadha', paksha: 'Shukla', tithi: 15 },
    duration: 1,
    category: 'major',
    deity: ['Vyasa', 'Gurus'],
    region: 'all',
    significance: 'Honoring spiritual and academic teachers, commemorating the birth of sage Veda Vyasa.',
    rituals: ['Performing Guru Puja at ashrams/homes', 'Worshipping sandals (Padukas) of spiritual guides', 'Seeking blessings from teachers'],
    fastingRules: 'Full moon fast.',
    pujaItems: ['Guru photo/representation', 'Paduka sandals', 'Flowers, fruits, incense', 'Sweets'],
    color: '#FFA000'
  },
  {
    id: 'nag_panchami',
    name: 'Nag Panchami',
    nameHi: 'नाग पंचमी',
    dateRule: { type: 'tithi', month: 'Shravana', paksha: 'Shukla', tithi: 5 },
    duration: 1,
    category: 'major',
    deity: ['Shesha', 'Ananta (Snakes)'],
    region: 'all',
    significance: 'Worshipping serpent deities to seek protection and wealth, preventing snake bites.',
    rituals: ['Offering milk to snakes/snake holes', 'Drawing snake images on doors with charcoal', 'Chanting Nag mantras'],
    fastingRules: 'Fasting on the Panchami day.',
    pujaItems: ['Snake copper idols', 'Raw milk & turmeric', 'Marigold flowers', 'Neem leaves'],
    color: '#1B5E20'
  },
  {
    id: 'hariyali_teej',
    name: 'Hariyali Teej',
    nameHi: 'हरियाली तीज',
    alternateNames: ['Shravan Teej'],
    dateRule: { type: 'tithi', month: 'Shravana', paksha: 'Shukla', tithi: 3 },
    duration: 1,
    category: 'vrat',
    deity: ['Parvati', 'Shiva'],
    region: 'North',
    significance: 'Celebrating spring greenery, representing Parvati\'s reunion with Lord Shiva.',
    rituals: ['Observing green color (wearing green sarees and bangles)', 'Hanging swings in trees', 'Applying henna mehndi on palms'],
    fastingRules: 'Nirjala (waterless) fast by married women.',
    pujaItems: ['Shiva-Parvati clay idols', 'Green bangles & vermilion', 'Teej katha book', 'Mehndi powder'],
    color: '#4CAF50'
  },
  {
    id: 'raksha_bandhan',
    name: 'Raksha Bandhan',
    nameHi: 'रक्षा बंधन',
    alternateNames: ['Rakhi', 'Narali Purnima'],
    dateRule: { type: 'tithi', month: 'Shravana', paksha: 'Shukla', tithi: 15 },
    duration: 1,
    category: 'major',
    deity: ['Krishna (and Draupadi)'],
    region: 'all',
    significance: 'Celebrating the protective bond between brothers and sisters.',
    rituals: ['Sisters tie protective Rakhi threads on brothers\' wrists', 'Brothers present gifts and promise protection', 'Applying roli tilak'],
    fastingRules: 'Fasting until the Rakhi thread is tied.',
    pujaItems: ['Rakhi threads', 'Roli & rice (akshat)', 'Coconut', 'Sweets'],
    color: '#FF3D00'
  },
  {
    id: 'radha_ashtami',
    name: 'Radha Ashtami',
    nameHi: 'राधा अष्टमी',
    dateRule: { type: 'tithi', month: 'Bhadrapada', paksha: 'Shukla', tithi: 8 },
    duration: 1,
    category: 'major',
    deity: ['Radha'],
    region: 'all',
    significance: 'Birth anniversary of Goddess Radha, the divine consort of Lord Krishna, born in Barsana.',
    rituals: ['Midday grand puja at Barsana temple', 'Chanting Radha Sahasranama', 'Offering chappan bhog'],
    fastingRules: 'Fasting until noon birth time.',
    pujaItems: ['Radha Rani idol', 'Yellow clothes', 'Lotus flowers', 'Sweets & milk products'],
    color: '#EC407A'
  },
  {
    id: 'anant_chaturdashi',
    name: 'Anant Chaturdashi',
    nameHi: 'अनंत चतुर्दशी',
    dateRule: { type: 'tithi', month: 'Bhadrapada', paksha: 'Shukla', tithi: 14 },
    duration: 1,
    category: 'major',
    deity: ['Vishnu (Anant)'],
    region: 'all',
    significance: 'Worshipping Lord Vishnu in his infinite form (Ananta). Also the final day of Ganeshotsav Visarjan.',
    rituals: ['Tying a red/yellow thread with 14 knots (Ananta sutra) on arms', 'Grand Ganesh Visarjan processions'],
    fastingRules: 'None, but puja is performed before taking meals.',
    pujaItems: ['Ananta thread (14 knots)', 'Vishnu idol', 'Ghee, honey, fruits'],
    color: '#FF6F00'
  },
  {
    id: 'mahalaya',
    name: 'Mahalaya',
    nameHi: 'महालया',
    dateRule: { type: 'tithi', month: 'Ashvina', paksha: 'Krishna', tithi: 15 }, // Amavasya
    duration: 1,
    category: 'major',
    deity: ['Ancestors', 'Durga'],
    region: 'all',
    significance: 'End of Pitru Paksha (fortnight of ancestors) and start of Devi Paksha (Navratri). Marks the descent of Goddess Durga to Earth.',
    rituals: ['Offering Tarpan to ancestors in Ganga river', 'Listening to Mahishasuramardini radio recital (Bengal)'],
    fastingRules: 'Fasting until Tarpan rituals are completed at dawn.',
    pujaItems: ['Sesame seeds', 'Water, barley', 'Kusha grass'],
    color: '#E0F2F1'
  },
  {
    id: 'karwa_chauth',
    name: 'Karwa Chauth',
    nameHi: 'करवा चौथ',
    dateRule: { type: 'tithi', month: 'Kartika', paksha: 'Krishna', tithi: 4 },
    duration: 1,
    category: 'vrat',
    deity: ['Chauth Mata (Parvati)', 'Ganesha', 'Shiva'],
    region: 'North',
    significance: 'Strict fasting observed by married Hindu women for the safety and long life of their husbands.',
    rituals: ['Waterless fast from sunrise to moonrise', 'Worshipping clay pots (Karwas)', 'Viewing husband through a sieve after moonrise'],
    fastingRules: 'Strict Nirjala (no food/water) fast all day, broken only after moon sighting.',
    pujaItems: ['Clay Karwa pot with water', 'Sieve (Channi)', 'Karwa Chauth katha book', 'Sargi (pre-dawn meal basket)', 'Shringar items'],
    color: '#C2185B'
  },
  {
    id: 'ahoi_ashtami',
    name: 'Ahoi Ashtami',
    nameHi: 'अहोई अष्टमी',
    dateRule: { type: 'tithi', month: 'Kartika', paksha: 'Krishna', tithi: 8 },
    duration: 1,
    category: 'vrat',
    deity: ['Ahoi Mata (Parvati)'],
    region: 'North',
    significance: 'Mothers fast for the well-being and long life of their children.',
    rituals: ['Drawing Ahoi Mata image on walls', 'Fasting until star-rise in evening', 'Offering water to stars'],
    fastingRules: 'Fasting until stars are visible in the evening sky.',
    pujaItems: ['Ahoi Mata calendar/painting', 'Clay pot', 'Grains, sweets, coins'],
    color: '#7B1FA2'
  },
  {
    id: 'chhath_puja',
    name: 'Chhath Puja',
    nameHi: 'छठ पूजा',
    alternateNames: ['Chhathi Maiya', 'Rana Mai'],
    dateRule: { type: 'tithi', month: 'Kartika', paksha: 'Shukla', tithi: 6 },
    duration: 4,
    category: 'major',
    deity: ['Surya', 'Chhathi Maiya'],
    region: 'North/East',
    significance: 'Vedic sun worship expressing gratitude for life on Earth, praying for family health.',
    rituals: ['Strict fasting, bathing in rivers', 'Offering Arghya (libations) in bamboo baskets (Soop)', 'Singing folk songs at river ghats'],
    fastingRules: '36-hour strict fast without water (Nirjala).',
    pujaItems: ['Bamboo baskets (Soop)', 'Thekua cookies', 'Sugarcane', 'Raw turmeric & ginger', 'Coconut'],
    color: '#FF6F00',
    subDays: [
      { dayNumber: 1, name: 'Nahay Khay (Holy Bath & Meal)', tithiOffset: -2 },
      { dayNumber: 2, name: 'Lohanda & Kharna (Evening Sweet Meal)', tithiOffset: -1 },
      { dayNumber: 3, name: 'Sandhya Arghya (Evening Sun Worship)', tithiOffset: 0 },
      { dayNumber: 4, name: 'Usha Arghya (Morning Sun Worship - Breaking Fast)', tithiOffset: 1 }
    ]
  },
  {
    id: 'tulsi_vivah',
    name: 'Tulsi Vivah',
    nameHi: 'तुलसी विवाह',
    dateRule: { type: 'tithi', month: 'Kartika', paksha: 'Shukla', tithi: 12 },
    duration: 1,
    category: 'major',
    deity: ['Tulsi', 'Shaligram (Vishnu)'],
    region: 'all',
    significance: 'Ceremonial marriage of the Tulsi plant to Shaligram (stone form of Vishnu), marking the start of the Hindu wedding season.',
    rituals: ['Decorating the Tulsi pot like a bride', 'Performing Vedic marriage rituals with Shaligram', 'Sharing wedding sweets'],
    fastingRules: 'None, but the puja is highly auspicious.',
    pujaItems: ['Tulsi plant', 'Shaligram stone / Krishna idol', 'Bridal chunri & bangles', 'Sugarcane arch', 'Mangalsutra'],
    color: '#00C853'
  },
  {
    id: 'dev_uthani_ekadashi',
    name: 'Dev Uthani Ekadashi',
    nameHi: 'देवउठनी एकादशी',
    alternateNames: ['Prabodhini Ekadashi'],
    dateRule: { type: 'tithi', month: 'Kartika', paksha: 'Shukla', tithi: 11 },
    duration: 1,
    category: 'ekadashi',
    deity: ['Vishnu'],
    region: 'all',
    significance: 'The day Lord Vishnu wakes up from his four-month cosmic sleep (Chaturmas), resuming all auspicious social activities.',
    rituals: ['Fasting, lighting lamps around houses', 'Starting Tulsi Vivah'],
    fastingRules: 'Strict grain-less Ekadashi fast.',
    pujaItems: ['Sugarcane bundles', 'Sweet potato', 'Water chestnut (Singhara)', 'Yellow flowers'],
    color: '#FFC107'
  },
  {
    id: 'kartik_purnima',
    name: 'Kartik Purnima',
    nameHi: 'कार्तिक पूर्णिमा',
    alternateNames: ['Dev Diwali'],
    dateRule: { type: 'tithi', month: 'Kartika', paksha: 'Shukla', tithi: 15 },
    duration: 1,
    category: 'major',
    deity: ['Shiva', 'Vishnu'],
    region: 'all',
    significance: 'Celebrating Lord Shiva destroying demon Tripurasura (Tripuri Purnima) and Lord Vishnu\'s Matsya avatar. Dev Diwali in Varanasi.',
    rituals: ['Lighting thousands of clay lamps at Ganga river banks (Varanasi)', 'Taking a holy dip at Pushkar or Ganga', 'Lighting lamps in temples'],
    fastingRules: 'Full moon fast.',
    pujaItems: ['Clay lamps', 'Raw milk & honey', 'White flowers', 'Incense'],
    color: '#FFA000'
  },
  {
    id: 'gita_jayanti',
    name: 'Gita Jayanti',
    nameHi: 'गीता जयंती',
    dateRule: { type: 'tithi', month: 'Margashirsha', paksha: 'Shukla', tithi: 11 },
    duration: 1,
    category: 'major',
    deity: ['Krishna'],
    region: 'all',
    significance: 'Commemorates the day Lord Krishna spoke the Bhagavad Gita to Arjuna at Kurukshetra battlefield.',
    rituals: ['Reading all 18 chapters of Bhagavad Gita', 'Performing Gita Havan', 'Holding religious discourses'],
    fastingRules: 'None, but many observe Ekadashi fast (Mokshada Ekadashi).',
    pujaItems: ['Bhagavad Gita book', 'Yellow flowers', 'Tulsi leaves', 'Ghee lamp'],
    color: '#FBC02D'
  },
  {
    id: 'vivah_panchami',
    name: 'Vivah Panchami',
    nameHi: 'विवाह पंचमी',
    dateRule: { type: 'tithi', month: 'Margashirsha', paksha: 'Shukla', tithi: 5 },
    duration: 1,
    category: 'major',
    deity: ['Rama', 'Sita'],
    region: 'all',
    significance: 'Celebrating the celestial wedding anniversary of Lord Rama and Goddess Sita at Janakpur.',
    rituals: ['Performing wedding rituals (Kalyanam) of Rama-Sita idols', 'Staging Rama-Sita wedding dramas'],
    fastingRules: 'None.',
    pujaItems: ['Rama-Sita idols', 'Wedding garlands', 'Saffron & vermilion', 'Sweets'],
    color: '#E040FB'
  },

  // ==========================================
  // SAINTS AND GURUS JAYANTIS
  // ==========================================
  {
    id: 'vyasa_jayanti',
    name: 'Vyasa Jayanti',
    nameHi: 'व्यास जयंती',
    dateRule: { type: 'tithi', month: 'Ashadha', paksha: 'Shukla', tithi: 15 }, // Guru Purnima
    duration: 1,
    category: 'gurus',
    deity: ['Vyasa'],
    region: 'all',
    significance: 'Birth anniversary of Veda Vyasa, the compiler of the Vedas, Mahabharata, and Puranas.',
    rituals: ['Guru Puja', 'Reading scripture verses', 'Worshipping scriptures'],
    fastingRules: 'None.',
    pujaItems: ['Scriptures', 'Sandalwood', 'Garlands'],
    color: '#E0F2F1'
  },
  {
    id: 'valmiki_jayanti',
    name: 'Valmiki Jayanti',
    nameHi: 'वाल्मीकि जयंती',
    dateRule: { type: 'tithi', month: 'Ashvina', paksha: 'Shukla', tithi: 15 }, // Sharad Purnima
    duration: 1,
    category: 'gurus',
    deity: ['Valmiki'],
    region: 'all',
    significance: 'Birth anniversary of sage Valmiki, the writer of the epic Ramayana.',
    rituals: ['Reciting Ramayana', 'Processions carrying Valmiki portraits'],
    fastingRules: 'None.',
    pujaItems: ['Ramayana script', 'White flowers', 'Incense'],
    color: '#B0BEC5'
  },
  {
    id: 'shankaracharya_jayanti',
    name: 'Adi Shankaracharya Jayanti',
    nameHi: 'आदि शंकराचार्य जयंती',
    dateRule: { type: 'tithi', month: 'Vaisakha', paksha: 'Shukla', tithi: 5 },
    duration: 1,
    category: 'gurus',
    deity: ['Shankaracharya'],
    region: 'all',
    significance: 'Birth anniversary of Adi Shankaracharya, who consolidated the doctrine of Advaita Vedanta.',
    rituals: ['Worshipping Shankaracharya idols', 'Discussing Advaita philosophy', 'Chanting Bhaja Govindam'],
    fastingRules: 'None.',
    pujaItems: ['Shankaracharya portrait', 'Sandalwood', 'Tulsi'],
    color: '#CFD8DC'
  },
  {
    id: 'ramanuja_jayanti',
    name: 'Ramanujacharya Jayanti',
    nameHi: 'रामानुजाचार्य जयंती',
    dateRule: { type: 'solar', solarMonth: 'Chithirai', fixedDate: '04-20' }, // Thiruvathirai star in Tamil Chithirai
    duration: 1,
    category: 'gurus',
    deity: ['Ramanujacharya'],
    region: 'South',
    significance: 'Birth anniversary of Ramanujacharya, the exponent of Vishishtadvaita Vedanta.',
    rituals: ['Temple visits', 'Chanting Divya Prabandham hymns'],
    fastingRules: 'None.',
    pujaItems: ['Ramanuja portrait', 'Tulsi', 'Saffron'],
    color: '#ECEFF1'
  },
  {
    id: 'guru_nanak_jayanti',
    name: 'Guru Nanak Gurpurab',
    nameHi: 'गुरु नानक जयंती',
    dateRule: { type: 'tithi', month: 'Kartika', paksha: 'Shukla', tithi: 15 }, // Kartik Purnima
    duration: 1,
    category: 'gurus',
    deity: ['Guru Nanak'],
    region: 'all',
    significance: 'The birth anniversary of the founder of Sikhism, Guru Nanak Dev Ji.',
    rituals: ['Reading Guru Granth Sahib (Akhand Path)', 'Langars (community free kitchens)', 'Prabhat Pheris morning processions'],
    fastingRules: 'None.',
    pujaItems: ['Kada Prasad', 'Flowers', 'Incense'],
    color: '#FFCA28'
  },
  {
    id: 'guru_gobind_singh_jayanti',
    name: 'Guru Gobind Singh Jayanti',
    nameHi: 'गुरु गोबिंद सिंह जयंती',
    dateRule: { type: 'solar', solarMonth: 'Pausha', fixedDate: '01-05' }, // Varies (normally Jan 5)
    duration: 1,
    category: 'gurus',
    deity: ['Guru Gobind Singh'],
    region: 'all',
    significance: 'Birth anniversary of the tenth Sikh Guru, creator of the Khalsa.',
    rituals: ['Nagar Kirtan processions', 'Reciting historical poems', 'Langars'],
    fastingRules: 'None.',
    pujaItems: ['Kada Prasad', 'Lamps'],
    color: '#FFB300'
  }
];

// Add the remaining 24 Ekadashis dynamically if not already added
const ekadashiMonths = [
  { month: "Chaitra", shukla: "Kamada", krishna: "Varuthini" },
  { month: "Vaisakha", shukla: "Mohini", krishna: "Apara" },
  { month: "Jyeshtha", shukla: "Nirjala", krishna: "Yogini" },
  { month: "Ashadha", shukla: "Devshayani", krishna: "Kamika" },
  { month: "Shravana", shukla: "Shravana Putrada", krishna: "Aja" },
  { month: "Bhadrapada", shukla: "Parsva", krishna: "Indira" },
  { month: "Ashvina", shukla: "Papankusha", krishna: "Rama" },
  { month: "Kartika", shukla: "Dev Uthani", krishna: "Utpanna" },
  { month: "Margashirsha", shukla: "Mokshada", krishna: "Saphala" },
  { month: "Pausha", shukla: "Pausha Putrada", krishna: "Shattila" },
  { month: "Magha", shukla: "Jaya", krishna: "Bhaimi" },
  { month: "Phalguna", shukla: "Amalaki", krishna: "Vijaya" }
];

ekadashiMonths.forEach(m => {
  const shuklaId = `${m.shukla.toLowerCase().replace(" ", "_")}_ekadashi`;
  if (!ALL_FESTIVALS.some(f => f.id === shuklaId)) {
    ALL_FESTIVALS.push({
      id: shuklaId,
      name: `${m.shukla} Ekadashi`,
      nameHi: `${m.shukla} एकादशी`,
      alternateNames: [`${m.shukla} Gyaras`],
      dateRule: { type: "tithi", month: m.month, paksha: "Shukla", tithi: 11 },
      duration: 1,
      category: "ekadashi",
      deity: ["Vishnu"],
      region: "all",
      significance: `Auspicious eleventh day of Shukla Paksha in the month of ${m.month}, dedicated to worshipping Lord Vishnu.`,
      rituals: ["Fasting without grains", "Reciting Vishnu Sahasranama", "Performing evening Vishnu aarti"],
      fastingRules: "Strict grain-less fast, avoiding rice, wheat, and pulses. Devotees take only water and fruits (phalahar).",
      pujaItems: ["Lord Vishnu idol / Shaligram", "Yellow flowers", "Tulsi leaves", "Panchamrit", "Ghee lamp"],
      color: "#2E7D32"
    });
  }

  const krishnaId = `${m.krishna.toLowerCase().replace(" ", "_")}_ekadashi`;
  if (!ALL_FESTIVALS.some(f => f.id === krishnaId)) {
    ALL_FESTIVALS.push({
      id: krishnaId,
      name: `${m.krishna} Ekadashi`,
      nameHi: `${m.krishna} एकादशी`,
      alternateNames: [`${m.krishna} Gyaras`],
      dateRule: { type: "tithi", month: m.month, paksha: "Krishna", tithi: 26 }, // Krishna Ekadashi is Tithi 26
      duration: 1,
      category: "ekadashi",
      deity: ["Vishnu"],
      region: "all",
      significance: `Auspicious eleventh day of Krishna Paksha in the month of ${m.month}, observed to seek absolute purification.`,
      rituals: ["Fasting without grains", "Chanting Lord Vishnu names", "Giving charity of water and food"],
      fastingRules: "Strict grain-less fast, avoiding rice, wheat, and pulses. Devotees take only water and fruits (phalahar).",
      pujaItems: ["Lord Vishnu idol / Shaligram", "Yellow flowers", "Tulsi leaves", "Panchamrit", "Ghee lamp"],
      color: "#2E7D32"
    });
  }
});

// Add monthly Vrats (Pradosh, Masik Shivratri, Sankashti) as base schema entries to search/find easily
const monthlyVratStubs = [
  {
    id: 'pradosh_vrat',
    name: 'Pradosh Vrat',
    nameHi: 'प्रदोष व्रत',
    dateRule: { type: 'tithi_recurring', tithi: [13, 28] }, // 13th and 28th tithis
    duration: 1,
    category: 'vrat',
    deity: ['Shiva', 'Parvati'],
    region: 'all',
    significance: 'Fasting day dedicated to Lord Shiva and Goddess Parvati, observed during twilight (Sandhyakaal).',
    rituals: ['Bathing before sunset', 'Performing Shiva puja during pradosh time', 'Offering Bilva leaves'],
    fastingRules: 'Fast from sunrise until twilight puja, followed by light fruits.',
    pujaItems: ['Shiva Lingam', 'Bilva leaves', 'Sandalwood', 'Milk', 'Earthen lamp'],
    color: '#1565C0'
  },
  {
    id: 'masik_shivratri',
    name: 'Masik Shivratri',
    nameHi: 'मासिक शिवरात्रि',
    dateRule: { type: 'tithi_recurring', tithi: [29] }, // 14th Krishna Tithi
    duration: 1,
    category: 'vrat',
    deity: ['Shiva'],
    region: 'all',
    significance: 'Monthly night of Shiva, celebrating the cosmic energy of Lord Shiva.',
    rituals: ['Night-long prayers', 'Shiva Lingam abhishek'],
    fastingRules: 'Fasting all day and night, broken next morning.',
    pujaItems: ['Shiva Lingam', 'Bhasma (sacred ash)', 'Raw milk', 'Bilva leaves'],
    color: '#1E88E5'
  },
  {
    id: 'sankashti_chaturthi',
    name: 'Sankashti Chaturthi',
    nameHi: 'संकष्टी चतुर्थी',
    dateRule: { type: 'tithi_recurring', tithi: [19] }, // 4th Krishna Tithi
    duration: 1,
    category: 'vrat',
    deity: ['Ganesha'],
    region: 'all',
    significance: 'Fasting day to remove all hurdles, dedicated to Lord Ganesha.',
    rituals: ['Ganesha prayers', 'Breaking fast after moonrise and offering Arghya to Moon'],
    fastingRules: 'Fasting until moonrise, avoiding salt and grains.',
    pujaItems: ['Ganesha idol', 'Durva grass', 'Modaks', 'Coconut', 'Water for Arghya'],
    color: '#0288D1'
  }
];

monthlyVratStubs.forEach(stub => {
  if (!ALL_FESTIVALS.some(f => f.id === stub.id)) {
    ALL_FESTIVALS.push(stub);
  }
});

// Dynamic Date Resolver
export function getFestivalsForDate(date, lat = 28.6139, lng = 77.2090, tzOffset = 5.5) {
  const panchang = getDailyPanchang(date, lat, lng, tzOffset);
  const activeFests = [];

  const jd = getJulianDate(date);
  const t = getCenturies(jd);
  const sunLon = getSunLongitude(t).lon;
  const ayanamsha = getAyanamsha(jd);
  const siderealSun = normalize360(sunLon - ayanamsha);
  const sunSignIdx = Math.floor(siderealSun / 30) % 12;

  const solarSignNames = ['Mesha', 'Vrishabha', 'Mithuna', 'Karka', 'Simha', 'Kanya', 'Tula', 'Vrischika', 'Dhanu', 'Makara', 'Kumbha', 'Meena'];

  ALL_FESTIVALS.forEach(fest => {
    if (fest.dateRule.type === 'solar') {
      const activeSign = solarSignNames[sunSignIdx];
      if (fest.dateRule.solarMonth === activeSign) {
        // Makar Sankranti (Capricorn), Puthandu/Vishu (Aries), etc.
        // Usually falls on a specific Gregorian date (14th/15th of month)
        const dStr = date.toISOString().split('T')[0];
        const targetDay = fest.dateRule.fixedDate.split('-')[1];
        const targetMonthIndex = parseInt(fest.dateRule.fixedDate.split('-')[0]) - 1;
        if (date.getDate() === parseInt(targetDay) && date.getMonth() === targetMonthIndex) {
          activeFests.push(fest);
        }
      }
    } else if (fest.dateRule.type === 'tithi') {
      const matchMonth = (panchang.month === fest.dateRule.month);
      const matchPaksha = (panchang.paksha === fest.dateRule.paksha);
      const matchTithi = (panchang.tithi.num === fest.dateRule.tithi);
      if (matchMonth && matchPaksha && matchTithi) {
        activeFests.push(fest);
      }
    } else if (fest.dateRule.type === 'tithi_recurring') {
      if (fest.dateRule.tithi.includes(panchang.tithi.num)) {
        activeFests.push(fest);
      }
    }
  });

  return activeFests;
}

export function getFestivalsForYear(year, lat = 28.6139, lng = 77.2090, tzOffset = 5.5) {
  const list = [];
  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);
  
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const fests = getFestivalsForDate(d, lat, lng, tzOffset);
    fests.forEach(f => {
      list.push({
        ...f,
        date: new Date(d)
      });
    });
  }
  return list;
}

export function getFestivalsForMonth(year, monthIndex, lat = 28.6139, lng = 77.2090, tzOffset = 5.5) {
  const list = [];
  const start = new Date(year, monthIndex, 1);
  const end = new Date(year, monthIndex + 1, 0); // last day of month

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const fests = getFestivalsForDate(d, lat, lng, tzOffset);
    fests.forEach(f => {
      list.push({
        ...f,
        date: new Date(d)
      });
    });
  }
  return list;
}

export function getUpcomingFestivals(fromDate, count = 10, lat = 28.6139, lng = 77.2090, tzOffset = 5.5) {
  const list = [];
  const start = new Date(fromDate);
  
  // Search up to 90 days ahead
  for (let i = 0; i < 90; i++) {
    const checkDate = new Date(start.getTime() + i * 24 * 60 * 60 * 1000);
    const fests = getFestivalsForDate(checkDate, lat, lng, tzOffset);
    fests.forEach(f => {
      if (list.length < count && !list.some(item => item.id === f.id)) {
        list.push({
          ...f,
          date: new Date(checkDate),
          daysRemaining: i
        });
      }
    });
    if (list.length >= count) break;
  }
  
  return list;
}

export function getFestivalBySlug(slug) {
  return ALL_FESTIVALS.find(f => f.id === slug);
}

export function searchFestivals(query) {
  if (!query) return ALL_FESTIVALS;
  const q = query.toLowerCase();
  return ALL_FESTIVALS.filter(f => 
    f.name.toLowerCase().includes(q) || 
    f.nameHi.includes(q) || 
    (f.alternateNames && f.alternateNames.some(alt => alt.toLowerCase().includes(q))) ||
    f.significance.toLowerCase().includes(q)
  );
}
