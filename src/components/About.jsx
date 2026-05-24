import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { translations } from '../translations';
import { Terminal, Shield, Award, Cpu, BookOpen } from 'lucide-react';

// Custom CountUp hook for premium animated counters
const CountUp = ({ to, duration = 1.5 }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const isInView = useInView(elementRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(to);
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    const incrementTime = Math.min(Math.ceil(totalMiliseconds / end), 50);
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, to, duration]);

  return <span ref={elementRef}>{count}</span>;
};

const About = ({ language = 'EN', isDark = true }) => {
  const t = translations[language];
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { label: 'Completed Projects', value: '10', suffix: '+' },
    { label: 'Technical Skills', value: '15', suffix: '+' },
    { label: 'Years of Coding', value: '4', suffix: 'Y' }
  ];

  return (
    <section 
      id="about" 
      className="py-24 relative overflow-hidden px-6"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 border-l-4 border-cyber-cyan pl-6">
          <h2 className="text-3xl sm:text-5xl font-display font-black dark:text-white text-slate-900 tracking-wider uppercase">
            [ <span className="text-cyber-cyan glitch-text" data-text="SYSTEM_DOSSIER">SYSTEM_DOSSIER</span> ]
          </h2>
          <p className="text-cyber-pink text-xs sm:text-sm font-mono tracking-widest uppercase mt-2">
            Ritika // Primary Core Details
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Avatar Hologram Frame */}
          <div className="lg:col-span-4 flex flex-col items-center">
            
            {/* Holographic Glowing Frame */}
            <div className="relative w-64 h-64 mx-auto mb-8 group">
              
              {/* Complex concentric outer laser borders */}
              <div className="absolute inset-0 border-2 dark:border-cyber-cyan/30 border-cyber-purple/20 rounded-2xl group-hover:scale-105 transition-transform duration-300"></div>
              <div className="absolute inset-2 border border-dashed dark:border-cyber-pink/20 border-cyber-pink/30 rounded-xl group-hover:rotate-3 transition-transform duration-500"></div>
              
              {/* Side brackets decorative markup */}
              <div className="absolute -top-1.5 -left-1.5 w-6 h-6 border-t-2 border-l-2 dark:border-cyber-cyan border-cyber-purple"></div>
              <div className="absolute -top-1.5 -right-1.5 w-6 h-6 border-t-2 border-r-2 dark:border-cyber-cyan border-cyber-purple"></div>
              <div className="absolute -bottom-1.5 -left-1.5 w-6 h-6 border-b-2 border-l-2 dark:border-cyber-cyan border-cyber-purple"></div>
              <div className="absolute -bottom-1.5 -right-1.5 w-6 h-6 border-b-2 border-r-2 dark:border-cyber-cyan border-cyber-purple"></div>

              {/* Glowing Scanline */}
              <div className="absolute inset-0 bg-cyber-pink/5 shadow-[0_0_10px_#ff007f] hologram-scanner rounded-2xl"></div>

              {/* Holographic Avatar Graphic Container */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden flex items-center justify-center p-1 dark:bg-black/40 bg-slate-950">
                <svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg" className="w-full h-full rounded-2xl">
                  <defs>
                    <radialGradient id="bgGlow" cx="50%" cy="50%" r="60%">
                      <stop offset="0%" stopColor="#120e24" />
                      <stop offset="100%" stopColor="#030303" />
                    </radialGradient>
                    <radialGradient id="laptopReflect" cx="50%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#00f0ff33" />
                      <stop offset="100%" stopColor="#00f0ff00" />
                    </radialGradient>
                    <radialGradient id="faceShadeCustom" cx="50%" cy="60%" r="50%">
                      <stop offset="0%" stopColor="#d29e74" />
                      <stop offset="100%" stopColor="#b47444" />
                    </radialGradient>
                    <filter id="neonCyan" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="1.5" result="blur"/>
                      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                  </defs>

                  <rect width="100" height="110" fill="url(#bgGlow)"/>

                  {/* Laser circuitry backdrop lines */}
                  <line x1="10" y1="20" x2="40" y2="20" stroke="#ff007f" strokeWidth="0.5" opacity="0.3"/>
                  <line x1="40" y1="20" x2="50" y2="30" stroke="#ff007f" strokeWidth="0.5" opacity="0.3"/>
                  <line x1="90" y1="30" x2="70" y2="30" stroke="#00f0ff" strokeWidth="0.5" opacity="0.3"/>
                  
                  {/* Cyber glow left/right accents */}
                  <path d="M20 50 Q16 65 16 110" stroke="#ff007f" strokeWidth="1.2" fill="none" opacity="0.6" filter="url(#neonCyan)"/>
                  <path d="M80 50 Q84 65 84 110" stroke="#00f0ff" strokeWidth="1.2" fill="none" opacity="0.6" filter="url(#neonCyan)"/>

                  {/* HOODIE HACKER */}
                  <path d="M8 110 L12 70 Q14 60 25 56 Q35 52 50 54 Q65 52 75 56 Q86 60 88 70 L92 110Z" fill="#1b1c24"/>
                  <path d="M12 70 Q14 60 25 56 Q35 52 50 54 Q50 68 50 110 L8 110Z" fill="#13141a" opacity="0.5"/>
                  <line x1="50" y1="56" x2="50" y2="110" stroke="#00f0ff" strokeWidth="0.5" opacity="0.4"/>
                  
                  {/* Drawstrings */}
                  <path d="M43 58 Q40 68 38 80" stroke="#ff007f" strokeWidth="0.8" fill="none" opacity="0.8"/>
                  <path d="M57 58 Q60 68 62 80" stroke="#ff007f" strokeWidth="0.8" fill="none" opacity="0.8"/>

                  {/* Arms */}
                  <path d="M12 70 Q8 80 10 93 Q16 96 26 95 Q30 88 32 78 Z" fill="#1b1c24"/>
                  <path d="M88 70 Q92 80 90 93 Q84 96 74 95 Q70 88 68 78 Z" fill="#1b1c24"/>

                  {/* LAPTOP base screen */}
                  <rect x="22" y="90" width="56" height="38" rx="2" fill="#0c0d12" stroke="#00f0ff" strokeWidth="0.8"/>
                  <rect x="25" y="92" width="50" height="34" rx="1" fill="#030303"/>
                  <rect x="25" y="92" width="50" height="34" rx="1" fill="url(#laptopReflect)" opacity="0.9"/>
                  
                  {/* Neon screen code trails */}
                  <rect x="29" y="96" width="18" height="1" rx="0.5" fill="#ff007f" opacity="0.8"/>
                  <rect x="29" y="99" width="28" height="1" rx="0.5" fill="#00f0ff" opacity="0.7"/>
                  <rect x="29" y="102" width="14" height="1" rx="0.5" fill="#9d4edd" opacity="0.8"/>
                  <rect x="29" y="105" width="22" height="1" rx="0.5" fill="#ff007f" opacity="0.6"/>

                  {/* HOOD */}
                  <path d="M20 52 Q18 28 50 22 Q82 28 80 52 Q76 56 50 58 Q24 56 20 52Z" fill="#1b1c24"/>
                  <path d="M24 51 Q23 31 50 25 Q77 31 76 51 Q72 54 50 56 Q28 54 24 51Z" fill="#101116"/>

                  {/* FACE */}
                  <ellipse cx="50" cy="44" rx="13" ry="14" fill="url(#faceShadeCustom)"/>

                  {/* EYES */}
                  <ellipse cx="44" cy="40" rx="2.5" ry="1.8" fill="#ff007f" filter="url(#neonCyan)"/>
                  <ellipse cx="56" cy="40" rx="2.5" ry="1.8" fill="#ff007f" filter="url(#neonCyan)"/>
                  <circle cx="44" cy="40" r="0.8" fill="white"/>
                  <circle cx="56" cy="40" r="0.8" fill="white"/>

                  {/* RETRO HACKER CYBER MASK */}
                  <path d="M37 45 Q39 43 50 43 Q61 43 63 45 Q64 51 63 55 Q61 58 50 59 Q39 58 37 55 Q36 51 37 45Z" fill="#0e2a24" stroke="#00f0ff" strokeWidth="0.8" filter="url(#neonCyan)"/>
                  <line x1="50" y1="43" x2="50" y2="59" stroke="#00f0ff" strokeWidth="0.5" opacity="0.7"/>

                </svg>
              </div>
            </div>

            {/* Glowing System stats */}
            <div className="w-full flex items-center justify-around dark:bg-black/40 bg-white border dark:border-cyber-cyan/15 border-slate-200 rounded-xl p-4 font-mono shadow-sm">
              <div className="text-center">
                <div className="text-[10px] dark:text-gray-500 text-slate-500 uppercase tracking-widest">Ritika_CORE</div>
                <div className="text-xs dark:text-cyber-cyan text-cyber-purple font-bold mt-1 uppercase">VER_1.4</div>
              </div>
              <div className="h-6 w-px dark:bg-cyber-cyan/20 bg-slate-200"></div>
              <div className="text-center">
                <div className="text-[10px] dark:text-gray-500 text-slate-500 uppercase tracking-widest">Status</div>
                <div className="text-xs text-cyber-pink font-bold mt-1 uppercase animate-pulse">ACTIVE_DOS</div>
              </div>
            </div>
          </div>

          {/* Right Side: Hacker Command terminal bio & Counters */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Hacker Terminal style bio */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="bg-black/60 border border-cyber-cyan/30 rounded-2xl overflow-hidden font-mono text-xs shadow-[0_0_20px_rgba(0,240,255,0.05)]"
            >
              {/* Title deck */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-cyber-cyan/25 bg-black/40">
                <div className="flex items-center gap-2">
                  <Terminal size={14} className="text-cyber-cyan" />
                  <span className="text-[11px] font-bold text-cyber-cyan uppercase tracking-wider">compiler_bio.sh</span>
                </div>
                <span className="text-[9px] text-cyber-pink uppercase font-semibold">Ready</span>
              </div>

              {/* Terminal content */}
              <div className="p-6 space-y-4 text-gray-300 leading-relaxed">
                <div>
                  <span className="text-cyber-pink font-bold">&gt;&gt; CAT ritika_mission.log</span>
                  <p className="mt-2 text-[13px] leading-relaxed select-text">
                    "I am an analytical Full Stack Web Architect centered around deploying modern, responsive, high-performance web ecosystems. Operating heavily on the MERN container suite, my development framework merges clean system architectures with stunning micro-interactions. My goal is to build immersive digital experiences that blur the line between utility and high art."
                  </p>
                </div>

                <div className="pt-4 border-t border-cyber-cyan/15">
                  <span className="text-cyber-pink font-bold">&gt;&gt; STATS --COUNT-UP</span>
                  
                  {/* Dynamic Counters Grid */}
                  <div className="grid grid-cols-3 gap-4 mt-4 text-center">
                    {stats.map((stat, i) => (
                      <div 
                        key={i}
                        className="bg-cyber-cyan/5 border border-cyber-cyan/20 p-4 rounded-xl shadow-[0_0_10px_rgba(0,240,255,0.02)]"
                      >
                        <div className="text-2xl sm:text-4xl font-display font-black text-cyber-cyan text-shadow-cyan">
                          <CountUp to={stat.value} />{stat.suffix}
                        </div>
                        <div className="text-[9px] text-gray-500 uppercase tracking-wider mt-2">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Dual Hologram Disciplines cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="dark:bg-black/40 bg-white border dark:border-cyber-pink/20 border-slate-200 hover:dark:border-cyber-pink/50 hover:border-cyber-pink/40 hover:shadow-md transition-all p-6 rounded-2xl flex gap-4 group">
                <div className="w-12 h-12 rounded-lg bg-cyber-pink/15 flex items-center justify-center text-cyber-pink group-hover:scale-110 transition-transform shadow-[0_0_10px_rgba(255,0,127,0.15)] shrink-0">
                  <Cpu size={22} />
                </div>
                <div>
                  <h4 className="text-base font-display font-bold dark:text-white text-slate-900 uppercase group-hover:text-cyber-pink transition-colors">
                    Frontend Engineering
                  </h4>
                  <p className="dark:text-gray-400 text-slate-600 text-[11px] mt-2 leading-relaxed font-mono">
                    Developing hyper-responsive visual layers utilizing React, Next.js, and Framer Motion with robust structural grids.
                  </p>
                </div>
              </div>

              <div className="dark:bg-black/40 bg-white border dark:border-cyber-cyan/20 border-slate-200 hover:dark:border-cyber-cyan/50 hover:border-cyber-cyan/40 hover:shadow-md transition-all p-6 rounded-2xl flex gap-4 group">
                <div className="w-12 h-12 rounded-lg bg-cyber-cyan/15 flex items-center justify-center text-cyber-cyan group-hover:scale-110 transition-transform shadow-[0_0_10px_rgba(0,240,255,0.15)] shrink-0">
                  <BookOpen size={22} />
                </div>
                <div>
                  <h4 className="text-base font-display font-bold dark:text-white text-slate-900 uppercase group-hover:text-cyber-cyan transition-colors">
                    NIST Core Studies
                  </h4>
                  <p className="dark:text-gray-400 text-slate-600 text-[11px] mt-2 leading-relaxed font-mono">
                    Pursing B.Tech in CS at NIST University, analyzing advanced algorithmic parameters, logic trees, and databases.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
