import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Download, Info, Award, HelpCircle } from 'lucide-react';
import LyricsLayout from '../../components/lyrics/LyricsLayout';
import { YANTRAS } from '../../data/lyrics';

export default function VedicYantra() {
  const { slug } = useParams();

  // Download Yantra SVG as PNG using HTML5 Canvas drawing
  const handleDownloadPNG = () => {
    const svgElement = document.getElementById('yantra-svg');
    if (!svgElement) return;

    try {
      const svgString = new XMLSerializer().serializeToString(svgElement);
      const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const DOMURL = window.URL || window.webkitURL || window;
      const blobURL = DOMURL.createObjectURL(svgBlob);
      
      const image = new Image();
      image.crossOrigin = 'anonymous';
      image.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 600;
        canvas.height = 600;
        const context = canvas.getContext('2d');
        
        // Fill canvas background
        context.fillStyle = '#FFF8F0';
        context.fillRect(0, 0, 600, 600);
        
        context.drawImage(image, 50, 50, 500, 500);
        
        const png = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.href = png;
        downloadLink.download = `${slug || 'vedic'}-yantra.png`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        DOMURL.revokeObjectURL(blobURL);
      };
      image.src = blobURL;
    } catch (err) {
      alert("Could not export Yantra. Please take a screenshot.");
    }
  };

  // Render authentic SVG geometry based on yantra type
  const renderYantraSVG = (yantraId) => {
    // Shared gold/saffron gradients definitions
    const gradients = (
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE082" />
          <stop offset="50%" stopColor="#F5A623" />
          <stop offset="100%" stopColor="#B77000" />
        </linearGradient>
        <radialGradient id="innerShine" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FCF8F2" />
          <stop offset="80%" stopColor="#FFF8F0" />
          <stop offset="100%" stopColor="#F7EAD7" />
        </radialGradient>
      </defs>
    );

    const bhupura = (
      // Outer Bhupura (Traditional 3-layer line border with T-shaped gates in 4 directions)
      <g>
        {/* Outer square */}
        <rect x="25" y="25" width="350" height="350" rx="4" fill="url(#innerShine)" stroke="url(#goldGrad)" strokeWidth="6" />
        
        {/* Gate cutouts in 4 directions (overlapping paths to simulate gates) */}
        <rect x="170" y="10" width="60" height="30" fill="url(#innerShine)" stroke="url(#goldGrad)" strokeWidth="4" />
        <rect x="170" y="360" width="60" height="30" fill="url(#innerShine)" stroke="url(#goldGrad)" strokeWidth="4" />
        <rect x="10" y="170" width="30" height="60" fill="url(#innerShine)" stroke="url(#goldGrad)" strokeWidth="4" />
        <rect x="360" y="170" width="30" height="60" fill="url(#innerShine)" stroke="url(#goldGrad)" strokeWidth="4" />
      </g>
    );

    if (yantraId === 'shri-yantra') {
      return (
        <svg id="yantra-svg" width="400" height="400" viewBox="0 0 400 400" className="mx-auto select-none">
          {gradients}
          {bhupura}
          
          {/* Concentric circles */}
          <circle cx="200" cy="200" r="130" fill="none" stroke="url(#goldGrad)" strokeWidth="3" />
          <circle cx="200" cy="200" r="115" fill="none" stroke="url(#goldGrad)" strokeWidth="2" />
          
          {/* 16 Lotus Petals along the outer circle */}
          <g>
            {Array.from({ length: 16 }).map((_, idx) => {
              const angle = (idx * 360 / 16) * Math.PI / 180;
              const px = 200 + 122.5 * Math.cos(angle);
              const py = 200 + 122.5 * Math.sin(angle);
              return (
                <path
                  key={idx}
                  d={`M 200 200 Q ${px} ${py} ${200 + 130 * Math.cos(angle)} ${200 + 130 * Math.sin(angle)}`}
                  fill="none"
                  stroke="url(#goldGrad)"
                  strokeWidth="1.5"
                />
              );
            })}
          </g>

          {/* 8 Lotus Petals inner circle */}
          <circle cx="200" cy="200" r="95" fill="none" stroke="url(#goldGrad)" strokeWidth="2" />
          <g>
            {Array.from({ length: 8 }).map((_, idx) => {
              const angle = (idx * 360 / 8) * Math.PI / 180;
              const px = 200 + 85 * Math.cos(angle);
              const py = 200 + 85 * Math.sin(angle);
              return (
                <path
                  key={idx}
                  d={`M 200 200 Q ${px} ${py} ${200 + 95 * Math.cos(angle)} ${200 + 95 * Math.sin(angle)}`}
                  fill="none"
                  stroke="url(#goldGrad)"
                  strokeWidth="2"
                />
              );
            })}
          </g>

          {/* Interlocking Triangles (9 nested triangles) */}
          <g stroke="url(#goldGrad)" strokeWidth="2" fill="none">
            {/* Downward Triangles */}
            <polygon points="200,310 110,130 290,130" />
            <polygon points="200,285 130,150 270,150" />
            <polygon points="200,265 145,170 255,170" />
            <polygon points="200,240 160,190 240,190" />
            
            {/* Upward Triangles */}
            <polygon points="200,90 110,270 290,270" />
            <polygon points="200,115 130,250 270,250" />
            <polygon points="200,135 145,230 255,230" />
            <polygon points="200,160 160,210 240,210" />

            {/* Central small triangle */}
            <polygon points="200,175 180,215 220,215" />
          </g>

          {/* Bindu (Center Spot) */}
          <circle cx="200" cy="200" r="4.5" fill="#8B1A00" />
        </svg>
      );
    }

    if (yantraId === 'kubera-yantra') {
      // Kubera numbers:
      // Row 1: 23, 20, 27
      // Row 2: 28, 24, 20 -- wait, traditional Kuber magic square adds up to 72:
      // Cell 1: 27, Cell 2: 20, Cell 3: 25
      // Cell 4: 22, Cell 5: 24, Cell 6: 26
      // Cell 7: 23, Cell 8: 28, Cell 9: 21
      // Rows, Columns and Diagonals all sum to 72!
      const cells = [
        ["27", "20", "25"],
        ["22", "24", "26"],
        ["23", "28", "21"]
      ];

      return (
        <svg id="yantra-svg" width="400" height="400" viewBox="0 0 400 400" className="mx-auto select-none">
          {gradients}
          {bhupura}

          {/* Concentric Circle */}
          <circle cx="200" cy="200" r="120" fill="none" stroke="url(#goldGrad)" strokeWidth="3" />

          {/* 3x3 Grid inside a decorated square */}
          <g transform="translate(110, 110)">
            {/* Grid Square */}
            <rect x="0" y="0" width="180" height="180" fill="#FFFBF0" stroke="url(#goldGrad)" strokeWidth="4" />
            
            {/* Grid Lines */}
            <line x1="60" y1="0" x2="60" y2="180" stroke="url(#goldGrad)" strokeWidth="3" />
            <line x1="120" y1="0" x2="120" y2="180" stroke="url(#goldGrad)" strokeWidth="3" />
            <line x1="0" y1="60" x2="180" y2="60" stroke="url(#goldGrad)" strokeWidth="3" />
            <line x1="0" y1="120" x2="180" y2="120" stroke="url(#goldGrad)" strokeWidth="3" />

            {/* Numbers */}
            {cells.map((row, rIdx) => 
              row.map((val, cIdx) => (
                <text
                  key={`${rIdx}-${cIdx}`}
                  x={cIdx * 60 + 30}
                  y={rIdx * 60 + 38}
                  fontFamily="Georgia, serif"
                  fontSize="22"
                  fontWeight="bold"
                  fill="#8B1A00"
                  textAnchor="middle"
                >
                  {val}
                </text>
              ))
            )}
          </g>
        </svg>
      );
    }

    // Default Fallback Yantra: Shatkona Star
    return (
      <svg id="yantra-svg" width="400" height="400" viewBox="0 0 400 400" className="mx-auto select-none">
        {gradients}
        {bhupura}

        <circle cx="200" cy="200" r="110" fill="none" stroke="url(#goldGrad)" strokeWidth="3" />
        
        {/* Shatkona (Star of David shape) */}
        <polygon points="200,90 290,245 110,245" fill="none" stroke="url(#goldGrad)" strokeWidth="3" />
        <polygon points="200,310 290,155 110,155" fill="none" stroke="url(#goldGrad)" strokeWidth="3" />
        
        {/* Bindu */}
        <circle cx="200" cy="200" r="6" fill="#8B1A00" />
      </svg>
    );
  };

  // If a slug is provided, show detailed yantra page
  if (slug) {
    const yantra = YANTRAS[slug];
    if (!yantra) {
      return (
        <LyricsLayout title="Yantra Not Found" titleHindi="यन्त्र अप्राप्य" deity="Default">
          <div className="text-center py-12">
            <h2 className="text-xl font-bold">The requested Yantra was not found.</h2>
            <Link to="/lyrics/vedic-yantra" className="mt-4 inline-block text-saffron-900 font-bold hover:underline">
              Return to Vedic Yantras
            </Link>
          </div>
        </LyricsLayout>
      );
    }

    return (
      <LyricsLayout
        title={yantra.title}
        titleHindi={yantra.titleHindi}
        subtitle="Sacred Geometric Configuration"
        deity={yantra.deity}
        showBackButton={true}
        backPath="/lyrics/vedic-yantra"
        breadcrumbs={[
          { label: 'Vedic Yantras', path: '/lyrics/vedic-yantra' },
          { label: yantra.title }
        ]}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          
          {/* Left Col: SVG Render & Export button */}
          <div className="bg-[#FFF8E7] dark:bg-[#1E140C] border border-[#F5A623]/20 rounded-3xl p-6 space-y-6 text-center shadow-md">
            <div className="bg-white dark:bg-[#120B06] p-4 rounded-2xl shadow-inner inline-block">
              {renderYantraSVG(slug)}
            </div>
            
            <div>
              <button
                onClick={handleDownloadPNG}
                className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-saffron-900 to-amber-700 hover:from-saffron-950 hover:to-amber-800 text-gold text-sm font-bold shadow-lg transition-all duration-200"
              >
                <Download className="w-4 h-4" />
                <span>Download as PNG</span>
              </button>
            </div>
          </div>

          {/* Right Col: Details / Mantra / Puja Vidhi */}
          <div className="space-y-6">
            
            {/* Purpose & Benefits */}
            <div className="bg-card-bg border border-border-color p-6 rounded-2xl space-y-3 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-wider text-saffron-900 dark:text-orange-400 flex items-center space-x-2">
                <Info className="w-4 h-4" />
                <span>Purpose & Benefits</span>
              </h3>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                {yantra.purpose || 'Used for focus, cosmic energy alignment, and devotional deity worship.'}
              </p>
              {yantra.benefits && (
                <div className="pt-2 border-t border-border-color/60 text-xs sm:text-sm text-text-secondary">
                  <strong>Key Benefits:</strong> {yantra.benefits}
                </div>
              )}
            </div>

            {/* Associated Mantra */}
            {yantra.mantra && (
              <div className="bg-[#FFFDF9] border-l-4 border-l-[#9F2800] border-y border-r border-[#E8D8C8] dark:bg-[#1C120C] dark:border-[#3D261A] p-5 rounded-r-2xl space-y-2 shadow-sm">
                <h4 className="text-xs font-bold text-saffron-900 dark:text-orange-400 uppercase tracking-widest">
                  Activation Mantra / मंत्र
                </h4>
                <p className="text-sm sm:text-base font-bold text-text-primary text-center font-devanagari">
                  "{yantra.mantra}"
                </p>
              </div>
            )}

            {/* Puja Vidhi */}
            <div className="bg-card-bg border border-border-color p-6 rounded-2xl space-y-3 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-wider text-saffron-900 dark:text-orange-400 flex items-center space-x-2">
                <Award className="w-4 h-4" />
                <span>Puja Vidhi (Puja Worship Steps)</span>
              </h3>
              <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-text-secondary leading-relaxed">
                <li>Cleanse your body and sit facing East on an auspicious morning.</li>
                <li>Place the downloaded/printed Yantra on a clean red altar cloth.</li>
                <li>Light a ghee lamp and incense sticks before the Yantra.</li>
                <li>Offer fresh flowers, sandalwood paste, and sweets.</li>
                <li>Chant the associated activation mantra at least 108 times using a mala.</li>
              </ol>
            </div>

          </div>

        </div>
      </LyricsLayout>
    );
  }

  // Index listing view for Vedic Yantras
  const yantraList = Object.values(YANTRAS);

  return (
    <LyricsLayout
      title="Vedic Yantras"
      titleHindi="वैदिक यन्त्र दर्शन"
      subtitle="Sacred Sacred Geometry Mandalas"
      description="Explore and worship powerful geometric grids, concentric circles, and interlocking stars representing planetary and deity energies."
      deity="Lakshmi"
      breadcrumbs={[{ label: 'Vedic Yantras' }]}
    >
      <div className="space-y-6">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {yantraList.map(yantra => (
            <div
              key={yantra.id}
              className="relative group bg-card-bg border border-[#F5A623] hover:border-[#8B1A00] rounded-2xl p-5 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="space-y-3">
                <span className="text-[10px] font-black bg-saffron-900/10 text-saffron-900 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  {yantra.deity}
                </span>
                <div className="space-y-1">
                  <span className="text-xs font-devanagari text-text-secondary/70 font-bold block">
                    {yantra.titleHindi}
                  </span>
                  <h3 className="text-lg font-serif font-black text-text-primary group-hover:text-saffron-900 transition-colors">
                    {yantra.title}
                  </h3>
                </div>
                <p className="text-xs text-text-secondary/80 line-clamp-2">
                  {yantra.purpose || 'Used for cosmic alignment, visual dhyana, and obstacle removal.'}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-border-color/60 flex items-center justify-end">
                <Link
                  to={`/lyrics/vedic-yantra/${yantra.id}`}
                  className="inline-flex items-center space-x-1 px-4 py-1.5 rounded-lg bg-gradient-to-r from-saffron-900 to-amber-700 text-gold text-xs font-bold shadow-md"
                >
                  <span>View & Export</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </LyricsLayout>
  );
}
