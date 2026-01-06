import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import FOG from 'vanta/dist/vanta.fog.min';
import { Flame, Code2, Terminal } from 'lucide-react';

function App() {
  const [vantaEffect, setVantaEffect] = useState(null);
  const vantaRef = useRef(null);

  useEffect(() => {
    // Initialize Vanta Fog
    if (!vantaEffect && vantaRef.current) {
      setVantaEffect(
        FOG({
          el: vantaRef.current,
          THREE: THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.00,
          minWidth: 200.00,
          // Cyberpunk Color Palette
          highlightColor: 0x8b5cf6, // Neon Purple
          midtoneColor: 0x0f172a,   // Deep Slate
          lowlightColor: 0x050505,  // Darkest Black
          baseColor: 0x050505,
          blurFactor: 0.60,
          speed: 1.50,
        })
      );
    }

    // Cleanup on unmount
    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect]);

  return (
    <div className="relative min-h-screen w-full bg-[#050505] text-white font-mono overflow-x-hidden">
      
      {/* LAYER 1: The Vanta Animation */}
      <div 
        ref={vantaRef} 
        className="fixed inset-0 z-0" 
      />

      {/* LAYER 2: The Glassmorphism Blur Layer 
          This blurs the background and adds a slight vignette 
      */}
      <div className="fixed inset-0 z-[5] backdrop-blur-[80px] bg-black/30 bg-gradient-to-b from-transparent via-transparent to-black" />

      {/* LAYER 3: The UI Content */}
      <div className="relative z-10 flex flex-col items-center justify-start min-h-screen p-6 md:p-20">
        
        {/* Header Section */}
        <header className="flex flex-col items-center space-y-4 mb-16 animate-[fadeIn_1s_ease-out]">
          <div className="p-3 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md shadow-2xl">
            <Flame className="text-orange-500 animate-pulse" size={40} />
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-gray-500">
            ROAST MY CODE
          </h1>
          <p className="text-gray-400 tracking-widest text-xs uppercase bg-black/40 px-4 py-1 rounded-full border border-white/5">
            System V.1 // Aesthetics Initialized
          </p>
        </header>

        {/* Placeholder Layout for Future Logic */}
        <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 opacity-80">
          
          {/* Left Side: Mock Editor */}
          <div className="h-[400px] bg-black/40 rounded-2xl border border-white/10 backdrop-blur-md flex flex-col overflow-hidden">
            <div className="h-10 bg-white/5 flex items-center px-4 gap-2 border-b border-white/5">
              <Code2 size={16} className="text-purple-400" />
              <span className="text-[10px] uppercase text-gray-500">source_input.js</span>
            </div>
            <div className="flex-1 flex items-center justify-center text-gray-600 text-sm italic">
              // Future code input area...
            </div>
          </div>

          {/* Right Side: Mock Terminal */}
          <div className="h-[400px] bg-black/60 rounded-2xl border border-white/10 backdrop-blur-xl flex flex-col overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <div className="h-10 bg-white/5 flex items-center px-4 gap-2 border-b border-white/5">
              <Terminal size={16} className="text-green-400" />
              <span className="text-[10px] uppercase text-gray-500">terminal_output</span>
            </div>
            <div className="flex-1 p-6 text-green-500/50 text-xs leading-relaxed">
              <p>[SYSTEM]: Awaiting user input...</p>
              <p>[STATUS]: Background animation loaded successfully.</p>
              <p>[STATUS]: Blur layer applied at 80px.</p>
              <p className="animate-pulse">_</p>
            </div>
          </div>

        </main>

        {/* Footer info */}
        <footer className="mt-20 text-gray-600 text-[10px] uppercase tracking-[0.2em]">
          Powered by React + Vanta.js + Coffee
        </footer>
      </div>
    </div>
  );
}

export default App;