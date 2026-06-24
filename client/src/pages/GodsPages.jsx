import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { usePanchang } from '../context/PanchangContext';
import { Sparkles, Calendar, Heart, Award } from 'lucide-react';

const deitiesData = {
  ganesha: {
    name: "Lord Ganesha",
    nameHi: "भगवान श्री गणेश",
    day: "Wednesday (बुधवार)",
    mantra: "Om Gam Ganapataye Namaha",
    mantraHi: "ॐ गं गणपतये नमः",
    festivals: "Ganesh Chaturthi, Sankashti Chaturthi",
    description: "Ganesha is the remover of obstacles, the patron of arts and sciences, and the deva of intellect and wisdom. He is traditionally worshipped at the beginning of any new venture or ritual.",
    color: "from-orange-500/10 to-red-500/10"
  },
  shiva: {
    name: "Lord Shiva",
    nameHi: "भगवान शिव",
    day: "Monday (सोमवार)",
    mantra: "Om Namah Shivaya",
    mantraHi: "ॐ नमः शिवाय",
    festivals: "Maha Shivratri, Shravan Somvar",
    description: "Shiva is the destroyer and transformer within the Trimurti, the Hindu trinity. He is the patron god of yoga, meditation, and arts, often depicted in a state of deep ascetic meditation on Mount Kailash.",
    color: "from-sky-500/10 to-indigo-500/10"
  },
  durga: {
    name: "Goddess Durga",
    nameHi: "मां दुर्गा",
    day: "Friday (शुक्रवार)",
    mantra: "Om Dum Durgayei Namaha",
    mantraHi: "ॐ दुं दुर्गायै नमः",
    festivals: "Navratri, Durga Puja, Dussehra",
    description: "Durga is the principal form of the Goddess Devi, associated with protection, strength, and motherhood. She represents the unified divine feminine energy defeating demonic forces to restore cosmic order.",
    color: "from-rose-500/10 to-red-600/10"
  },
  vishnu: {
    name: "Lord Vishnu",
    nameHi: "भगवान विष्णु",
    day: "Thursday (गुरुवार)",
    mantra: "Om Namo Bhagavate Vasudevaya",
    mantraHi: "ॐ नमो भगवते वासुदेवाय",
    festivals: "Anant Chaturdashi, Dev Shayani, Dev Uthani",
    description: "Vishnu is the preserver and protector of the universe. Whenever cosmic order is threatened by evil, Vishnu descends in the form of an avatar (such as Rama or Krishna) to restore righteousness.",
    color: "from-yellow-500/10 to-amber-500/10"
  },
  lakshmi: {
    name: "Goddess Lakshmi",
    nameHi: "मां लक्ष्मी",
    day: "Friday (शुक्रवार)",
    mantra: "Om Shreem Mahalakshmaye Namaha",
    mantraHi: "ॐ श्रीं महालक्ष्म्यै नमः",
    festivals: "Diwali, Varalakshmi Vratam",
    description: "Lakshmi is the goddess of wealth, fortune, power, luxury, beauty, fertility, and auspiciousness. She is the consort of Vishnu and is worshipped widely, especially during the festival of Diwali.",
    color: "from-pink-500/10 to-rose-500/10"
  },
  hanuman: {
    name: "Lord Hanuman",
    nameHi: "श्री हनुमान जी",
    day: "Tuesday & Saturday (मंगलवार और शनिवार)",
    mantra: "Om Ham Hanumate Namaha",
    mantraHi: "ॐ हं हनुमते नमः",
    festivals: "Hanuman Jayanti",
    description: "Hanuman is a legendary vanara devotee of Lord Rama. He is the symbol of selfless service, extreme strength, courage, and complete surrender to the divine.",
    color: "from-orange-600/10 to-amber-600/10"
  }
};

export default function GodsPages() {
  const { deityName } = useParams();
  const { language } = usePanchang();
  
  const deity = deitiesData[deityName?.toLowerCase()] || deitiesData.ganesha;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6 font-sans">
      
      {/* Back button */}
      <Link to="/" className="text-xs font-bold text-saffron-900 hover:underline">
        ← Back to Almanac
      </Link>

      {/* Deity card */}
      <div className={`rounded-3xl border border-border-color/50 bg-gradient-to-br ${deity.color} p-6 sm:p-8 space-y-6 shadow-sm`}>
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-saffron-900">
            {language === 'hi' ? deity.nameHi : deity.name}
          </h2>
          <span className="text-xs uppercase font-bold text-text-secondary/70 block">
            Associated day: {deity.day}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-text-primary">
          {deity.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-black/5">
          <div className="p-4 rounded-2xl bg-card-bg/60 border border-border-color/40 space-y-2">
            <span className="text-[10px] uppercase font-bold text-text-secondary/70 flex items-center">
              <Sparkles className="w-3.5 h-3.5 mr-1 text-saffron-900" />
              Mantra for chanting
            </span>
            <p className="text-sm font-bold text-saffron-900 font-serif leading-normal select-all">
              {language === 'hi' ? deity.mantraHi : deity.mantra}
            </p>
            <p className="text-[10px] text-text-secondary/60">
              {language === 'hi' ? deity.mantra : deity.mantraHi}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-card-bg/60 border border-border-color/40 space-y-2">
            <span className="text-[10px] uppercase font-bold text-text-secondary/70 flex items-center">
              <Calendar className="w-3.5 h-3.5 mr-1 text-saffron-900" />
              Major celebrations
            </span>
            <p className="text-xs font-bold text-text-primary">
              {deity.festivals}
            </p>
          </div>
        </div>
      </div>

      {/* Grid footer listing other deities */}
      <div className="space-y-3 pt-6 border-t border-border-color/30">
        <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider">Explore deities</h4>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {Object.keys(deitiesData).map(key => (
            <Link
              key={key}
              to={`/gods/${key}`}
              className={`p-2.5 rounded-xl border text-center text-xs font-bold hover:bg-saffron-900/10 transition-colors capitalize ${deityName?.toLowerCase() === key ? 'bg-saffron-900/10 border-saffron-900 text-saffron-900' : 'bg-card-bg border-border-color text-text-primary'}`}
            >
              {key}
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}
