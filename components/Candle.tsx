
import React, { useMemo } from 'react';

interface CandleProps {
  intensity: number; // 0 to 100
  isBlownOut: boolean;
}

const Candle: React.FC<CandleProps> = ({ intensity, isBlownOut }) => {
  const flameStyle = useMemo(() => {
    if (isBlownOut) return { opacity: 0, transform: 'scale(0)' };
    
    // Physics-inspired lean
    const tilt = intensity * 1.4; 
    const skew = intensity * 0.3;
    const scaleY = Math.max(0.15, 1 - intensity / 130);
    const scaleX = 1 + intensity / 100;
    const opacity = Math.max(0.4, 1 - intensity / 150);

    return {
      transform: `rotate(${tilt}deg) skewX(${skew}deg) scale(${scaleX}, ${scaleY})`,
      opacity: opacity,
      transformOrigin: 'bottom center',
    };
  }, [intensity, isBlownOut]);

  return (
    <div className="relative flex flex-col items-center w-64 h-[450px] justify-center">
      {/* Flame and Wick area */}
      <div className="relative w-full flex flex-col items-center justify-end h-32 pb-1">
        {!isBlownOut && (
          <div 
            className="absolute bottom-4 transition-all duration-75 ease-out z-20"
            style={flameStyle}
          >
            <div className="relative flame-animation">
              {/* Core Light Glow */}
              <div className="absolute -inset-10 bg-orange-600 rounded-full blur-3xl opacity-25"></div>
              
              {/* Flame Outer Shape */}
              <div className="w-12 h-20 bg-gradient-to-t from-red-600 via-orange-500 to-yellow-100 rounded-t-full rounded-b-2xl shadow-[0_0_50px_rgba(255,100,0,0.8)]"></div>
              
              {/* Flame Middle Glow */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-6 h-12 bg-orange-200 rounded-t-full opacity-60 blur-[2px]"></div>
              
              {/* Inner Hot Core */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-4 h-8 bg-white rounded-t-full opacity-95 blur-[1px]"></div>
              
              {/* Blue Base Reflection */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-4 bg-blue-500/40 rounded-full blur-md"></div>
            </div>
          </div>
        )}

        {/* Smoke trail */}
        {isBlownOut && (
          <div className="absolute bottom-6 w-1 h-32 bg-gradient-to-t from-gray-400/40 via-gray-600/10 to-transparent blur-lg animate-pulse"></div>
        )}

        {/* Wick */}
        <div className="w-2 h-7 bg-black rounded-full mb-[-2px] z-10 shadow-xl border-t border-gray-900"></div>
      </div>

      {/* Candle Body */}
      <div className="w-24 h-64 bg-gradient-to-b from-red-800 via-red-950 to-[#120101] rounded-3xl shadow-[0_35px_70px_rgba(0,0,0,1)] relative overflow-hidden border-t border-white/10">
        <div className="absolute top-0 left-0 w-full h-8 bg-black/40 blur-sm"></div>
        <div className="absolute inset-y-0 left-4 w-10 bg-gradient-to-r from-white/10 to-transparent"></div>
        
        {/* Melted Wax Drips */}
        <div className="absolute top-2 left-5 w-1 h-24 bg-red-900 rounded-full opacity-40"></div>
        <div className="absolute top-6 right-6 w-1.5 h-16 bg-red-900 rounded-full opacity-30"></div>
      </div>

      {/* Ground Reflection & Shadow */}
      <div className="w-48 h-10 bg-black rounded-[100%] blur-3xl mt-[-5px] opacity-80"></div>
      {!isBlownOut && (
        <div className="absolute bottom-12 w-80 h-40 bg-orange-950/25 rounded-full blur-[100px] pointer-events-none"></div>
      )}
    </div>
  );
};

export default Candle;
