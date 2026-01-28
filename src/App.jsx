import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import FOG from 'vanta/dist/vanta.fog.min';
import { Flame, Code2, Terminal } from 'lucide-react';

function App() {
  const [vantaEffect, setVantaEffect] = useState(null);
  const vantaRef = useRef(null);
  const [roastMessage , getMessage] = useState('');
  const [roastTarget , getTarget] = useState('');
  const [isAnalyzing , changeAnalyzing] = useState(false);
const ROAST_DATABASE = {
  var: [
    { value: 0, message: "Using 'var' in 2026? What is this, a museum?", target: "Pointing to: Outdated variable declaration (Scope issues)." },
    { value: 1, message: "A 'var' declaration? I smelled the mothballs from here.", target: "Pointing to: ES5 syntax in a modern project." },
    { value: 2, message: "Scope? Never heard of her. - You, probably.", target: "Pointing to: Functional vs Block scoping confusion." },
    { value: 3, message: "Your code is so vintage, it should come with a floppy disk.", target: "Pointing to: Lack of let/const usage." },
    { value: 4, message: "The 90s called, they want their 'var' back.", target: "Pointing to: Deprecated coding standards." },
    { value: 5, message: "Hoisting is not a personality trait, stop relying on it.", target: "Pointing to: Unexpected behavior with var hoisting." },
    { value: 6, message: "I bet you still use 'float: left' for layouts too, don't you?", target: "Pointing to: Ancient development habits." },
    { value: 7, message: "Global scope pollution is your middle name. Wasn't that a good one", target: "Pointing to: Risk of overwriting window properties." },
    { value: 8, message: "This 'var' is leaking more than a cheap faucet. Do better", target: "Pointing to: Variable leakage outside of intended blocks." },
    { value: 9, message: "You’re coding like it’s 2014. Update your brain.js.", target: "Pointing to: Failure to adopt ES6+ standards." }
  ],
  console: [
    { value: 0, message: "Leaving console logs in production? Groundbreaking.", target: "Pointing to: Debugging leftovers." },
    { value: 1, message: "We get it, you know how to debug. Now delete them.", target: "Pointing to: Visual clutter in the terminal." },
    { value: 2, message: "Is this an app or a diary of your failures?", target: "Pointing to: Excessive logging." },
    { value: 3, message: "Your terminal looks like a CVS receipt.", target: "Pointing to: Too many print statements." },
    { value: 4, message: "Clean up your trash. Delete the logs.", target: "Pointing to: Unprofessional code hygiene." },
    { value: 5, message: "Console.log('here')? Very creative. Real peak engineering.", target: "Pointing to: Lazy debugging markers." },
    { value: 6, message: "Your console is screaming for mercy.", target: "Pointing to: Performance overhead of excessive logging." },
    { value: 7, message: "Is this a chat room? Why are you talking to the terminal so much?", target: "Pointing to: Unnecessary stdout noise."},
    { value: 8, message: "I hope you like reading novels, because that's what your logs are.", target: "Pointing to: Log-heavy execution flow." },
    { value: 9, message: "Logging sensitive data? Why not just tweet the user's password? haha", target: "Pointing to: Security risks of production logging."}
  ],
  loop: [
    { value: 0, message: "A while(true) loop? Are you trying to melt the user's CPU?", target: "Pointing to: Potential infinite loop risk." },
    { value: 1, message: "Nested loops? O(n^2) called, it wants its efficiency back.", target: "Pointing to: Poor algorithmic complexity." },
    { value: 2, message: "I've seen faster snails than this loop logic.", target: "Pointing to: Iteration overhead." },
    { value: 3, message: "Why loop 100 times when you could just... not?", target: "Pointing to: Redundant iterations." },
    { value: 4, message: "This loop has more baggage than an international airport.", target: "Pointing to: Heavy logic inside iteration blocks." },
    { value: 5, message: "Breaking out of a loop using 'throw'? You monster.", target: "Pointing to: Anti-pattern for control flow." },
    { value: 6, message: "Your exit condition is more confusing than a Christopher Nolan movie.", target: "Pointing to: Complex loop termination logic." },
    { value: 7, message: "Another for-loop? Ever heard of .map() or .filter()?", target: "Pointing to: Imperative vs Declarative style." },
    { value: 8, message: "This loop is so long, I finished a coffee waiting for it.", target: "Pointing to: Long-running synchronous blocks." },
    { value: 9, message: "Recursive loops without a base case? Enjoy the Stack Overflow.", target: "Pointing to: Missing recursion exit." }
  ],
  default: [
    { value: 0, message: "This code is so mid, even AI is bored looking at it. So work on it", target: "Pointing to: Lack of complexity or creativity." },
    { value: 1, message: "Did you write this with your eyes closed? Shame Shame ", target: "Pointing to: General structural messiness." },
    { value: 2, message: "Your logic is like a circle: it has no point. Try harder", target: "Pointing to: Redundant or circular logic." },
    { value: 3, message: "This code looks like a bowl of spaghetti that was left in the rain.", target: "Pointing to: Poor indentation and structure." },
    { value: 4, message: "I’ve seen better architecture in a gingerbread house.", target: "Pointing to: Lack of modularity or design patterns." },
    { value: 5, message: "If frustration was a programming language, it would look like this.", target: "Pointing to: Obfuscated or confusing logic." },
    { value: 6, message: "Copy-pasting from StackOverflow is an art, and you are a finger-painter.", target: "Pointing to: Incoherent, mismatched code snippets." },
    { value: 7, message: "You should rename your main function to 'disaster()'.", target: "Pointing to: Low code quality/readability." },
    { value: 8, message: "I’ve seen more efficient logic in a Rube Goldberg machine.", target: "Pointing to: Over-complicating simple tasks." },
    { value: 9, message: "Even the compiler is judging you right now.", target: "Pointing to: Syntactic 'weirdness' or poor style." }
  ]
};
const triggerRoast=()=>{
  if (!code.trim()) {
    getMessage("[ERROR]: No code found. I can't roast ghosts.");
    return; 
  }
  changeAnalyzing(true);
  setTimeout(() => {
    let container = "default";
 
 
  if((code.includes("for"))||(code.includes("while"))||(code.includes("map"))){
     container = "loop";
  }
  else if(code.includes("console.log")){
    container = "console";
  }
  else if(code.includes("var ")){
    container ="var";
  }
  let key = Math.floor(Math.random()*10);
  const result = ROAST_DATABASE[container].find(item=> item.value == key);
  getMessage(result.message);
  getTarget(result.target);

    
    changeAnalyzing(false); // Step 3: Unlock the UI
  }, 1000);
};


const [code, addcode]=useState('')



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
        <main className=" w-full max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-8 opacity-80">
          
          {/* Left Side: Mock Editor */}
          <div className=" h-[400px] bg-black/40 rounded-2xl border border-white/10 backdrop-blur-md flex flex-col overflow-hidden">
            <div className="h-10 bg-white/5 flex items-center px-4 gap-2 border-b border-white/5">
              <Code2 size={16} className="text-purple-400" />
              <span className="text-[10px] uppercase text-gray-500">source_input.js</span>
         </div>
            <textarea 
              value={code}
              onChange={(e) => addcode(e.target.value)} 
              placeholder="Enter the CODE YOU ARE PROUD OF!!" 
              className="flex-1 bg-transparent p-5 text-purple-200 outline-none resize-none placeholder:text-gray-600 font-mono text-sm placeholder:text-[18px]"
            />
          </div>
          {/* Right Side: Mock Terminal */}
          <div className="h-[400px] bg-black/60 rounded-2xl border border-white/10 backdrop-blur-xl flex flex-col overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <div className="h-10 bg-white/5 flex items-center px-4 gap-2 border-b border-white/5">
              <Terminal size={16} className="text-green-400" />
              <span className="text-[10px] uppercase text-gray-500">terminal_output</span>
            </div>
           <div className="flex-1 p-6 text-green-500 text-xs leading-relaxed overflow-y-auto">
              {roastMessage ? (
                <>
                  <p className="mb-2 text-[18px]"><span className="opacity-50">[SYSTEM]:</span> {roastMessage}</p>
                  <p className="text-gray-500 italic uppercase text-[18px] border-l border-white/10 pl-2 ">{roastTarget}</p>
                </>
              ) : (
                <p className='text-[18px]'>[SYSTEM]: Awaiting user input...</p>
              )}
              <p className="animate-pulse text-green-500 mt-2">_</p>
            </div>
          </div>
          <div className="flex flex-col justify-start space-y-4 p-4">
    <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-gray-500">
      ABOUT
    </h2>
    <div className="p-4 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
      <p className="text-gray-300 leading-relaxed text-sm font-sans italic text-[20px]">
        Roast My Code is just a simple web application created for fun; it just gives sarcastic remarks. Don't take it personally, have fun!
      </p>
    </div>
  </div>
           <div className="lg:col-span-2 text-center">
            <button 
              onClick={triggerRoast}
              disabled={isAnalyzing}
              className={`relative z-10 mt-6 px-12 py-4 rounded-full font-bold transition-all duration-300 transform active:scale-90
                ${isAnalyzing 
                  ? "bg-gray-800 text-gray-500 cursor-wait shadow-none" 
                  : "bg-purple-600 hover:bg-purple-500 text-white shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                }`}
            >
              {isAnalyzing ? "ANALYZING CRAP..." : "BURN IT NOW"}
            </button>
           </div>
          
        </main>

        {/* Footer info */}
        <footer className="mt-20 text-gray-600 text-[11px] uppercase tracking-[0.2em]">
          Powered by React + Vanta.js + Coffee
        </footer>
      </div>
    </div>
  );
}

export default App;