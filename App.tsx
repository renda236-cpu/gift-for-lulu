import React, { useState, useEffect, useRef, useCallback } from 'react';
import { IntroModal } from './components/IntroModal';
import { MessageCard } from './components/MessageCard';
import { MESSAGES, HEADER_COLORS } from './constants';
import { Heart } from 'lucide-react';

interface WindowItem {
  id: number;
  text: string;
  x: number;
  y: number;
  rotation: number;
  headerColor: string;
  zIndex: number;
}

const App: React.FC = () => {
  const [started, setStarted] = useState(false);
  const [windows, setWindows] = useState<WindowItem[]>([]);
  const [showFooter, setShowFooter] = useState(false);
  
  // Refs to manage interval and layout without triggering re-renders for calculation
  const containerRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);
  const maxZIndex = useRef(10);
  const audioRef = useRef<HTMLAudioElement>(null);

  const getRandomPosition = () => {
    // Safety buffer to keep windows mostly on screen
    const width = window.innerWidth;
    const height = window.innerHeight;
    const cardWidth = 256; // approximate w-64
    const cardHeight = 120; // approximate height
    
    // Allow slight overflow for aesthetic "piling" look
    const x = Math.random() * (width - 40) - (width < 400 ? 20 : 0); 
    const y = Math.random() * (height - 150) + 50; // Start a bit down from top

    // Constrain X to prevent horizontal scrolling if possible, but allow messy look
    const safeX = Math.max(-20, Math.min(x, width - cardWidth + 20));
    
    return { x: safeX, y };
  };

  const addWindow = useCallback(() => {
    const text = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
    const color = HEADER_COLORS[Math.floor(Math.random() * HEADER_COLORS.length)];
    const { x, y } = getRandomPosition();
    const rotation = Math.random() * 10 - 5; // -5 to 5 degrees

    const newWindow: WindowItem = {
      id: nextId.current++,
      text,
      x,
      y,
      rotation,
      headerColor: color,
      zIndex: maxZIndex.current++,
    };

    setWindows((prev) => {
      // Keep performance check: remove old ones if too many
      if (prev.length > 40) {
        return [...prev.slice(1), newWindow];
      }
      return [...prev, newWindow];
    });
  }, []);

  const handleStart = () => {
    setStarted(true);
    
    // Play audio from the beginning
    if (audioRef.current) {
      // Reset to start (just in case)
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(e => {
        console.warn("Autoplay prevented or failed:", e);
      });
    }
  };

  useEffect(() => {
    if (!started) return;

    let intervalId: ReturnType<typeof setInterval>;
    let count = 0;
    
    // Initial burst
    const initialBurst = setInterval(() => {
      addWindow();
      count++;
      if (count > 5) {
        clearInterval(initialBurst);
      }
    }, 200);

    // Continuous flow
    const startFlow = () => {
      intervalId = setInterval(() => {
        addWindow();
        // Occasionally add a second one for "chaos"
        if (Math.random() > 0.7) addWindow();
      }, 800);
    };

    // Delay the main flow slightly after burst
    setTimeout(startFlow, 1000);

    // Show footer after a few seconds
    setTimeout(() => setShowFooter(true), 4000);

    return () => {
      clearInterval(intervalId);
      clearInterval(initialBurst);
    };
  }, [started, addWindow]);

  return (
    <div 
      ref={containerRef}
      className={`relative min-h-screen w-full overflow-hidden transition-colors duration-1000 ${
        started ? 'bg-blue-50' : 'bg-gray-100'
      }`}
    >
      {/* 
         Audio Element 
         Using multiple <source> tags is the most robust way to handle path resolution.
         1. /Flows.mp3 : Standard for public folder in React/Vite (served at root)
         2. Flows.mp3 : Relative path fallback
         3. /public/Flows.mp3 : Fallback for some static servers
      */}
      <audio 
        ref={audioRef} 
        id="bg-music"
        loop 
        className="hidden"
      >
        <source src="/Flows.mp3" type="audio/mpeg" />
        <source src="Flows.mp3" type="audio/mpeg" />
        <source src="/public/Flows.mp3" type="audio/mpeg" />
      </audio>

      {/* Header Bar - Always visible but styled nicely */}
      <div className="fixed top-0 left-0 right-0 h-12 bg-white/80 backdrop-blur-md shadow-sm z-[9999] flex items-center justify-center border-b border-gray-200">
        <h1 className="text-gray-800 font-bold text-lg flex items-center gap-2">
          {started && <Heart className="w-5 h-5 text-red-500 animate-pulse fill-red-500" />}
          给璐璐的礼物🏡
        </h1>
      </div>

      {/* Intro Modal */}
      {!started && <IntroModal onConfirm={handleStart} />}

      {/* Waterfall Area */}
      <div className="relative w-full h-full pt-16 pb-20">
        {windows.map((win) => (
          <MessageCard key={win.id} {...win} />
        ))}
      </div>

      {/* Bottom Actions (appears later) */}
      <div 
        className={`fixed bottom-8 right-6 z-[10000] flex flex-col gap-3 transition-all duration-700 transform ${
          showFooter ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <button 
          onClick={addWindow}
          className="bg-white text-gray-700 px-6 py-3 rounded-full shadow-lg font-bold active:scale-95 transition-transform border border-gray-200"
        >
          更多 ❤️
        </button>
      </div>
      
    </div>
  );
};

export default App;