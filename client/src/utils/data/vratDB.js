// Vrats and Upavas Database
// Contains rules, samagri lists, mantras, and significance details for 19 fasting pages.

export const ALL_VRATS = [
  {
    id: 'sankashti-chaturthi',
    name: 'Sankashti Chaturthi',
    sanskritName: 'संकष्टी चतुर्थी',
    deity: 'Lord Ganesha',
    frequency: 'monthly-once',
    significance: 'Sankashti literally means deliverance from troubles and hurdles. Observed on the 4th tithi of Krishna Paksha (waning moon phase) each month, devotees fast to seek Ganesha\'s blessings for removing obstacles. When it falls on a Tuesday, it is called Angarki Chaturthi and is considered the most powerful and auspicious of the year.',
    fastingRules: {
      start: 'Sunrise',
      end: 'After Moonrise',
      strict: ['Dry fast (no water, no food) until moonrise'],
      lenient: ['Milk, fruits, sabudana khichdi and water allowed during day'],
      allowed: ['Fruits', 'Milk', 'Sabudana (tapioca)', 'Singhara (water chestnut) flour', 'Potatoes', 'Sendha Namak (rock salt)'],
      avoid: ['Grains (wheat, rice, barley)', 'Pulses', 'Onion', 'Garlic', 'Non-veg', 'Alcohol'],
      breakFastRule: 'Break fast after sighting the crescent moon, offering Arghya (water) to the moon and performing Ganesha Puja.'
    },
    pujaItems: ['Ganesha idol/photo', 'Blades of Durva grass (21)', 'Modaks or Laddoos (21)', 'Red Hibiscus flowers', 'Red Sandalwood paste', 'Incense sticks & camphor', 'Coconut', 'Betel leaves & nuts'],
    mainMantra: 'Om Gam Ganapataye Namah',
    duration: 'Sunrise to Moonrise (approx 15 hours)'
  },
  {
    id: 'ekadashi',
    name: 'Ekadashi Dates',
    sanskritName: 'एकादशी',
    deity: 'Lord Vishnu',
    frequency: 'monthly-twice',
    significance: 'Ekadashi falls on the 11th day of both lunar fortnights (Shukla and Krishna Paksha), resulting in 24 dates per year. Dedicated to Lord Vishnu, it is hailed as the supreme fast for purifying the mind and body and achieving liberation (Moksha). Nirjala Ekadashi in June is the toughest, observed completely waterless.',
    fastingRules: {
      start: 'Dashami Sunset (day before)',
      end: 'Dwadashi Sunrise (day after)',
      strict: ['Nirjala (complete waterless and foodless fast)'],
      lenient: ['Fruits, milk, nuts, and root vegetables allowed'],
      allowed: ['Fresh fruits', 'Milk & yogurt', 'Almonds & cashews', 'Potato & sweet potato', 'Buckwheat (kuttu) flour', 'Sendha Namak'],
      avoid: ['Rice', 'Wheat', 'Barley', 'Sesame seeds', 'Mustard seeds', 'Beans & lentils', 'Onion', 'Garlic', 'Non-veg'],
      breakFastRule: 'Break the fast on Dwadashi tithi within the designated Parana window calculated for your city.'
    },
    pujaItems: ['Vishnu idol / Shaligram', 'Tulsi leaves (DO NOT pluck on Ekadashi day)', 'Yellow flowers & garlands', 'Panchamrit (milk, honey, ghee, sugar, curd)', 'Ghee lamp', 'Saffron paste', 'Yellow cloth'],
    mainMantra: 'Om Namo Bhagavate Vasudevaya',
    duration: '24-36 Hours (Sunrise on Ekadashi to Sunrise on Dwadashi)'
  },
  {
    id: 'dwadashi',
    name: 'Dwadashi Dates',
    sanskritName: 'द्वादशी',
    deity: 'Lord Vishnu',
    frequency: 'monthly-twice',
    significance: 'Dwadashi is the 12th day of the lunar cycle, occurring immediately after Ekadashi. It is primary for performing Ekadashi Parana (breaking the fast). Certain Dwadashis, like Govatsa Dwadashi (worshipping cows) and Tulsi Dwadashi, carry independent vows.',
    fastingRules: {
      start: 'Sunrise',
      end: 'Tithi End',
      strict: ['Breaking Ekadashi fast within precise parana timing'],
      lenient: ['Normal vegetarian food after Parana'],
      allowed: ['Grains (after breaking fast)', 'Standard vegetarian foods', 'Milk & ghee'],
      avoid: ['Heavy oily food immediately upon breaking fast', 'Non-veg', 'Onion & garlic'],
      breakFastRule: 'Break the fast after sunrise on Dwadashi, ensuring it is completed within 1/5th of the day length or before Dwadashi tithi ends.'
    },
    pujaItems: ['Vishnu idol', 'Tulsi leaves', 'Gangajal', 'Fruits', 'Sweets for offering'],
    mainMantra: 'Om Namo Narayanaya',
    duration: 'Variable (Parana window is usually 2-3 hours)'
  },
  {
    id: 'purnima',
    name: 'Purnima Dates',
    sanskritName: 'पूर्णिमा',
    deity: 'Lord Satyanarayan / Chandra',
    frequency: 'monthly-once',
    significance: 'Purnima represents the full moon day, highly auspicious across Hindu traditions. Devotees perform Satyanarayan Puja at home, take holy dips in sacred rivers, and observe fasts. Sharad Purnima in autumn is believed to shower divine nectar (Amrit) through moonlight.',
    fastingRules: {
      start: 'Sunrise',
      end: 'Moon Sighting / Sunset',
      strict: ['Fasting without water until evening moonrise'],
      lenient: ['One meal allowed in afternoon or evening after puja'],
      allowed: ['Kheer (sweet rice pudding)', 'Fruits', 'Sweets', 'Milk', 'Panchamrit'],
      avoid: ['Sour foods', 'Salt (especially table salt)', 'Grains (if keeping strict fast)', 'Non-veg'],
      breakFastRule: 'Break the fast after sunset/moonrise, performing Satyanarayan Katha and offering sweets to Lord Vishnu.'
    },
    pujaItems: ['Satyanarayan photo / Shaligram', 'Chowki (wooden platform)', 'Yellow cloth', 'Mango leaves', 'Panchamrit', 'Banana tree leaves/stems', 'Sheera (wheat halwa) prasad'],
    mainMantra: 'Om Namo Bhagavate Vasudevaya / Om Som Somaya Namah',
    duration: 'Sunrise to Moonrise (approx 12-14 hours)'
  },
  {
    id: 'amavasya',
    name: 'Amavasya Dates',
    sanskritName: 'अमावस्या',
    deity: 'Pitrus (Ancestors)',
    frequency: 'monthly-once',
    significance: 'Amavasya is the new moon night, dedicated to remembering and offering respect to departed ancestors. Performing Tarpan, Pind Dan, and charity on this day is believed to appease ancestors, clearing Pitru Dosh. Somvati Amavasya (Monday new moon) is highly auspicious for married women.',
    fastingRules: {
      start: 'Sunrise',
      end: 'Afternoon / Sunset',
      strict: ['Fasting until ancestor rites (Tarpan) are complete at noon'],
      lenient: ['Vegetarian meals allowed after performing rites and donations'],
      allowed: ['Barley grains', 'Black sesame seeds', 'Rice balls (Pinda)', 'Milk', 'Water'],
      avoid: ['Buying new clothes/house', 'Auspicious events (marriage, griha pravesh)', 'Eating non-veg, onion, garlic', 'Alcohol'],
      breakFastRule: 'Offer food to ancestors (feed crows, cows, and dogs first), feed Brahmins, and then take a silent vegetarian meal.'
    },
    pujaItems: ['Kusha grass', 'Black sesame seeds (Kaale Til)', 'Copper vessel for water', 'Rice flour & honey for Pinda', 'Camphor & white flowers'],
    mainMantra: 'Om Pitru Devatabhyo Namah',
    duration: 'Sunrise to Midday/Noon'
  },
  {
    id: 'ganesha-chaturthi',
    name: 'Ganesha Chaturthi',
    sanskritName: 'विनायक चतुर्थी',
    deity: 'Lord Ganesha',
    frequency: 'monthly-once',
    significance: 'Vinayaka Chaturthi occurs during the Shukla Paksha (waxing moon) phase. Devotees fast from sunrise to moonrise to achieve wisdom and remove hurdles. On the main annual Ganesh Chaturthi in Bhadrapada month, viewing the moon is strictly forbidden as it is believed to cause false accusations (Mithya Kalank).',
    fastingRules: {
      start: 'Sunrise',
      end: 'Moon Sighting (or sunset if annual)',
      strict: ['Strict fasting, avoiding looking at the moon under any condition'],
      lenient: ['Fruits, milk, and single water chestnut flour meal allowed'],
      allowed: ['Modak', 'Fruits', 'Milk', 'Sabudana', 'Sendha Namak'],
      avoid: ['Viewing the moon', 'Using Tulsi leaves in puja', 'Grains', 'Non-veg'],
      breakFastRule: 'Break fast in the evening after performing Ganesha Aarti and offering 21 modaks.'
    },
    pujaItems: ['Clay Ganesha idol', 'Red Hibiscus flowers', '21 blades of Durva grass', 'Laddoos & Modaks', 'Sindoor (red vermilion)', 'Chowki with red cloth'],
    mainMantra: 'Vakratunda Mahakaya Suryakoti Samaprabha',
    duration: 'Sunrise to Sunset/Moonrise'
  },
  {
    id: 'chandra-darshan',
    name: 'Chandra Darshan',
    sanskritName: 'चन्द्र दर्शन',
    deity: 'Chandra Dev (Moon God)',
    frequency: 'monthly-once',
    significance: 'Chandra Darshan is the first sighting of the crescent moon immediately following Amavasya. Sighting the moon at this twilight window is considered highly auspicious, bringing good fortune, mental peace, and emotional stability.',
    fastingRules: {
      start: 'Sunrise',
      end: 'Moon Sighting',
      strict: ['Fasting until the crescent moon is visible in the western sky'],
      lenient: ['General vegetarian diet, offering prayers at sunset'],
      allowed: ['Milk', 'Water', 'Fruits', 'Vegetarian sweets'],
      avoid: ['Grains (if keeping strict fast)', 'Non-veg', 'Alcohol'],
      breakFastRule: 'Offer Arghya (water mixed with milk and rice) to the moon and break fast after viewing.'
    },
    pujaItems: ['Copper kalash filled with milk-water', 'Unbroken rice (Akshat)', 'Sandalwood paste', 'Flowers & incense'],
    mainMantra: 'Om Som Somaya Namah',
    duration: 'Sunrise to Sunset (approx 12 hours)'
  },
  {
    id: 'pradosham',
    name: 'Pradosham Dates',
    sanskritName: 'प्रदोष व्रत',
    deity: 'Lord Shiva & Goddess Parvati',
    frequency: 'monthly-twice',
    significance: 'Pradosh means dusk and represents the highly sacred 3-hour twilight period (1.5 hours before and after sunset) on Trayodashi (13th tithi). Shiva and Parvati are believed to be in their most blissful state. Soma Pradosh (Monday) and Shani Pradosh (Saturday) are highly auspicious.',
    fastingRules: {
      start: 'Sunrise',
      end: 'Pradosh Kaal End',
      strict: ['Complete waterless fast until Shiva abhishek is complete at dusk'],
      lenient: ['Fruits, milk, and tea allowed during the day'],
      allowed: ['Raw milk & honey for abhishek', 'Bilva leaves', 'Dhatura fruit', 'Fruits', 'Sweets'],
      avoid: ['Grains', 'Pulses', 'Onions', 'Garlic', 'Non-veg', 'Salt (except Sendha)'],
      breakFastRule: 'Perform Shiva abhishek during Pradosh Kaal, offer Bilva leaves, and break fast with prasad in the evening.'
    },
    pujaItems: ['Shiva Lingam or photo', 'Bilva leaves (three-leafed)', 'Dhatura fruit & white flowers', 'Milk, honey, curd, ghee for abhishek', 'Vibhuti (sacred ash)', 'Camphor'],
    mainMantra: 'Om Namah Shivaya',
    duration: 'Sunrise to Sunset/Dusk (approx 13 hours)'
  },
  {
    id: 'sankranti-dates',
    name: 'Sankranti Dates',
    sanskritName: 'संक्रांति',
    deity: 'Surya Dev (Sun God)',
    frequency: 'monthly-once',
    significance: 'Sankranti marks the monthly transit of the Sun into a new zodiac sign. Devotees take holy baths in rivers, perform ancestor tarpan, and donate items (sesame, blankets, grains) during the Punya Kaal. Makar Sankranti (Capricorn) is the most celebrated.',
    fastingRules: {
      start: 'Sunrise',
      end: 'Punya Kaal End',
      strict: ['Fasting until holy dip and donation are completed at sunrise'],
      lenient: ['Taking a single satvik meal (Ekbhukta) during the day'],
      allowed: ['Til-Gur (sesame & jaggery) sweets', 'Khichdi', 'Milk', 'Fruits'],
      avoid: ['Non-vegetarian food', 'Onion', 'Garlic', 'Inauspicious activities'],
      breakFastRule: 'Offer Arghya (water) to the Sun god, perform charity, and eat a meal of rice and lentils (Khichdi).'
    },
    pujaItems: ['Copper vessel for water', 'Kumkum & red flowers', 'Sesame seeds (Til)', 'Jaggery (Gur)', 'Donation clothes/blankets'],
    mainMantra: 'Om Hraam Hreem Hroum Sah Suryaya Namah',
    duration: 'Sunrise to Midday'
  },
  {
    id: 'satyanarayana-puja',
    name: 'Satyanarayana Puja',
    sanskritName: 'सत्यनारायण पूजा',
    deity: 'Lord Vishnu (Satyanarayan)',
    frequency: 'on-demand / monthly-purnima',
    significance: 'Satyanarayana Puja is a ritual dedicated to Lord Vishnu in his truthful manifestation. It is performed on Purnima, Ekadashi, Sankranti, or during happy family events (weddings, housewarmings) to bring peace, prosperity, and remove obstacles.',
    fastingRules: {
      start: 'Sunrise',
      end: 'After Puja and Katha',
      strict: ['Fasting without food/water until the 5 chapters of Katha are read'],
      lenient: ['Taking satvik sweets and fruits after the morning/evening puja'],
      allowed: ['Sheera/Prasad made of wheat flour, ghee, sugar, milk, and banana', 'Fruits', 'Panchamrit'],
      avoid: ['Sour food items', 'Heavy meals before the puja', 'Non-veg, onion, garlic'],
      breakFastRule: 'Recite all 5 chapters of Satyanarayan Katha, perform Aarti, distribute Prasad, and consume a pure vegetarian meal.'
    },
    pujaItems: ['Lord Satyanarayan idol/photo', 'Chowki with yellow cloth', 'Kalash & coconut', 'Mango leaves (5)', 'Panchamrit', 'Wheat grains for base', 'Aarti lamp & camphor'],
    mainMantra: 'Om Namo Bhagavate Vasudevaya',
    duration: 'Duration of Puja (usually 2-3 hours)'
  },
  {
    id: 'masik-shivaratri',
    name: 'Masik Shivaratri',
    sanskritName: 'मासिक शिवरात्रि',
    deity: 'Lord Shiva',
    frequency: 'monthly-once',
    significance: 'Masik Shivaratri occurs on the 14th day of Krishna Paksha (waning phase) each month. Commemorating the union of Shiva and Parvati, devotees observe strict fasting and perform night-long jagarans and 4 Prahar pujas.',
    fastingRules: {
      start: 'Sunrise',
      end: 'Next Day Sunrise',
      strict: ['Complete Nirjala (waterless) fast for 24 hours'],
      lenient: ['Fruits, milk, and tea allowed; single meal of root vegetables'],
      allowed: ['Milk', 'Fruits', 'Dhatura & Bilva leaves (for puja only)', 'Water'],
      avoid: ['Grains', 'Pulses', 'Spices', 'Salt (except rock salt)', 'Sleep during the night'],
      breakFastRule: 'Break fast next morning after sunrise, performing final morning prayers to Shiva.'
    },
    pujaItems: ['Shiva Lingam', 'Bilva leaves', 'Dhatura fruit', 'Raw milk, curd, honey, ghee for abhishek', 'Camphor & incense', 'White sweets'],
    mainMantra: 'Om Namah Shivaya',
    duration: '24 Hours (Sunrise to next day Sunrise)'
  },
  {
    id: 'masik-durgashtami',
    name: 'Masik Durgashtami',
    sanskritName: 'दुर्गाष्टमी',
    deity: 'Goddess Durga',
    frequency: 'monthly-once',
    significance: 'Observed on the Shukla Paksha Ashtami (8th day of waxing phase) of each month. Devotees fast and recite Devi Mahatmya / Durga Saptashati to obtain strength and protection. Maha Ashtami during Shardiya Navratri is the most important.',
    fastingRules: {
      start: 'Sunrise',
      end: 'Sunset',
      strict: ['Fasting without food or water until evening Devi Puja'],
      lenient: ['One meal allowed in evening; fruits and milk during day'],
      allowed: ['Red flowers & fruits', 'Coconut', 'Saffron sweets', 'Sabudana'],
      avoid: ['Grains (wheat, rice)', 'Table salt', 'Onion, garlic', 'Non-veg'],
      breakFastRule: 'Offer prayers to Durga, light a ghee lamp, perform Kanya Puja (worshipping young girls), and consume a satvik meal.'
    },
    pujaItems: ['Durga photo/idol', 'Red chunri & red flowers', 'Vermilion (Sindoor)', 'Coconut', 'Durga Saptashati book', 'Kumkum & rice'],
    mainMantra: 'Om Dum Durgayei Namah',
    duration: 'Sunrise to Sunset (approx 12 hours)'
  },
  {
    id: 'masik-kalashtami',
    name: 'Masik Kalashtami',
    sanskritName: 'कालाष्टमी',
    deity: 'Lord Kaal Bhairava (Shiva)',
    frequency: 'monthly-once',
    significance: 'Kalashtami falls on the Krishna Paksha Ashtami (8th day of waning phase) monthly. Dedicated to Kaal Bhairava, Shiva\'s fierce manifestation of time, the fast is observed for protection and overcoming fears. Feeding dogs (Bhairava\'s vehicle) is a key ritual.',
    fastingRules: {
      start: 'Sunrise',
      end: 'Midnight',
      strict: ['Fasting without food/water until Bhairava Puja at midnight'],
      lenient: ['Fruits and water allowed during day'],
      allowed: ['Black sesame seeds', 'Black flowers', 'Urad dal items', 'Milk'],
      avoid: ['Grains (if keeping strict fast)', 'Lying or deceit', 'Non-veg', 'Alcohol'],
      breakFastRule: 'Perform Kaal Bhairava Puja at midnight (Nishita Kaal), feed a black dog with milk/oil roti, and break fast.'
    },
    pujaItems: ['Bhairava photo / Shiva Lingam', 'Black sesame seeds', 'Mustard oil lamp', 'Unbroken rice', 'Lemon garland'],
    mainMantra: 'Om Bhairavaya Namah',
    duration: 'Sunrise to Midnight (approx 18 hours)'
  },
  {
    id: 'skanda-sashti',
    name: 'Skanda Sashti',
    sanskritName: 'स्कन्द षष्ठी',
    deity: 'Lord Murugan (Kartikeya)',
    frequency: 'monthly-once',
    significance: 'Skanda Sashti is observed on Shukla Paksha Shashti (6th tithi) each month. Highly popular in Tamil Nadu, it commemorates Murugan\'s victory over Surapadman. The main Kanda Sashti in autumn involves a rigorous 6-day fast ending with Soora Samharam.',
    fastingRules: {
      start: 'Sunrise',
      end: 'Sunset / Evening',
      strict: ['6-day fast drinking only water or milk'],
      lenient: ['One vegetarian meal in afternoon; fruits during day'],
      allowed: ['Milk', 'Fruits', 'Water', 'Betel leaves'],
      avoid: ['Non-vegetarian food', 'Onion', 'Garlic', 'Grains (for strict fast)'],
      breakFastRule: 'Perform puja to Murugan\'s Vel (spear), chant Kanda Sashti Kavacham, and break fast in the evening.'
    },
    pujaItems: ['Murugan idol / Vel (spear)', 'Vibhuti (sacred ash)', 'Red flowers', 'Ghee lamp', 'Lemon & sandalwood'],
    mainMantra: 'Om Saravana Bhava',
    duration: 'Sunrise to Evening (6 days for Kanda Sashti)'
  },
  {
    id: 'karthigai',
    name: 'Karthigai Dates',
    sanskritName: 'कार्तिकेय नक्षत्र व्रत',
    deity: 'Lord Shiva & Lord Murugan',
    frequency: 'monthly-once',
    significance: 'Karthigai occurs monthly when the Moon transits through Krittika nakshatra. Highly sacred in South India, devotees light rows of clay lamps at home. Karthigai Deepam in Thiruvannamalai is the major annual celebration where a giant beacon fire is lit on the mountain.',
    fastingRules: {
      start: 'Sunrise',
      end: 'Sunset (Lamp lighting)',
      strict: ['Fasting without grains until lamps are lit at sunset'],
      lenient: ['Normal vegetarian diet after evening prayers'],
      allowed: ['Puffed rice (Pori) mixed with jaggery', 'Milk', 'Fruits', 'Sweet appam'],
      avoid: ['Grains (during day)', 'Non-veg', 'Onion', 'Garlic'],
      breakFastRule: 'Light oil/ghee lamps at the home entrance at dusk, perform Shiva/Murugan puja, and eat puffed rice prasad.'
    },
    pujaItems: ['Agal Vilakku clay lamps', 'Oil & cotton wicks', 'Puffed rice (Pori)', 'Jaggery', 'Sandalwood & kumkum'],
    mainMantra: 'Om Namah Shivaya / Om Saravana Bhava',
    duration: 'Sunrise to Sunset (approx 12-13 hours)'
  },
  {
    id: 'shraddha',
    name: 'Shraddha Dates',
    sanskritName: 'श्राद्ध तिथि',
    deity: 'Pitrus (Ancestors)',
    frequency: 'annual-15-days',
    significance: 'Pitru Paksha is a 15-day period in Bhadrapada month dedicated to ancestor worship. Devotees perform Shraddha, Tarpan (water offerings), and Pind Dan. Performing these rites on the exact death tithi of ancestors ensures their peaceful journey and blesses the family.',
    fastingRules: {
      start: 'Sunrise',
      end: 'Afternoon (after Brahmin Bhoj)',
      strict: ['Fasting (no food/water) during performance of rites'],
      lenient: ['Eating only satvik food cooked without spices'],
      allowed: ['Black sesame seeds', 'Kusha grass', 'Barley', 'Gangajal', 'Satvik food (rice, kheer)'],
      avoid: ['Cutting hair/nails', 'Buying new items', 'Eating non-veg, onion, garlic', 'Salt and spices in offerings'],
      breakFastRule: 'Complete the tarpan/shraddha during Kutup Muhurta (midday), feed crows, cows, and dogs, offer food to a Brahmin, and then consume the leftover meal.'
    },
    pujaItems: ['Kusha grass ring', 'Black sesame seeds', 'Copper tarpan plate', 'Rice flour balls (Pind)', 'White flowers & milk'],
    mainMantra: 'Om Pitru Devatabhyo Tarpayami Namah',
    duration: 'Sunrise to Noon'
  },
  {
    id: 'janmashtami-dates',
    name: 'Janmashtami Dates',
    sanskritName: 'कृष्ण जन्माष्टमी',
    deity: 'Lord Krishna',
    frequency: 'annual-once',
    significance: 'Janmashtami celebrates the birth anniversary of Lord Krishna, born at midnight in Rohini Nakshatra of Bhadrapada Krishna Ashtami. Devotees decorate cradles, keep fasts until midnight birth time, and celebrate Nandotsav/Dahi Handi the next day.',
    fastingRules: {
      start: 'Sunrise',
      end: 'Midnight (Birth Time)',
      strict: ['Strict Nirjala fast until midnight birth puja'],
      lenient: ['Fruits, milk, and sabudana allowed during day'],
      allowed: ['Makhan (butter) & Mishri', 'Panjiri (coriander powder sweets)', 'Panchamrit', 'Fruits', 'Milk'],
      avoid: ['Grains (wheat, rice, pulses)', 'Non-veg', 'Onion', 'Garlic', 'Salt (except Sendha)'],
      breakFastRule: 'Break fast at midnight after performing Abhishek of Baby Krishna (Ladoo Gopal) in a cradle and offering butter.'
    },
    pujaItems: ['Ladoo Gopal idol', 'Baby swing / cradle', 'Panchamrit', 'Yellow silk dress & crown', 'Peacock feather & flute', 'Butter & mishri', 'Coriander Panjiri'],
    mainMantra: 'Hare Krishna Hare Krishna Krishna Krishna Hare Hare, Hare Rama Hare Rama Rama Rama Hare Hare',
    duration: 'Sunrise to Midnight (approx 18 hours)'
  },
  {
    id: 'iskcon-ekadashi',
    name: 'ISKCON Ekadashi',
    sanskritName: 'इस्कॉन एकादशी',
    deity: 'Lord Krishna / Vishnu',
    frequency: 'monthly-twice',
    significance: 'Gaudiya Vaishnavas (ISKCON) follow a strict lunar calculation for Ekadashi. If a tithi is mixed with Dashami at sunrise (Viddha), the fast is observed on Dwadashi (Suddha Ekadashi). ISKCON fasts strictly avoid all grains and legumes, emphasizing chanting and reading scriptures.',
    fastingRules: {
      start: 'Sunrise',
      end: 'Next Day Sunrise (Parana)',
      strict: ['Nirjala or only water/juice fast'],
      lenient: ['Anukalpa prasadam (non-grain foods: potato, tapioca, fruit) allowed'],
      allowed: ['Potatoes', 'Sweet potatoes', 'Buckwheat (kuttu)', 'Sabudana', 'Fruits', 'Milk', 'Nuts', 'Sendha Namak'],
      avoid: ['Wheat', 'Rice', 'Barley', 'Maize/Corn', 'Mustard', 'Sesame', 'Beans', 'Lentils', 'Soy', 'Onion & garlic'],
      breakFastRule: 'Break the fast next morning after sunrise within the precise Parana window, by taking grains.'
    },
    pujaItems: ['Ladoo Gopal / Radha-Krishna deity', 'Tulsi leaves', 'Ghee lamp', 'Incense', 'Yellow flowers', 'Fruit offerings'],
    mainMantra: 'Hare Krishna Hare Krishna Krishna Krishna Hare Hare, Hare Rama Hare Rama Rama Rama Hare Hare',
    duration: '24 Hours (Sunrise to next day Sunrise)'
  },
  {
    id: 'vrat-katha',
    name: 'Vrat Katha',
    sanskritName: 'व्रत कथा',
    deity: 'Various Deities',
    frequency: 'on-demand',
    significance: 'Reciting and listening to the sacred scriptural stories (Vrat Katha) associated with each fast is considered essential for completing the vow. Kathas describe the origins, correct methods, and miracles of the fasts, reminding devotees of faith, righteousness, and humility.',
    fastingRules: {
      start: 'Sunrise',
      end: 'After Katha recitation',
      strict: ['Fasting without eating anything until the story concludes'],
      lenient: ['Satvik foods allowed'],
      allowed: ['Betel leaves & nuts', 'Gangajal', 'Fruits', 'Prasad sweets'],
      avoid: ['Interrupting the story midway', 'Sleeping during the recitation', 'Non-veg, onion, garlic'],
      breakFastRule: 'Listen to the entire katha, offer Arghya to deity, perform Aarti, distribute prasad, and take a satvik meal.'
    },
    pujaItems: ['Puja book containing Kathas', 'Ghee lamp', 'Flowers', 'Fruits', 'Prasad sweets', 'Chowki with clean cloth'],
    mainMantra: 'Om Namo Bhagavate Vasudevaya',
    duration: '1-2 Hours (Recitation duration)'
  }
];

export function getVratMetadata(id) {
  return ALL_VRATS.find(v => v.id === id);
}
