import React, { useState } from 'react';
import { MapPin, Info, ArrowRight, Compass } from 'lucide-react';

export default function PilgrimMap() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedSite, setSelectedSite] = useState(null);

  const sites = [
    { id: 'badrinath', name: 'Badrinath', state: 'Uttarakhand', type: 'vishnu', x: 46, y: 23, desc: 'Presiding shrine of Lord Vishnu, open from May to November in Garhwal Himalayas. The northernmost of the Char Dhams.', festival: 'Badri-Kedar Festival', access: 'By road from Rishikesh (290 km).' },
    { id: 'kedarnath', name: 'Kedarnath', state: 'Uttarakhand', type: 'shiva', x: 45, y: 19, desc: 'One of the 12 Jyotirlingas, situated at 3,583m altitude near Mandakini river. Highly sacred Shiva shrine.', festival: 'Maha Shivratri', access: 'Trek of 16 km from Gaurikund.' },
    { id: 'varanasi', name: 'Kashi Vishwanath', state: 'Uttar Pradesh', type: 'shiva', x: 55, y: 39, desc: 'The spiritual heart of India, Kashi Vishwanath houses the golden Shiva Jyotirlinga on the banks of holy Ganga.', festival: 'Maha Shivratri / Dev Deepavali', access: 'Varanasi Junction railway station & airport.' },
    { id: 'dwarka', name: 'Dwarka Temple', state: 'Gujarat', type: 'vishnu', x: 12, y: 47, desc: 'The ancient capital of Lord Krishna\'s kingdom, situated at the western tip of Gujarat on the Gomti river bank.', festival: 'Janmashtami / Holi', access: 'Dwarka railway station.' },
    { id: 'puri', name: 'Jagannath Puri', state: 'Odisha', type: 'vishnu', x: 69, y: 53, desc: 'The eastern Char Dham home to Lord Jagannath, Balabhadra, and Subhadra. Famous for the world\'s largest chariot festival.', festival: 'Rath Yatra', access: 'Puri railway station & Bhubaneswar airport (60 km).' },
    { id: 'rameswaram', name: 'Rameswaram', state: 'Tamil Nadu', type: 'shiva', x: 44, y: 89, desc: 'Southernmost Char Dham where Lord Rama built a Shiva Lingam before crossing to Lanka. Houses 22 holy water wells.', festival: 'Maha Shivratri / Rama Navami', access: 'Rameswaram railway station.' },
    { id: 'somnath', name: 'Somnath Jyotirlinga', state: 'Gujarat', type: 'shiva', x: 13, y: 53, desc: 'The first of the twelve holy Shiva Jyotirlingas, standing majestically on the shores of the Arabian Sea.', festival: 'Kartik Purnima Fair', access: 'Veraval railway station (7 km).' },
    { id: 'srisailam', name: 'Mallikarjuna Srisailam', state: 'Andhra Pradesh', type: 'shiva', x: 47, y: 68, desc: 'A rare temple holding both a Shiva Jyotirlinga and a Shakti Peetha (Goddess Bhramaramba) on the Nallamala hills.', festival: 'Mahashivratri Brahmotsavam', access: 'Markapur Road station / Hyderabad airport (200 km).' },
    { id: 'ujjain', name: 'Mahakaleshwar Ujjain', state: 'Madhya Pradesh', type: 'shiva', x: 33, y: 46, desc: 'The unique dakshinabhimukhi (south-facing) Jyotirlinga, famous for the daily early morning Bhasma Aarti (ash ritual).', festival: 'Kumbh Mela (every 12 years) / Sawari', access: 'Ujjain Junction railway station.' },
    { id: 'tirupati', name: 'Tirumala Balaji', state: 'Andhra Pradesh', type: 'vishnu', x: 48, y: 77, desc: 'The richest temple in the world, home to Lord Venkateswara (Balaji), attracting millions of pilgrims annually.', festival: 'Salakatla Brahmotsavam', access: 'Tirupati railway station & airport.' },
    { id: 'sabarimala', name: 'Sabarimala Ayyappa', state: 'Kerala', type: 'vishnu', x: 39, y: 86, desc: 'Hill shrine of Lord Ayyappa, surrounded by 18 hills of Western Ghats. Pilgrims observe 41 days of vows before visiting.', festival: 'Makaravilakku (Jan 14)', access: 'Chengannur station / Kochi airport.' },
    { id: 'kamakhya', name: 'Kamakhya Peetha', state: 'Assam', type: 'devi', x: 89, y: 34, desc: 'The primary Shakti Peetha representing Sati\'s womb. Worshipped as the goddess of desire and spiritual power.', festival: 'Ambubachi Mela (June)', access: 'Guwahati railway station & airport.' },
    { id: 'chidambaram', name: 'Chidambaram Nataraja', state: 'Tamil Nadu', type: 'shiva', x: 45, y: 81, desc: 'The Akasha (Space) element temple of Shiva. Here Shiva is worshipped as Nataraja performing the cosmic dance.', festival: 'Arudra Darshan', access: 'Chidambaram railway station.' },
    { id: 'tiruvannamalai', name: 'Arunachaleswarar', state: 'Tamil Nadu', type: 'shiva', x: 44, y: 80, desc: 'The Agni (Fire) element temple. Worshippers circumambulate the holy Arunachala hill (Giri Pradakshina).', festival: 'Karthigai Deepam', access: 'Tiruvannamalai station.' },
    { id: 'kalahasti', name: 'Srikalahasti Temple', city: 'Kalahasti', state: 'Andhra Pradesh', type: 'shiva', x: 49, y: 76, desc: 'The Vayu (Air) element temple, where the lamp inside the sanctum flickers indicating the presence of wind.', festival: 'Maha Shivratri', access: 'Renigunta station / Tirupati (30 km).' }
  ];

  const filteredSites = activeFilter === 'all' 
    ? sites 
    : sites.filter(s => s.type === activeFilter);

  return (
    <div className="bg-card-bg border border-border-color rounded-3xl p-5 sm:p-6 shadow-sm space-y-6 font-sans">
      
      {/* Header and Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border-color/30 pb-4">
        <div>
          <h3 className="font-serif font-black text-sm text-text-primary flex items-center gap-2">
            <Compass className="w-5 h-5 text-saffron-900" />
            Interactive Pilgrimage Guide
          </h3>
          <p className="text-[10px] text-text-secondary mt-0.5">
            Locate major Char Dhams, Jyotirlingas, and Shakti Peethas across India.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap gap-1.5 text-[10px] font-bold">
          {[
            { id: 'all', label: 'All Sites' },
            { id: 'shiva', label: 'Shiva (Jyotirlingas)' },
            { id: 'vishnu', label: 'Vishnu (Char Dham)' },
            { id: 'devi', label: 'Devi (Shakti Peetha)' }
          ].map(btn => (
            <button
              key={btn.id}
              onClick={() => {
                setActiveFilter(btn.id);
                setSelectedSite(null);
              }}
              className={`px-3 py-1.5 rounded-full border transition-all ${activeFilter === btn.id ? 'bg-saffron-900 border-saffron-900 text-white' : 'bg-bg-secondary/40 border-border-color text-text-secondary hover:bg-bg-secondary'}`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: SVG Map container */}
        <div className="lg:col-span-2 relative bg-bg-secondary/30 border border-border-color/60 rounded-2xl h-[420px] overflow-hidden flex items-center justify-center p-4">
          
          {/* Stylized SVG Map of India (Simplified Boundary Outline) */}
          <svg viewBox="0 0 400 500" className="w-full h-full text-border-color/20 dark:text-border-color/10 stroke-border-color fill-none stroke-[1.5]">
            {/* North Boundary */}
            <path d="M190,40 L210,40 L220,60 L230,70 L230,100 L210,120 L220,130 L230,140 L260,150 L270,165 L270,180 L290,190 L300,195 L320,195" />
            {/* Northeast Boundary */}
            <path d="M320,195 L340,210 L370,210 L380,225 L370,240 L350,240 L340,260 L330,260 L320,280 L315,290 L325,300 L345,300 L355,315 L350,335 L330,335 L315,315 L300,315 L290,300 L280,310 L270,300" />
            {/* East Coast */}
            <path d="M270,300 L260,320 L260,340 L275,360 L285,385 L260,400 L250,420 L240,430 L230,460 L220,470 L215,480 L195,475" />
            {/* West Coast / South */}
            <path d="M195,475 L180,450 L170,420 L175,400 L180,370 L180,340 L160,330 L150,315 L145,290 L110,290 L90,285 L85,270 L70,260 L50,265 L40,250 M190,40 L180,60 L180,90 L165,100 L165,120 L150,130 L120,150 L110,170 L110,195 L95,210 L65,215 L50,230 L40,250" />
            
            {/* Grid Coordinates (Grid Lines) */}
            <line x1="100" y1="0" x2="100" y2="500" strokeDasharray="3 3" className="stroke-border-color/10" />
            <line x1="200" y1="0" x2="200" y2="500" strokeDasharray="3 3" className="stroke-border-color/10" />
            <line x1="300" y1="0" x2="300" y2="500" strokeDasharray="3 3" className="stroke-border-color/10" />
            <line x1="0" y1="150" x2="400" y2="150" strokeDasharray="3 3" className="stroke-border-color/10" />
            <line x1="0" y1="300" x2="400" y2="300" strokeDasharray="3 3" className="stroke-border-color/10" />
          </svg>

          {/* Interactive Site Markers */}
          {filteredSites.map((site) => {
            const isSelected = selectedSite?.id === site.id;
            // Marker color by type
            const getMarkerColor = (t) => {
              if (t === 'shiva') return 'text-[var(--festival-vrat)]';
              if (t === 'vishnu') return 'text-[var(--festival-major)]';
              return 'text-[var(--festival-regional)]';
            };

            return (
              <button
                key={site.id}
                onClick={() => setSelectedSite(site)}
                style={{ left: `${site.x}%`, top: `${site.y}%` }}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 group z-10 transition-all hover:scale-120 ${getMarkerColor(site.type)}`}
                title={`${site.name} (${site.state})`}
              >
                <MapPin className={`w-5 h-5 drop-shadow-md transition-all ${isSelected ? 'scale-130 text-[var(--pilgrim-marker)]' : ''}`} />
                {/* Tooltip on hover */}
                <div className="absolute left-1/2 transform -translate-x-1/2 bottom-6 bg-neutral-900 text-white text-[9px] font-bold py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-md z-30">
                  {site.name} ({site.state})
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Side: Info Panel */}
        <div className="flex flex-col justify-between border border-border-color rounded-2xl p-4 bg-bg-secondary/20 min-h-[300px]">
          {selectedSite ? (
            <div className="space-y-4 text-xs">
              <div>
                <span className="text-[9px] font-black uppercase bg-saffron-900/10 text-saffron-900 px-2 py-0.5 rounded border border-saffron-900/20">
                  {selectedSite.type.toUpperCase()}
                </span>
                <h4 className="text-base font-serif font-black text-saffron-900 mt-2">
                  {selectedSite.name}
                </h4>
                <p className="text-[10px] text-text-secondary font-semibold font-mono">Location: {selectedSite.state}, India</p>
              </div>

              <div className="space-y-2 text-text-secondary leading-relaxed">
                <p>{selectedSite.desc}</p>
                <div>
                  <strong className="text-text-primary">Major Festival:</strong>
                  <p className="text-amber-800 font-bold">{selectedSite.festival}</p>
                </div>
                <div>
                  <strong className="text-text-primary">How to reach:</strong>
                  <p>{selectedSite.access}</p>
                </div>
              </div>

              <button
                onClick={() => alert(`Details and route planning for ${selectedSite.name} will be added in our next phase.`)}
                className="w-full flex items-center justify-center gap-1 py-2 bg-saffron-900 text-gold rounded-xl text-xs font-bold shadow-xs hover:bg-saffron-950 transition-all"
              >
                Plan Pilgrimage Route
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center p-8 text-text-secondary/60 flex-1 gap-2">
              <Info className="w-8 h-8 text-text-secondary/40 animate-bounce" />
              <span className="text-xs font-medium">Click on any marker on the map to view detailed pilgrimage significance and travel guidelines.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
