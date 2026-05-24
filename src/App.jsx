import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

// Component Imports
import HackerLoader from './components/HackerLoader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ExperienceTimeline from './components/ExperienceTimeline';
import Achievements from './components/Achievements';
import Updates from './components/Updates';
import Contact from './components/Contact';
import CanvasBackground from './components/CanvasBackground';
import MagicCursor from './components/MagicCursor';
import AIHelper from './components/AIHelper';
import MusicPlayer from './components/MusicPlayer';

import './index.css';

const App = () => {
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(true);
  const [language, setLanguage] = useState('EN');
  const [activeSection, setActiveSection] = useState('home');

  // Track window scroll offsets for glowing progress gauge
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Apply light/dark theme to document root
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Section observer to update active navbar link automatically during scroll
  useEffect(() => {
    if (loading) return;

    const sections = ['home', 'about', 'skills', 'projects', 'timeline', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180; // offset spacing

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loading]);

  const handleScrollTo = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className={`relative min-h-screen w-full transition-colors duration-500 overflow-hidden ${
      isDark ? 'bg-[#030303] text-gray-300' : 'bg-[#f0f9ff] text-slate-900'
    }`}>
      
      {/* Immersive Hacker boot screen loader */}
      {loading ? (
        <HackerLoader onComplete={() => setLoading(false)} />
      ) : (
        <>
          {/* Custom tracking cyberpunk cursor */}
          <MagicCursor />

          {/* Canvas Digital Matrix background rain */}
          {isDark && <CanvasBackground />}

          {/* Top-deck sticky responsive navigation panel */}
          <Navbar 
            activeSection={activeSection} 
            setActiveSection={handleScrollTo}
            isDark={isDark} 
            setIsDark={setIsDark}
            language={language} 
            setLanguage={setLanguage}
          />

          {/* Scroll progress loading gauge */}
          <motion.div 
            className="fixed top-20 left-0 right-0 h-1 bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-pink origin-left z-50 shadow-[0_0_10px_#00f0ff]" 
            style={{ scaleX }} 
          />

          {/* Main scrollable body panel */}
          <main className="relative z-10 w-full">
            
            {/* Cinematic fullscreen hero entry */}
            <div id="home">
              <Hero onExplore={handleScrollTo} />
            </div>

            {/* Glowing dossier information module */}
            <div id="about" className="border-t border-cyber-cyan/5">
              <About language={language} isDark={isDark} />
            </div>

            {/* Operational skills matrix deck */}
            <div id="skills" className="border-t border-cyber-cyan/5 bg-black/10">
              <Skills language={language} isDark={isDark} />
            </div>

            {/* Tactical project code repositories dossiers */}
            <div id="projects" className="border-t border-cyber-cyan/5">
              <Projects language={language} isDark={isDark} />
            </div>

            {/* Connecting timeline logs (Experience + Education) */}
            <div id="timeline" className="border-t border-cyber-cyan/5 bg-black/10">
              <ExperienceTimeline isDark={isDark} />
            </div>

            {/* Collapsible glowing milestones achievements compartment */}
            <div className="border-t border-cyber-cyan/5 max-w-7xl mx-auto px-6">
              <Achievements language={language} isDark={isDark} />
            </div>

            {/* Simulated operational updates log board */}
            <div className="border-t border-cyber-cyan/5 bg-black/10">
              <div className="max-w-7xl mx-auto px-6">
                <Updates language={language} isDark={isDark} />
              </div>
            </div>

            {/* Terminal transmission contact form deck */}
            <div id="contact" className="border-t border-cyber-cyan/5">
              <Contact language={language} isDark={isDark} />
            </div>

          </main>

          {/* Floating interactive security chatbot AI */}
          <AIHelper />

          {/* Floating background synth ambient volume deck */}
          <MusicPlayer />
        </>
      )}
    </div>
  );
};

export default App;
