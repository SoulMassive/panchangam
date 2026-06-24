import React, { useState, useEffect } from 'react';

export default function SunArcDiagram({ sunrise, sunset, timezone }) {
  const [currentProgress, setCurrentProgress] = useState(0); // 0 to 1 representing sunrise to sunset
  const [isDay, setIsDay] = useState(true);

  useEffect(() => {
    const calcProgress = () => {
      if (sunrise === null || sunset === null) return;
      
      const now = new Date();
      // Calculate local decimal hours in the city
      try {
        const timeStr = now.toLocaleTimeString('en-US', {
          timeZone: timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        });
        const [h, m, s] = timeStr.split(':').map(Number);
        const currentHours = h + m / 60 + s / 3600;
        
        if (currentHours >= sunrise && currentHours <= sunset) {
          setIsDay(true);
          const progress = (currentHours - sunrise) / (sunset - sunrise);
          setCurrentProgress(progress);
        } else {
          setIsDay(false);
          // Night progress: either before sunrise or after sunset
          let progress = 0;
          if (currentHours > sunset) {
            progress = (currentHours - sunset) / (24 - sunset + sunrise);
          } else {
            progress = (24 - sunset + currentHours) / (24 - sunset + sunrise);
          }
          setCurrentProgress(progress);
        }
      } catch (e) {
        // Fallback to local time
        const currentHours = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
        if (currentHours >= sunrise && currentHours <= sunset) {
          setIsDay(true);
          setCurrentProgress((currentHours - sunrise) / (sunset - sunrise));
        } else {
          setIsDay(false);
          setCurrentProgress(0.5);
        }
      }
    };

    calcProgress();
    const interval = setInterval(calcProgress, 60000); // update every minute
    return () => clearInterval(interval);
  }, [sunrise, sunset, timezone]);

  // SVG arc path drawing: start at (20, 100), peak at (150, 20), end at (280, 100)
  // Arc equation coordinates along a parabola or circle
  // We will map 0 -> (20, 100) and 1 -> (280, 100)
  const getSunCoords = (progress) => {
    // Parabolic trajectory or semi-circle
    const startX = 30;
    const endX = 270;
    const peakY = 15;
    const startY = 85;
    
    const x = startX + (endX - startX) * progress;
    // Parabola: y = a*(x-h)^2 + k
    // h = (startX + endX)/2 = 150, k = peakY = 15
    // at x = startX (30): startY (85) = a*(30 - 150)^2 + 15 => 70 = a*14400 => a = 70/14400
    const h = 150;
    const k = peakY;
    const a = (startY - peakY) / Math.pow(startX - h, 2);
    const y = a * Math.pow(x - h, 2) + k;
    
    return { x, y };
  };

  const sunCoords = getSunCoords(currentProgress);

  return (
    <div className="w-full bg-card-bg border border-border-color rounded-2xl p-4 flex flex-col items-center">
      <h3 className="text-xs uppercase tracking-widest text-text-secondary/70 font-bold mb-4">
        Sun Position Tracker
      </h3>

      <div className="relative w-full max-w-[300px] h-[100px]">
        <svg viewBox="0 0 300 100" className="w-full h-full overflow-visible">
          {/* Gradients */}
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF8F0" stopOpacity="0" />
              <stop offset="100%" stopColor="#9F2800" stopOpacity="0.05" />
            </linearGradient>
            <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFD700" stopOpacity="1" />
              <stop offset="40%" stopColor="#FFA500" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FFA500" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Horizon line */}
          <line x1="10" y1="85" x2="290" y2="85" stroke="var(--border-color)" strokeWidth="2" strokeDasharray="3 3" />

          {/* Sun arc path */}
          {isDay ? (
            <path
              d="M 30 85 Q 150 15 270 85"
              fill="none"
              stroke="#E8D8C8"
              strokeWidth="2"
              className="sun-arc-path"
            />
          ) : (
            <path
              d="M 30 85 Q 150 155 270 85"
              fill="none"
              stroke="#3D261A"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
          )}

          {/* Sun Glow and Circle */}
          {isDay ? (
            <g>
              <circle cx={sunCoords.x} cy={sunCoords.y} r="16" fill="url(#sunGlow)" />
              <circle cx={sunCoords.x} cy={sunCoords.y} r="6" fill="#FFD700" stroke="#9F2800" strokeWidth="2" />
            </g>
          ) : (
            <g>
              <circle cx={sunCoords.x} cy={170 - sunCoords.y} r="5" fill="#5C4033" stroke="var(--border-color)" strokeWidth="1" />
            </g>
          )}

          {/* Labels */}
          <text x="30" y="98" textAnchor="middle" className="fill-text-secondary text-[10px] font-sans font-bold">
            Sunrise
          </text>
          <text x="270" y="98" textAnchor="middle" className="fill-text-secondary text-[10px] font-sans font-bold">
            Sunset
          </text>
        </svg>
      </div>

      <div className="flex justify-between w-full mt-2 text-xs font-semibold px-4 text-text-primary">
        <span className="text-saffron-900">
          {sunrise !== null ? `${Math.floor(sunrise).toString().padStart(2, '0')}:${Math.floor((sunrise%1)*60).toString().padStart(2, '0')} AM` : '--:--'}
        </span>
        <span className="text-text-secondary">
          {isDay ? "Day Time" : "Night Time"}
        </span>
        <span className="text-amber-800">
          {sunset !== null ? `${Math.floor(sunset - 12).toString().padStart(2, '0')}:${Math.floor((sunset%1)*60).toString().padStart(2, '0')} PM` : '--:--'}
        </span>
      </div>
    </div>
  );
}
