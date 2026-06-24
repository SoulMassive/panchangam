import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Music, ArrowRight } from 'lucide-react';

const LYRICS_CATALOG = [
  // Aartis
  { title: "Jai Ganesh Deva", titleHindi: "जय गणेश देवा", deity: "Ganesha", type: "aarti", slug: "jai-ganesh-deva" },
  { title: "Om Jai Shiv Omkara", titleHindi: "ॐ जय शिव ओंकारा", deity: "Shiva", type: "aarti", slug: "om-jai-shiv-omkara" },
  { title: "Om Jai Jagdish Hare", titleHindi: "ॐ जय जगदीश हरे", deity: "Vishnu", type: "aarti", slug: "om-jai-jagdish-hare" },
  { title: "Jai Ambe Gauri", titleHindi: "जय अम्बे गौरी", deity: "Durga", type: "aarti", slug: "jai-ambe-gauri" },
  { title: "Jai Hanuman", titleHindi: "जय हनुमान", deity: "Hanuman", type: "aarti", slug: "jai-hanuman" },
  { title: "Jai Laxmi Mata", titleHindi: "जय लक्ष्मी माता", deity: "Lakshmi", type: "aarti", slug: "jai-laxmi-mata" },
  { title: "Jai Saraswati Mata", titleHindi: "जय सरस्वती माता", deity: "Saraswati", type: "aarti", slug: "jai-saraswati-mata" },
  { title: "Jai Surya Devata", titleHindi: "जय सूर्य देवता", deity: "Surya", type: "aarti", slug: "jai-surya-devata" },
  { title: "Jai Sai Ram", titleHindi: "जय साईं राम", deity: "Sai Baba", type: "aarti", slug: "jai-sai-ram" },
  { title: "Aarti Kunj Bihari Ki", titleHindi: "आरती कुंज बिहारी की", deity: "Krishna", type: "aarti", slug: "aarti-kunj-bihari-ki" },

  // Chalisas
  { title: "Hanuman Chalisa", titleHindi: "हनुमान चालीसा", deity: "Hanuman", type: "chalisa", slug: "hanuman-chalisa" },
  { title: "Ganesh Chalisa", titleHindi: "गणेश चालीसा", deity: "Ganesha", type: "chalisa", slug: "ganesh-chalisa" },
  { title: "Shiv Chalisa", titleHindi: "शिव चालीसा", deity: "Shiva", type: "chalisa", slug: "shiv-chalisa" },
  { title: "Durga Chalisa", titleHindi: "दुर्गा चालीसा", deity: "Durga", type: "chalisa", slug: "durga-chalisa" },
  { title: "Lakshmi Chalisa", titleHindi: "लक्ष्मी चालीसा", deity: "Lakshmi", type: "chalisa", slug: "lakshmi-chalisa" },
  { title: "Saraswati Chalisa", titleHindi: "सरस्वती चालीसा", deity: "Saraswati", type: "chalisa", slug: "saraswati-chalisa" },
  { title: "Surya Chalisa", titleHindi: "सूर्य चालीसा", deity: "Surya", type: "chalisa", slug: "surya-chalisa" },
  { title: "Ram Chalisa", titleHindi: "राम चालीसा", deity: "Rama", type: "chalisa", slug: "ram-chalisa" },
  { title: "Krishna Chalisa", titleHindi: "कृष्ण चालीसा", deity: "Krishna", type: "chalisa", slug: "krishna-chalisa" },
  { title: "Santoshi Mata Chalisa", titleHindi: "संतोषी माता चालीसा", deity: "Santoshi Mata", type: "chalisa", slug: "santoshi-mata-chalisa" },

  // Stotrams
  { title: "Shri Suktam", titleHindi: "श्री सूक्तम", deity: "Lakshmi", type: "stotram", slug: "shri-suktam" },
  { title: "Purusha Suktam", titleHindi: "पुरुष सूक्तम", deity: "Vishnu", type: "stotram", slug: "purusha-suktam" },
  { title: "Mahishasura Mardini Stotram", titleHindi: "महिषासुर मर्दिनी स्तोत्रम्", deity: "Durga", type: "stotram", slug: "mahishasura-mardini-stotram" },
  { title: "Shiv Tandav Stotram", titleHindi: "शिव ताण्डव स्तोत्रम्", deity: "Shiva", type: "stotram", slug: "shiv-tandav-stotram" },
  { title: "Vishnu Sahasranama", titleHindi: "विष्णु सहस्रनाम", deity: "Vishnu", type: "stotram", slug: "vishnu-sahasranama" },
  { title: "Lalitha Sahasranama", titleHindi: "ललिता सहस्रनाम", deity: "Devi", type: "stotram", slug: "lalitha-sahasranama" },
  { title: "Kanakadhara Stotram", titleHindi: "कनकधारा स्तोत्रम्", deity: "Lakshmi", type: "stotram", slug: "kanakadhara-stotram" },
  { title: "Nirvana Shatakam", titleHindi: "निर्वाण षटकम्", deity: "Shiva", type: "stotram", slug: "nirvana-shatakam" },
  { title: "Guru Paduka Stotram", titleHindi: "गुरु पादुका स्तोत्रम्", deity: "Guru", type: "stotram", slug: "guru-paduka-stotram" },
  { title: "Aditya Hridayam", titleHindi: "आदित्य हृदयम्", deity: "Surya", type: "stotram", slug: "aditya-hridayam" },

  // Ashtakams
  { title: "Lingashtakam", titleHindi: "लिंगाष्टकम्", deity: "Shiva", type: "ashtakam", slug: "lingashtakam" },
  { title: "Karavalamba Ashtakam", titleHindi: "करावलम्ब अष्टकम्", deity: "Durga", type: "ashtakam", slug: "karavalamba-ashtakam" },
  { title: "Madhurashtakam", titleHindi: "मधुराष्टकम्", deity: "Krishna", type: "ashtakam", slug: "madhurashtakam" },
  { title: "Bhavani Ashtakam", titleHindi: "भवान्यष्टकम्", deity: "Parvati", type: "ashtakam", slug: "bhavani-ashtakam" },
  { title: "Govindashtakam", titleHindi: "गोविन्दाष्टकम्", deity: "Krishna", type: "ashtakam", slug: "govindashtakam" },
  { title: "Ramaashtakam", titleHindi: "रामाष्टकम्", deity: "Rama", type: "ashtakam", slug: "ramaashtakam" },
  { title: "Ganeshaashtakam", titleHindi: "गणेशाष्टकम्", deity: "Ganesha", type: "ashtakam", slug: "ganeshaashtakam" },
  { title: "Devi Ashtakam", titleHindi: "देवी अष्टकम्", deity: "Devi", type: "ashtakam", slug: "devi-ashtakam" },

  // Vedic Mantras
  { title: "Gayatri Mantra", titleHindi: "गायत्री मंत्र", deity: "Gayatri", type: "mantra", slug: "gayatri-mantra" },
  { title: "Mahamrityunjaya Mantra", titleHindi: "महामृत्युंजय मंत्र", deity: "Shiva", type: "mantra", slug: "mahamrityunjaya-mantra" },
  { title: "Shanti Path", titleHindi: "शान्ति पाठ", deity: "Peace", type: "mantra", slug: "shanti-path" },
  { title: "Pavamana Suktam", titleHindi: "पवमान सूक्तम", deity: "Peace", type: "mantra", slug: "pavamana-suktam" },
  { title: "Rudram", titleHindi: "रुद्रम्", deity: "Shiva", type: "mantra", slug: "rudram" },
  { title: "Purusha Suktam Mantra", titleHindi: "पुरुष सूक्तम मंत्र", deity: "Vishnu", type: "mantra", slug: "purusha-suktam" },
  { title: "Ganesha Mantra", titleHindi: "गणेश मंत्र", deity: "Ganesha", type: "mantra", slug: "ganesha-mantra" },
  { title: "Saraswati Mantra", titleHindi: "सरस्वती मंत्र", deity: "Saraswati", type: "mantra", slug: "saraswati-mantra" },
  { title: "Lakshmi Mantra", titleHindi: "लक्ष्मी मंत्र", deity: "Lakshmi", type: "mantra", slug: "lakshmi-mantra" },
  { title: "Nav Grah Mantra", titleHindi: "नवग्रह मंत्र", deity: "Planets", type: "mantra", slug: "nav-grah-mantra" },
  { title: "Navagraha Stotra", titleHindi: "नवग्रह स्तोत्र", deity: "Planets", type: "mantra", slug: "navagraha-stotra" },

  // Vedic Yantras
  { title: "Shri Yantra", titleHindi: "श्री यन्त्र", deity: "Lakshmi", type: "yantra", slug: "shri-yantra" },
  { title: "Ganesha Yantra", titleHindi: "गणेश यन्त्र", deity: "Ganesha", type: "yantra", slug: "ganesha-yantra" },
  { title: "Lakshmi Yantra", titleHindi: "लक्ष्मी यन्त्र", deity: "Lakshmi", type: "yantra", slug: "lakshmi-yantra" },
  { title: "Kubera Yantra", titleHindi: "कुबेर यन्त्र", deity: "Kubera", type: "yantra", slug: "kubera-yantra" },
  { title: "Surya Yantra", titleHindi: "सूर्य यन्त्र", deity: "Surya", type: "yantra", slug: "surya-yantra" },
  { title: "Nav Graha Yantra", titleHindi: "नवग्रह यन्त्र", deity: "Planets", type: "yantra", slug: "nav-graha-yantra" },
  { title: "Saraswati Yantra", titleHindi: "सरस्वती यन्त्र", deity: "Saraswati", type: "yantra", slug: "saraswati-yantra" },

  // Deities Namavali
  { title: "Ganesha Ashtottara", titleHindi: "गणेश अष्टोत्तर", deity: "Ganesha", type: "namavali", slug: "ganesha-ashtottara" },
  { title: "Shiva Ashtottara", titleHindi: "शिव अष्टोत्तर", deity: "Shiva", type: "namavali", slug: "shiva-ashtottara" },
  { title: "Vishnu Ashtottara", titleHindi: "विष्णु अष्टोत्तर", deity: "Vishnu", type: "namavali", slug: "vishnu-ashtottara" },
  { title: "Lakshmi Ashtottara", titleHindi: "लक्ष्मी अष्टोत्तर", deity: "Lakshmi", type: "namavali", slug: "lakshmi-ashtottara" },
  { title: "Durga Ashtottara", titleHindi: "दुर्गा अष्टोत्तर", deity: "Durga", type: "namavali", slug: "durga-ashtottara" },
  { title: "Saraswati Ashtottara", titleHindi: "सरस्वती अष्टोत्तर", deity: "Saraswati", type: "namavali", slug: "saraswati-ashtottara" },
  { title: "Hanuman Ashtottara", titleHindi: "हनुमान अष्टोत्तर", deity: "Hanuman", type: "namavali", slug: "hanuman-ashtottara" },
  { title: "Surya Ashtottara", titleHindi: "सूर्य अष्टोत्तर", deity: "Surya", type: "namavali", slug: "surya-ashtottara" },
  { title: "Rama Ashtottara", titleHindi: "राम अष्टोत्तर", deity: "Rama", type: "namavali", slug: "rama-ashtottara" },
  { title: "Krishna Ashtottara", titleHindi: "कृष्ण अष्टोत्तर", deity: "Krishna", type: "namavali", slug: "krishna-ashtottara" },

  // Classical Texts
  { title: "Durga Saptashati", titleHindi: "दुर्गा सप्तशती", deity: "Durga", type: "texts", slug: "durga-saptashati" },
  { title: "Sundarkand", titleHindi: "सुंदरकांड", deity: "Hanuman", type: "texts", slug: "sundarkand" },
  { title: "Nama Ramayanam", titleHindi: "नाम रामायणम्", deity: "Rama", type: "texts", slug: "nama-ramayanam" }
];

export default function LyricsSearch() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchChange = (e) => {
    setQuery(e.target.value);
  };

  // Filter based on input
  const filteredResults = query.trim().length >= 2 
    ? LYRICS_CATALOG.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.titleHindi.includes(query) ||
        item.deity.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  // Group by collection type
  const groupedResults = filteredResults.reduce((acc, item) => {
    if (!acc[item.type]) acc[item.type] = [];
    acc[item.type].push(item);
    return acc;
  }, {});

  const handleSelectResult = (type, slug) => {
    setQuery('');
    
    // Custom routing mapping
    if (slug === 'durga-saptashati') {
      navigate('/lyrics/durga-saptashati');
    } else if (slug === 'sundarkand') {
      navigate('/lyrics/sundarkand');
    } else if (slug === 'nama-ramayanam') {
      navigate('/lyrics/nama-ramayanam');
    } else if (type === 'yantra') {
      navigate(`/lyrics/vedic-yantra/${slug}`);
    } else if (type === 'mantra') {
      navigate(`/lyrics/vedic-mantra/${slug}`);
    } else if (type === 'namavali') {
      navigate(`/lyrics/deities-namavali/${slug}`);
    } else {
      navigate(`/lyrics/${type}/${slug}`);
    }
  };

  const getGroupTitle = (groupKey) => {
    switch (groupKey) {
      case 'aarti': return 'Aartis / आरती';
      case 'chalisa': return 'Chalisas / चालीसा';
      case 'stotram': return 'Stotrams / स्तोत्र';
      case 'ashtakam': return 'Ashtakams / अष्टक';
      case 'mantra': return 'Vedic Mantras / मंत्र';
      case 'yantra': return 'Vedic Yantras / यन्त्र';
      case 'namavali': return 'Namavali (108 Names) / नामावली';
      case 'texts': return 'Devotional Texts / ग्रन्थ';
      default: return groupKey;
    }
  };

  return (
    <div className="relative w-full max-w-xl mx-auto space-y-2 z-[70] print:hidden">
      
      {/* Search Bar */}
      <div className="relative flex items-center bg-card-bg border-2 border-[#F5A623] focus-within:border-[#8B1A00] rounded-2xl shadow-sm overflow-hidden transition-all duration-300">
        <Search className="absolute left-4 w-5 h-5 text-text-secondary/50" />
        <input
          type="text"
          placeholder="Search by hymn name, deity (e.g. Shiva, Durga) or हिन्दी..."
          value={query}
          onChange={handleSearchChange}
          className="w-full pl-12 pr-4 py-3 bg-transparent text-text-primary placeholder-text-secondary/40 text-sm focus:outline-none"
        />
      </div>

      {/* Results Dropdown panel */}
      {query.trim().length >= 2 && (
        <div className="absolute top-full left-0 right-0 mt-1 max-h-96 overflow-y-auto bg-card-bg border border-border-color rounded-2xl shadow-2xl z-[90] p-4 space-y-4 no-scrollbar">
          {Object.keys(groupedResults).length > 0 ? (
            Object.keys(groupedResults).map((groupKey) => (
              <div key={groupKey} className="space-y-1.5">
                <h4 className="text-[10px] font-black uppercase tracking-wider text-saffron-900 border-b border-border-color/60 pb-1">
                  {getGroupTitle(groupKey)}
                </h4>
                <div className="space-y-1">
                  {groupedResults[groupKey].map((item) => (
                    <button
                      key={item.slug}
                      onClick={() => handleSelectResult(item.type, item.slug)}
                      className="w-full text-left flex items-center justify-between px-3 py-2 rounded-xl hover:bg-saffron-900/5 transition-all text-xs group"
                    >
                      <div className="space-y-0.5">
                        <span className="font-bold text-text-primary group-hover:text-saffron-900 transition-colors">
                          {item.title}
                        </span>
                        <span className="font-devanagari text-text-secondary/60 ml-2">
                          ({item.titleHindi})
                        </span>
                      </div>
                      <div className="flex items-center space-x-1.5 text-text-secondary/40 group-hover:text-saffron-900 transition-colors">
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded border border-border-color bg-bg-secondary">
                          {item.deity}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-6 text-xs text-text-secondary/60 space-y-2">
              <Music className="w-8 h-8 text-text-secondary/30 mx-auto animate-bounce" />
              <p>No matching hymns found. Try searching for "Shiva", "Chalisa", or "आरती".</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
