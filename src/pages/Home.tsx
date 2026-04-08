import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const Typewriter = ({ text, speed = 40, delay = 0, start = true, onComplete, className = "", cursorClassName, showCursor, renderText }: any) => {
  const [displayed, setDisplayed] = useState('');
  
  useEffect(() => {
    if (!start) return;
    
    let i = 0;
    let interval: any;
    const timeout = setTimeout(() => {
      const isMobile = window.innerWidth < 768;
      const actualSpeed = isMobile ? speed * 0.6 : speed; 
      
      interval = setInterval(() => {
        setDisplayed(text.slice(0, i + 1));
        i++;
        if (i >= text.length) {
          clearInterval(interval);
          if (onComplete) onComplete();
        }
      }, actualSpeed);
    }, delay);
    return () => { clearTimeout(timeout); clearInterval(interval); };
  }, [text, speed, delay, start]);

  return (
    <div className={`relative inline-block w-full ${className}`}>
      <span className="opacity-0 pointer-events-none select-none">
        {renderText ? renderText(text) : text}
      </span>
      <span className="absolute top-0 left-0 w-full h-full text-inherit">
        {start ? (renderText ? renderText(displayed) : displayed) : ''}
        {showCursor && start && (
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
            className={`inline-block align-middle ${cursorClassName}`}
          />
        )}
      </span>
    </div>
  );
};

export default function Home() {
  const [headlineDone, setHeadlineDone] = useState(false);

  // Generate frames for the background film strips
  const generateFrames = (colorFrom: string, colorTo: string, label: string) => {
    return [...Array(5)].map((_, i) => (
      <div key={i} className="shrink-0 w-32 h-16 md:w-48 md:h-24 bg-gray-800 rounded-sm relative overflow-hidden border border-gray-700/50 shadow-inner">
        <div className={`absolute inset-0 bg-gradient-to-br ${colorFrom} ${colorTo}`} />
        <div className="absolute inset-0 flex items-center justify-center text-gray-500/50 font-mono text-[10px] md:text-xs font-bold tracking-widest">
          {label} {i + 1}
        </div>
      </div>
    ));
  };

  const frames1 = generateFrames('from-indigo-500/20', 'to-purple-500/20', 'SCENE');
  const frames2 = generateFrames('from-purple-500/20', 'to-pink-500/20', 'B-ROLL');
  const frames3 = generateFrames('from-blue-500/20', 'to-indigo-500/20', 'VFX');

  return (
    <div className="relative w-full min-h-screen bg-[#050505] overflow-hidden flex items-center font-sans pt-24 md:pt-32">
      {/* Background Glows & Reels */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0 perspective-[1000px]">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] md:w-[40%] h-[40%] bg-indigo-600/20 blur-3xl rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] md:w-[40%] h-[40%] bg-purple-600/20 blur-3xl rounded-full" />
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
        
        {/* Background Moving Reels */}
        <motion.div 
          className="absolute top-1/2 left-1/2 w-[200%] h-[150%] flex flex-col gap-4 md:gap-8 justify-center opacity-10 md:opacity-15"
          style={{ transform: 'translate(-50%, -50%) rotate(-10deg) rotateY(5deg) translateZ(-100px)' }}
        >
           {/* Strip 1 */}
           <div className="relative w-full h-20 md:h-32 bg-gray-900/90 border-y-[4px] md:border-y-[8px] border-black shadow-xl overflow-hidden flex items-center backdrop-blur-md">
              <div className="absolute top-[-4px] md:top-[-6px] left-0 w-full flex justify-around px-1 z-10">
                {[...Array(20)].map((_, j) => <div key={j} className="w-1.5 h-1 md:w-2 md:h-1.5 bg-[#050505] rounded-sm shadow-[inset_0_0_2px_rgba(0,0,0,1)]" />)}
              </div>
              <div className="absolute bottom-[-4px] md:bottom-[-6px] left-0 w-full flex justify-around px-1 z-10">
                {[...Array(20)].map((_, j) => <div key={j} className="w-1.5 h-1 md:w-2 md:h-1.5 bg-[#050505] rounded-sm shadow-[inset_0_0_2px_rgba(0,0,0,1)]" />)}
              </div>
              <motion.div 
                animate={{ x: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
                className="flex gap-2 px-2 w-max"
              >
                {frames1}{frames1}{frames1}{frames1}
              </motion.div>
           </div>

           {/* Strip 2 (Reverse) */}
           <div className="relative w-full h-20 md:h-32 bg-gray-900/90 border-y-[4px] md:border-y-[8px] border-black shadow-xl overflow-hidden flex items-center backdrop-blur-md ml-16 md:ml-32">
              <div className="absolute top-[-4px] md:top-[-6px] left-0 w-full flex justify-around px-1 z-10">
                {[...Array(20)].map((_, j) => <div key={j} className="w-1.5 h-1 md:w-2 md:h-1.5 bg-[#050505] rounded-sm shadow-[inset_0_0_2px_rgba(0,0,0,1)]" />)}
              </div>
              <div className="absolute bottom-[-4px] md:bottom-[-6px] left-0 w-full flex justify-around px-1 z-10">
                {[...Array(20)].map((_, j) => <div key={j} className="w-1.5 h-1 md:w-2 md:h-1.5 bg-[#050505] rounded-sm shadow-[inset_0_0_2px_rgba(0,0,0,1)]" />)}
              </div>
              <motion.div 
                animate={{ x: ["-50%", "0%"] }}
                transition={{ repeat: Infinity, duration: 50, ease: "linear" }}
                className="flex gap-2 px-2 w-max"
              >
                {frames2}{frames2}{frames2}{frames2}
              </motion.div>
           </div>

           {/* Strip 3 */}
           <div className="relative w-full h-20 md:h-32 bg-gray-900/90 border-y-[4px] md:border-y-[8px] border-black shadow-xl overflow-hidden flex items-center backdrop-blur-md -ml-8 md:-ml-16">
              <div className="absolute top-[-4px] md:top-[-6px] left-0 w-full flex justify-around px-1 z-10">
                {[...Array(20)].map((_, j) => <div key={j} className="w-1.5 h-1 md:w-2 md:h-1.5 bg-[#050505] rounded-sm shadow-[inset_0_0_2px_rgba(0,0,0,1)]" />)}
              </div>
              <div className="absolute bottom-[-4px] md:bottom-[-6px] left-0 w-full flex justify-around px-1 z-10">
                {[...Array(20)].map((_, j) => <div key={j} className="w-1.5 h-1 md:w-2 md:h-1.5 bg-[#050505] rounded-sm shadow-[inset_0_0_2px_rgba(0,0,0,1)]" />)}
              </div>
              <motion.div 
                animate={{ x: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, duration: 45, ease: "linear" }}
                className="flex gap-2 px-2 w-max"
              >
                {frames3}{frames3}{frames3}{frames3}
              </motion.div>
           </div>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center relative z-10 pt-16 lg:pt-0 pb-20 lg:pb-0">
        
        {/* Left Side: Text Content */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left z-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tighter text-white leading-tight mb-4 lg:mb-6 drop-shadow-lg">
              <Typewriter 
                text="We Don’t Just Edit. We Make People Watch."
                speed={45}
                delay={300}
                onComplete={() => setHeadlineDone(true)}
                showCursor={!headlineDone}
                cursorClassName="w-[0.08em] h-[0.9em] bg-indigo-500 ml-2 -translate-y-[5%]"
                renderText={(str: string) => {
                  if (str.includes("We Make People Watch.")) {
                    return <>{str.replace("We Make People Watch.", "")}<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">We Make People Watch.</span></>;
                  } else if (str.includes("We Make")) {
                    const idx = str.indexOf("We Make");
                    return <>{str.slice(0, idx)}<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">{str.slice(idx)}</span></>;
                  }
                  return str;
                }}
              />
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-gray-400 text-base md:text-lg lg:text-xl mb-8 lg:mb-10 max-w-lg leading-relaxed w-full"
          >
            <Typewriter 
              text="High-retention videos, scroll-stopping thumbnails, and ideas that grow your channel."
              speed={30}
              delay={100}
              start={headlineDone}
              showCursor={true}
              cursorClassName="w-[0.08em] h-[0.9em] bg-gray-400 ml-1 -translate-y-[5%]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-wrap justify-center lg:justify-start gap-4 w-full sm:w-auto"
          >
            <motion.div whileHover={{ scale: 1.03 }} className="relative group rounded-full p-[2px] w-full sm:w-auto">
              <div className="absolute inset-0 bg-gradient-border animate-gradient-shift rounded-full blur-sm opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 bg-gradient-border animate-gradient-shift rounded-full" />
              <Link 
                to="/portfolio" 
                className="relative block bg-[#050505] text-white px-8 py-3 md:py-4 rounded-full font-bold text-center transition-colors font-display tracking-wide"
              >
                View Work
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.03 }} className="relative group rounded-full p-[2px] w-full sm:w-auto">
              <div className="absolute inset-0 bg-gradient-border animate-gradient-shift rounded-full blur-sm opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 bg-gradient-border animate-gradient-shift rounded-full" />
              <Link 
                to="/hire-us" 
                className="relative block bg-[#050505] text-white px-8 py-3 md:py-4 rounded-full font-bold text-center transition-colors font-display tracking-wide"
              >
                Hire Us
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Side: Animated Visual (Premium Editing Screen) */}
        <div className="relative h-[300px] md:h-[400px] lg:h-[500px] w-full flex items-center justify-center perspective-[1200px] z-10 mt-12 lg:mt-0">
          {/* Background Glow for the screen */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-indigo-600/20 blur-[80px] rounded-full pointer-events-none z-0" />
          
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            className="relative w-full max-w-[550px] aspect-[16/10] rounded-xl border border-gray-700/50 bg-[#0a0a0a] shadow-2xl overflow-hidden flex flex-col z-10"
            style={{ transform: 'rotateY(-10deg) rotateX(5deg)' }}
          >
            {/* Top Bar */}
            <div className="h-8 bg-gray-900 border-b border-gray-800 flex items-center px-4 gap-2 shrink-0">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <div className="ml-4 text-[10px] font-mono text-gray-500 tracking-widest">TRIAD_PROJECT_V1.prproj</div>
            </div>

            {/* Preview Area */}
            <div className="flex-1 p-4 flex flex-col gap-4">
              <div className="w-full flex-1 bg-gray-800/30 rounded-lg border border-gray-700/50 relative overflow-hidden flex items-center justify-center shadow-inner">
                {/* Cinematic gradient or image */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-purple-600/20" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-30 mix-blend-overlay" />
                
                {/* Play Button Overlay */}
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center z-10 bg-black/40 backdrop-blur-sm shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                  <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1" />
                </div>
                
                {/* Safe Margins */}
                <div className="absolute inset-4 border border-white/10 border-dashed pointer-events-none" />
              </div>

              {/* Timeline Area */}
              <div className="h-28 bg-gray-900/80 rounded-lg border border-gray-800 relative overflow-hidden flex flex-col justify-center gap-2 px-2 shadow-inner">
                {/* Playhead */}
                <motion.div 
                  animate={{ x: [0, 400, 0] }} 
                  transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                  className="absolute top-0 bottom-0 left-4 w-[1px] bg-red-500 z-20 shadow-[0_0_5px_rgba(239,68,68,0.8)]"
                >
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[6px] border-t-red-500" />
                </motion.div>

                {/* Tracks */}
                <motion.div 
                  animate={{ x: [0, -150] }}
                  transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                  className="flex flex-col gap-2 w-[200%] pl-4"
                >
                  {/* Video Track 1 */}
                  <div className="flex gap-2 h-6">
                    <div className="w-32 h-full bg-indigo-500/40 rounded-sm border border-indigo-500/50 flex items-center px-2 overflow-hidden"><div className="w-full h-1 bg-indigo-400/30 rounded-full" /></div>
                    <div className="w-48 h-full bg-purple-500/40 rounded-sm border border-purple-500/50 flex items-center px-2 overflow-hidden"><div className="w-full h-1 bg-purple-400/30 rounded-full" /></div>
                    <div className="w-24 h-full bg-indigo-500/40 rounded-sm border border-indigo-500/50 flex items-center px-2 overflow-hidden"><div className="w-full h-1 bg-indigo-400/30 rounded-full" /></div>
                    <div className="w-64 h-full bg-purple-500/40 rounded-sm border border-purple-500/50 flex items-center px-2 overflow-hidden"><div className="w-full h-1 bg-purple-400/30 rounded-full" /></div>
                  </div>
                  {/* Video Track 2 */}
                  <div className="flex gap-2 h-6">
                    <div className="w-16 h-full bg-transparent" />
                    <div className="w-40 h-full bg-pink-500/30 rounded-sm border border-pink-500/40 flex items-center px-2 overflow-hidden"><div className="w-full h-1 bg-pink-400/30 rounded-full" /></div>
                    <div className="w-32 h-full bg-transparent" />
                    <div className="w-48 h-full bg-pink-500/30 rounded-sm border border-pink-500/40 flex items-center px-2 overflow-hidden"><div className="w-full h-1 bg-pink-400/30 rounded-full" /></div>
                  </div>
                  {/* Audio Track */}
                  <div className="flex gap-2 h-5 mt-1">
                    <div className="w-40 h-full bg-blue-500/20 rounded-sm border border-blue-500/30 flex items-center justify-center overflow-hidden px-1">
                       <div className="w-full h-[2px] bg-blue-400/40 border-y border-blue-400/20 border-dashed" />
                    </div>
                    <div className="w-32 h-full bg-blue-500/20 rounded-sm border border-blue-500/30 flex items-center justify-center overflow-hidden px-1">
                       <div className="w-full h-[2px] bg-blue-400/40 border-y border-blue-400/20 border-dashed" />
                    </div>
                    <div className="w-56 h-full bg-blue-500/20 rounded-sm border border-blue-500/30 flex items-center justify-center overflow-hidden px-1">
                       <div className="w-full h-[2px] bg-blue-400/40 border-y border-blue-400/20 border-dashed" />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
