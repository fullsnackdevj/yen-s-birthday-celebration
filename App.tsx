
import React, { useState, useEffect, useRef } from 'react';
import Candle from './components/Candle';
import BirthdayMessage from './components/BirthdayMessage';
import Confetti from './components/Confetti';
import { audioService } from './services/audioService';
import { AppState } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.ACTIVE);
  const [blowIntensity, setBlowIntensity] = useState(0);
  const [isBlownOut, setIsBlownOut] = useState(false);
  const [isMicActive, setIsMicActive] = useState(false);
  
  const requestRef = useRef<number>();
  const blowCounterRef = useRef<number>(0);

  const startListening = async () => {
    const success = await audioService.startListening();
    if (success) {
      setIsMicActive(true);
    }
  };

  useEffect(() => {
    startListening();
    
    const handleGesture = () => {
      if (!isMicActive) startListening();
    };

    window.addEventListener('click', handleGesture);
    window.addEventListener('touchstart', handleGesture);

    return () => {
      window.removeEventListener('click', handleGesture);
      window.removeEventListener('touchstart', handleGesture);
    };
  }, [isMicActive]);

  const updateAudio = () => {
    if (appState === AppState.ACTIVE && !isBlownOut && isMicActive) {
      const volume = audioService.getVolume();
      
      const floor = 12;
      const mappedIntensity = Math.min(100, Math.max(0, (volume - floor) * 3));
      
      setBlowIntensity(prev => (prev * 0.4) + (mappedIntensity * 0.6));

      // Adjusted logic to make it slightly harder (requires more sustained effort)
      if (volume > 45) {
        blowCounterRef.current += 1.2; // Slower increment than before
      } else if (volume > 25) {
        blowCounterRef.current += 0.3; 
      } else {
        blowCounterRef.current = Math.max(0, blowCounterRef.current - 1.0); // Faster drain if stop blowing
      }

      // Target increased to 25 from 15 for a few extra seconds of "effort"
      if (blowCounterRef.current > 25) {
        setIsBlownOut(true);
        setAppState(AppState.CELEBRATION);
        audioService.stopListening();
      }
    } else {
      setBlowIntensity(0);
    }
    requestRef.current = requestAnimationFrame(updateAudio);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(updateAudio);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [appState, isBlownOut, isMicActive]);

  const reset = () => {
    setIsBlownOut(false);
    setAppState(AppState.ACTIVE);
    setBlowIntensity(0);
    blowCounterRef.current = 0;
    startListening();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-[#020202]">
      {/* Celebration Effect */}
      {isBlownOut && <Confetti />}

      {/* Dynamic Ambient Light */}
      <div className="fixed inset-0 pointer-events-none">
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full transition-opacity duration-1500 ${isBlownOut ? 'opacity-0' : 'opacity-100'}`}>
          <div className="absolute inset-0 bg-red-950/20 rounded-full blur-[180px]"></div>
        </div>
      </div>

      <main className="z-10 w-full flex flex-col items-center justify-center h-full">
        {!isBlownOut ? (
          <div className="flex flex-col items-center animate-in fade-in duration-1000">
            {!isMicActive && (
              <div className="absolute top-12 text-center">
                <p className="text-gray-600 text-[10px] uppercase tracking-[0.5em] animate-pulse">
                  Tap to enable mic & blow
                </p>
              </div>
            )}
            
            <Candle intensity={blowIntensity} isBlownOut={isBlownOut} />
            
            <div className="text-center mt-6">
              <p className="text-gray-400 font-serif italic text-lg animate-pulse">
                Blow the Candle Yen!
              </p>
            </div>

            {/* Visual feedback of blowout progress */}
            <div className="h-1 mt-6 w-24 bg-gray-900/60 rounded-full overflow-hidden border border-white/5">
               {isMicActive && blowCounterRef.current > 0.5 && (
                 <div 
                  className="h-full bg-gradient-to-r from-orange-600 to-yellow-400 transition-all duration-150" 
                  style={{ width: `${Math.min(100, (blowCounterRef.current / 25) * 100)}%` }}
                 />
               )}
            </div>
          </div>
        ) : (
          <div className="w-full max-w-3xl flex flex-col items-center">
            <BirthdayMessage />
            
            <div className="mt-20 flex justify-center">
              <button
                onClick={reset}
                className="text-gray-700 hover:text-gray-300 text-[10px] uppercase tracking-[0.3em] transition-all flex items-center gap-3 group px-6 py-2.5 border border-white/5 rounded-full hover:bg-white/5 backdrop-blur-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 group-hover:rotate-180 transition-transform duration-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Relight Candle
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Background Starscape */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-10">
        {[...Array(60)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 1.2 + 'px',
              height: Math.random() * 1.2 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animation: `blink ${Math.random() * 5 + 4}s infinite ${Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.8; }
        }
      `}</style>
    </div>
  );
};

export default App;
