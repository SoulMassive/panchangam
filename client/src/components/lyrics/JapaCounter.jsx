import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, Award } from 'lucide-react';

export default function JapaCounter({ mantraText, defaultTarget = 108 }) {
  const [count, setCount] = useState(0);
  const [malas, setMalas] = useState(0);
  const [completePulse, setCompletePulse] = useState(false);

  const beadIndex = count % 108;

  // Handle count updates
  const handleChant = () => {
    const nextCount = count + 1;
    setCount(nextCount);

    if (nextCount > 0 && nextCount % 108 === 0) {
      setMalas(prev => prev + 1);
      setCompletePulse(true);
      
      // Vibrate if supported
      if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
      }
    }
  };

  useEffect(() => {
    if (completePulse) {
      const timer = setTimeout(() => setCompletePulse(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [completePulse]);

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset your Japa session?")) {
      setCount(0);
      setMalas(0);
    }
  };

  // Generate coordinates for 108 beads along a circle
  const radius = 90;
  const cx = 100;
  const cy = 100;
  const beads = [];
  
  for (let i = 0; i < 108; i++) {
    const angleRad = (i * 360 / 108) * Math.PI / 180;
    const x = cx + radius * Math.cos(angleRad);
    const y = cy + radius * Math.sin(angleRad);
    beads.push({ x, y, index: i });
  }

  return (
    <div className="flex flex-col items-center justify-center p-6 space-y-6 text-center">
      <div className="space-y-1">
        <h3 className="text-sm font-bold uppercase tracking-wider text-saffron-900 dark:text-orange-400">
          Japa Mala Tracker / जप माला
        </h3>
        {mantraText && (
          <p className="text-xs text-text-secondary italic max-w-sm font-devanagari font-semibold">
            "{mantraText}"
          </p>
        )}
      </div>

      <div className="relative w-64 h-64 flex items-center justify-center">
        {/* Visual Mala Beads Ring */}
        <svg className="absolute inset-0 w-full h-full transform -rotate-90 pointer-events-none" viewBox="0 0 200 200">
          {/* Inner connector cord */}
          <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#8B1A00" strokeWidth="1" strokeOpacity="0.2" />
          
          {beads.map((bead) => {
            const isActive = bead.index === beadIndex;
            const isCompleted = bead.index < beadIndex;
            
            let beadColor = "#D3BA8E"; // uncompleted bead
            let beadRadius = 2.5;

            if (isActive) {
              beadColor = "#FFD700"; // gold glow
              beadRadius = 5.5;
            } else if (isCompleted) {
              beadColor = "#FF6F00"; // saffron completed
              beadRadius = 3.5;
            }

            return (
              <circle
                key={bead.index}
                cx={bead.x}
                cy={bead.y}
                r={beadRadius}
                fill={beadColor}
                className="transition-all duration-200"
                stroke={isActive ? "#9F2800" : "none"}
                strokeWidth={isActive ? 1.5 : 0}
                filter={isActive ? "drop-shadow(0 0 3px rgba(255,215,0,0.8))" : "none"}
              />
            );
          })}
        </svg>

        {/* Chanting Button inside the ring */}
        <button
          onClick={handleChant}
          className={`w-36 h-36 rounded-full flex flex-col items-center justify-center shadow-lg transition-all duration-300 border-4 focus:outline-none ${
            completePulse
              ? 'bg-[#E64A19] border-gold text-white scale-110 animate-bounce'
              : 'bg-gradient-to-br from-saffron-900 to-amber-700 hover:from-saffron-950 hover:to-amber-800 border-[#F5A623] text-gold hover:scale-105 active:scale-95'
          }`}
        >
          <span className="text-[10px] uppercase font-bold tracking-widest text-gold/80">
            Tap to Chant
          </span>
          <span className="text-3xl font-bold font-mono text-white my-1">
            {beadIndex}
          </span>
          <span className="text-[9px] text-white/80">
            Mala: {malas} ({count} total)
          </span>
        </button>
      </div>

      {/* Completion alert banner */}
      {completePulse && (
        <div className="flex items-center space-x-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 px-4 py-2 rounded-xl text-xs font-bold animate-pulse">
          <Award className="w-4 h-4" />
          <span>Mala Complete! 108 Chants Completed.</span>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center space-x-4">
        <button
          onClick={handleReset}
          className="inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs text-text-secondary border border-border-color hover:bg-saffron-900/10 rounded-lg transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Session</span>
        </button>
      </div>
    </div>
  );
}
