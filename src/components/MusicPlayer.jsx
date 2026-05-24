import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Radio } from 'lucide-react';
import { motion } from 'framer-motion';

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioLoaded, setAudioLoaded] = useState(false);
  const audioRef = useRef(null);

  // High quality retro synthwave stream
  const musicUrl = "https://assets.mixkit.co/music/preview/mixkit-cyberpunk-computer-game-3306.mp3";

  useEffect(() => {
    const audio = new Audio(musicUrl);
    audio.loop = true;
    audio.volume = 0.15; // Moderate volume for pleasant background ambient
    audioRef.current = audio;

    const handleCanPlay = () => setAudioLoaded(true);
    audio.addEventListener('canplaythrough', handleCanPlay);

    return () => {
      audio.removeEventListener('canplaythrough', handleCanPlay);
      audio.pause();
    };
  }, []);

  const togglePlayback = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(err => {
          console.warn("Audio play blocked by browser autoplay rules. Tap required:", err);
          alert("Click again to enable cyber audio uplink!");
        });
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[999] flex items-center gap-3">
      {/* Visualizer wave bars */}
      {isPlaying && (
        <div className="flex items-center gap-0.5 h-6 px-3 bg-black/60 border border-cyber-cyan/30 rounded-full backdrop-blur-md">
          <span className="text-[9px] uppercase tracking-wider text-cyber-cyan font-mono mr-1 animate-pulse">Uplink</span>
          {[0.6, 1.2, 0.4, 1.5, 0.8, 1.1, 0.5, 1.4].map((delay, index) => (
            <motion.div
              key={index}
              animate={{ height: [4, 18, 4] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: delay * 0.5,
                ease: "easeInOut"
              }}
              className="w-0.5 bg-cyber-cyan rounded-full shadow-[0_0_8px_#00f0ff]"
            />
          ))}
        </div>
      )}

      {/* Controller trigger button */}
      <button
        onClick={togglePlayback}
        className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300 relative group ${
          isPlaying 
            ? 'bg-cyber-cyan/15 text-cyber-cyan border-cyber-cyan shadow-[0_0_15px_rgba(0,240,255,0.4)]'
            : 'bg-black/60 text-cyber-pink border-cyber-pink hover:bg-cyber-pink/15 hover:shadow-[0_0_15px_rgba(255,0,127,0.4)]'
        }`}
        title={isPlaying ? "Mute Background Music" : "Play Cyber Ambient Music"}
      >
        {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}

        {/* Pulse outer ring */}
        {isPlaying && (
          <span className="absolute inset-0 rounded-full border border-cyber-cyan animate-ping opacity-30"></span>
        )}

        {/* Cyber tooltips */}
        <div className="absolute bottom-full right-0 mb-3 bg-black/80 border border-cyber-pink/30 rounded px-2 py-1 text-[9px] uppercase tracking-widest font-mono text-cyber-pink opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          {isPlaying ? 'AUDIO ON' : 'AUDIO OFF'}
        </div>
      </button>
    </div>
  );
};

export default MusicPlayer;
