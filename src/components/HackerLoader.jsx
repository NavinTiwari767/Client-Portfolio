import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const HackerLoader = ({ onComplete }) => {
  const [logs, setLogs] = useState([]);
  const [progress, setProgress] = useState(0);
  const [isDecrypted, setIsDecrypted] = useState(false);

  const bootLogs = [
    "INITIALIZING RITIKA_PORTFOLIO_OS V1.4...",
    "ESTABLISHING SECURE CONNECTION TO NIST UNIVERSITY SERVER...",
    "SECURE UPLINK ESTABLISHED. CORE ENGINES: MERN ACTIVE.",
    "LOADING DATABASE INTERFACE: MONGODB CONFIG... CONNECTED.",
    "MOUNTING FRAMEWORKS: EXPRESS.JS // NODE.JS ENGINE... RUNNING.",
    "INITIATING REACT SYSTEM INTERFACE WITH THREE.JS LAYERS...",
    "DECRYPTING INTERACTIVE SECURITY FIREWALL PORT 8080...",
    "RUNNING INTRUSION DIAGNOSTICS & THREAT AUDIT... SECURE.",
    "OVERRIDING PORTFOLIO SYSTEM SECURITY PROTOCOLS...",
    "ACCESS GRANTED. DECRYPTING PORTFOLIO CORE DATABASE..."
  ];

  // Procedural Web Audio API sound generator for authentic retro hacker sounds
  const playBeep = (freq = 800, duration = 0.05, type = "sine") => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.type = type;
      oscillator.frequency.value = freq;
      
      gainNode.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + duration);
    } catch (e) {
      console.warn("Audio Context blocked or unsupported:", e);
    }
  };

  useEffect(() => {
    let logIndex = 0;
    
    const printLog = () => {
      if (logIndex < bootLogs.length) {
        setLogs(prev => [...prev, `[OK] ${bootLogs[logIndex]}`]);
        playBeep(logIndex === bootLogs.length - 1 ? 1200 : 700, 0.08, "square");
        logIndex++;
        // Speed up logs at the end
        const nextDelay = logIndex > 7 ? 200 : 400;
        setTimeout(printLog, nextDelay);
      }
    };

    setTimeout(printLog, 300);

    // Progress bar runner
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsDecrypted(true);
          playBeep(1800, 0.45, "triangle");
          setTimeout(() => {
            onComplete();
          }, 1000);
          return 100;
        }
        // Random increments
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -100, transition: { duration: 0.8, ease: "easeInOut" } }}
      className="fixed inset-0 z-[99999] bg-[#030303] flex flex-col items-center justify-center p-6 font-mono text-xs text-cyber-cyan border-4 border-cyber-cyan/20 overflow-hidden"
    >
      {/* Scanlines overlay inside loader */}
      <div className="absolute inset-0 cyber-scanlines opacity-30 pointer-events-none"></div>

      {/* Cyber Grid */}
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none"></div>

      <div className="w-full max-w-2xl flex flex-col space-y-6 relative z-10">
        
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-cyber-cyan/30 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-cyber-pink animate-pulse"></span>
            <span className="font-bold text-sm tracking-wider uppercase text-cyber-pink">System Decryption Uplink</span>
          </div>
          <span className="text-[10px] text-cyber-cyan/50 uppercase tracking-widest">SECURE SYSTEM // DIRECT_ACCESS</span>
        </div>

        {/* Boot Logs Terminal Screen */}
        <div className="h-[220px] bg-black/80 rounded-xl p-4 border border-cyber-cyan/25 overflow-y-auto space-y-2 flex flex-col justify-start">
          {logs.map((log, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="leading-relaxed font-semibold text-[11px] font-mono tracking-wide"
            >
              <span className="text-cyber-pink">&gt;&gt;</span> {log}
            </motion.div>
          ))}
          {logs.length < bootLogs.length && (
            <div className="flex items-center gap-1">
              <span className="text-cyber-pink animate-pulse">&gt;&gt;</span>
              <span className="w-1.5 h-3 bg-cyber-cyan animate-pulse"></span>
            </div>
          )}
        </div>

        {/* Decoder Progress Dashboard */}
        <div className="space-y-4">
          <div className="flex justify-between items-center text-sm font-semibold tracking-widest">
            <span className={isDecrypted ? "text-cyber-pink font-bold glitch-text" : "text-cyber-cyan"}>
              {isDecrypted ? "[ DECRYPTION COMPLETE ]" : "BYPASSING SECURITY FIREWALL..."}
            </span>
            <span className="text-cyber-pink font-bold">{Math.min(progress, 100)}%</span>
          </div>

          {/* Glowing Neon Bar */}
          <div className="h-4 bg-cyber-cyan/5 border border-cyber-cyan/30 rounded-lg overflow-hidden p-0.5 relative shadow-[0_0_15px_rgba(0,240,255,0.05)]">
            <motion.div
              className="h-full bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-pink rounded-md shadow-neon-cyan"
              style={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ ease: "easeOut" }}
            />
            {/* Holographic scanning highlight in the bar */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hologram-scanner h-full w-[30%]"></div>
          </div>
        </div>

        {/* Warning Indicator */}
        <div className="text-center pt-2 flex items-center justify-center gap-4 text-[10px] text-cyber-cyan/60 tracking-widest uppercase">
          <span>IP: 192.168.4.110</span>
          <span>•</span>
          <span className="animate-pulse text-cyber-pink">System Decrypting...</span>
          <span>•</span>
          <span>Port: 443</span>
        </div>
      </div>
    </motion.div>
  );
};

export default HackerLoader;
