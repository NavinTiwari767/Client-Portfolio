import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Shield, ArrowDown, Database, Cpu, Layout } from 'lucide-react';

const Hero = ({ onExplore }) => {
  const [typingText, setTypingText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const phrases = [
    "MERN Stack Developer",
    "Building Modern Web Experiences",
    "NIST CS B.Tech Undergraduate",
    "Crafting Futuristic Interfaces"
  ];

  // Cycling Typing Effect Loop
  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    let timer;

    if (isDeleting) {
      // Deleting characters
      timer = setTimeout(() => {
        setTypingText(currentPhrase.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
      }, 50);
    } else {
      // Adding characters
      timer = setTimeout(() => {
        setTypingText(currentPhrase.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
      }, 100);
    }

    // Handle full phrase typed
    if (!isDeleting && charIndex === currentPhrase.length) {
      timer = setTimeout(() => setIsDeleting(true), 1500); // Wait before delete
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setPhraseIndex(prev => (prev + 1) % phrases.length);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, phraseIndex]);

  return (
    <section 
      id="home"
      className="min-h-screen relative flex items-center justify-center pt-24 pb-12 overflow-hidden px-6"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Column: Decryption Bio */}
        <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyber-pink/10 border border-cyber-pink/30 text-xs font-mono text-cyber-pink tracking-widest uppercase w-fit animate-pulse shadow-[0_0_15px_rgba(255,0,127,0.15)]">
            <Shield size={12} />
            <span>Cyber Security Clearance: ACTIVE</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl font-display font-black tracking-tight dark:text-white text-slate-900 leading-tight">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-pink glitch-text select-text" data-text="Ritika">Ritika</span> <span className="inline-block animate-bounce">👩‍💻</span>
            </h1>
            
            <div className="h-10 sm:h-12 flex items-center font-mono text-lg sm:text-2xl dark:text-cyber-cyan text-cyber-purple">
              <span className="text-cyber-pink mr-2">&gt;_</span>
              <span className="font-semibold text-shadow-cyan">{typingText}</span>
              <span className="w-2 h-6 dark:bg-cyber-cyan bg-cyber-purple ml-1 animate-pulse"></span>
            </div>
          </div>

          <p className="dark:text-gray-400 text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
            Specializing in engineering high-fidelity web ecosystems utilizing the **MERN Stack** (MongoDB, Express, React, Node). Pursuing B.Tech at NIST University with deep focus on beautiful interactive mechanics, responsive security structures, and futuristic aesthetics.
          </p>

          {/* Interactive cyber buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              onClick={() => onExplore('about')}
              className="cyber-btn flex items-center gap-2"
            >
              <Terminal size={14} />
              <span>[ ACCESS_CORE ]</span>
            </button>
            
            <button 
              onClick={() => onExplore('contact')}
              className="cyber-btn-pink flex items-center gap-2"
            >
              <Shield size={14} />
              <span>[ SECURE_UPLINK ]</span>
            </button>
          </div>
        </div>

        {/* Right Column: Holographic Terminal Box */}
        <div className="lg:col-span-5 relative w-full h-[400px] flex items-center justify-center">
          
          {/* Pulsing visual circles */}
          <div className="absolute w-[350px] h-[350px] border dark:border-cyber-cyan/15 border-cyber-purple/15 rounded-full animate-spin [animation-duration:15s]"></div>
          <div className="absolute w-[300px] h-[300px] border border-dashed dark:border-cyber-pink/15 border-cyber-pink/20 rounded-full animate-spin [animation-duration:8s] reverse"></div>
          
          {/* Glassmorphic Cyber Terminal card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-[420px] rounded-2xl border dark:border-cyber-cyan/35 border-cyber-purple/20 bg-black/60 backdrop-blur-md shadow-[0_0_40px_rgba(0,240,255,0.15)] overflow-hidden font-mono text-[10px] leading-relaxed relative"
          >
            {/* Holographic glowing side bars */}
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-cyber-cyan to-cyber-pink"></div>
            
            {/* Scanning line indicator */}
            <div className="absolute left-0 right-0 h-0.5 bg-cyber-pink/55 shadow-[0_0_10px_#ff007f] hologram-scanner"></div>

            {/* Terminal Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-cyber-cyan/20 bg-black/40">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-cyber-pink"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-cyber-purple"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-cyber-cyan"></span>
              </div>
              <span className="text-[9px] uppercase tracking-wider text-cyber-cyan/60">ritika_OS // console.bat</span>
            </div>

            {/* Code Body */}
            <div className="p-5 text-gray-300 space-y-3 overflow-y-auto max-h-[300px]">
              <div>
                <span className="text-cyber-pink">const</span> <span className="text-purple-400">developer</span> = &#123;
                <div className="pl-4">
                  name: <span className="text-cyber-cyan">"Ritika"</span>,
                  status: <span className="text-cyber-pink">"Active_Coding"</span>,
                  university: <span className="text-cyber-cyan">"NIST University"</span>,
                  degree: <span className="text-cyber-cyan">"B.Tech in Computer Science"</span>,
                  graduating: <span className="text-cyber-cyan">"2026"</span>
                </div>
                &#125;;
              </div>

              <div>
                <span className="text-cyber-pink">const</span> <span className="text-purple-400">coreStack</span> = [
                <div className="pl-4">
                  <span className="text-cyber-pink">"MongoDB"</span>, <span className="text-cyber-pink">"Express"</span>, 
                  <span className="text-cyber-pink">"React"</span>, <span className="text-cyber-pink">"Node"</span>,
                  <span className="text-cyber-pink">"NextJS"</span>, <span className="text-cyber-pink">"TailwindCSS"</span>
                </div>
                ];
              </div>

              <div className="pt-2 border-t border-cyber-cyan/15 text-[9px] text-cyber-cyan/50">
                // SYSTEM LOG DIAGNOSTICS:
                <div className="text-cyber-pink animate-pulse mt-1">&gt; MERN Engine: ONLINE // 100% functional</div>
                <div className="text-cyber-cyan animate-pulse">&gt; UI Subsystem: CYBERPUNK_DECK active</div>
              </div>
            </div>
          </motion.div>

          {/* Floating tech nodes */}
          <div className="absolute top-2 right-4 w-8 h-8 rounded-lg bg-cyber-pink/10 border border-cyber-pink/20 flex items-center justify-center text-cyber-pink animate-float">
            <Database size={16} />
          </div>
          <div className="absolute bottom-4 left-6 w-10 h-10 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/20 flex items-center justify-center text-cyber-cyan animate-float" style={{animationDelay: '1.5s'}}>
            <Cpu size={20} />
          </div>
        </div>
      </div>

      {/* Floating scroll down arrow indicator */}
      <div 
        onClick={() => onExplore('about')}
        className="absolute bottom-6 flex flex-col items-center gap-1.5 cursor-pointer dark:text-gray-500 text-slate-500 hover:dark:text-cyber-cyan hover:text-cyber-purple transition-colors"
      >
        <span className="font-mono text-[9px] tracking-widest uppercase">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
