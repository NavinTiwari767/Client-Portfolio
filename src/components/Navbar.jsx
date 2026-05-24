import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Globe } from 'lucide-react';
import { translations } from '../translations';

const Navbar = ({ activeSection, setActiveSection, isDark, setIsDark, language, setLanguage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const t = translations[language];

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: t.aboutMe },
    { id: 'skills', label: t.skills },
    { id: 'projects', label: t.portfolio },
    { id: 'timeline', label: 'Timeline' },
    { id: 'contact', label: t.contact }
  ];

  const languages = [
    { code: 'EN', name: 'English', flag: '🇺🇸' },
    { code: 'HI', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'ES', name: 'Español', flag: '🇪🇸' },
    { code: 'FR', name: 'Français', flag: '🇫🇷' }
  ];

  const currentLang = languages.find(l => l.code === language) || languages[0];

  // Smooth scroll logic
  const handleScrollTo = (id) => {
    setIsOpen(false);
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky navbar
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
    <nav className="fixed top-0 left-0 right-0 z-[99] backdrop-blur-md dark:bg-black/40 bg-white/80 border-b dark:border-cyber-cyan/15 border-slate-200 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo / Call Sign */}
        <div 
          onClick={() => handleScrollTo('home')}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <span className="font-mono text-lg font-bold dark:text-cyber-cyan text-cyber-purple tracking-widest dark:text-shadow-cyan select-none transition-all group-hover:text-cyber-pink">
            RITIKA<span className="text-cyber-pink font-semibold">.OS</span>
          </span>
          <div className="w-1.5 h-4 bg-cyber-pink animate-pulse"></div>
        </div>

        {/* Desktop Menu links */}
        <div className="hidden md:flex items-center gap-8 font-mono text-sm">
          {menuItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleScrollTo(item.id)}
                className={`relative py-2 font-medium tracking-wider uppercase transition-colors duration-300 ${
                  isActive 
                    ? 'dark:text-cyber-cyan text-cyber-purple font-bold dark:text-shadow-cyan' 
                    : 'dark:text-gray-400 text-slate-600 hover:dark:text-white hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="navbar-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyber-cyan to-cyber-pink shadow-[0_0_8px_#00f0ff]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Global Controls Platform (Dark/Light + Lang Deck) */}
        <div className="hidden md:flex items-center gap-4">
          
          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowLangDropdown(!showLangDropdown)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border dark:border-cyber-cyan/20 border-slate-200 dark:bg-black/40 bg-white text-xs font-mono dark:text-cyber-cyan text-cyber-purple hover:dark:border-cyber-cyan hover:border-cyber-purple dark:hover:shadow-neon-cyan hover:shadow-[0_0_10px_rgba(157,78,221,0.15)] transition-all"
            >
              <Globe size={13} />
              <span>{currentLang.flag} {currentLang.code}</span>
            </button>
            
            <AnimatePresence>
              {showLangDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full right-0 mt-2 dark:bg-cyber-dark-card bg-white border dark:border-cyber-cyan/30 border-slate-200 rounded-xl overflow-hidden shadow-[0_5px_25px_rgba(0,240,255,0.15)] dark:shadow-[0_5px_25px_rgba(0,240,255,0.1)] min-w-[130px] z-50 font-mono text-xs"
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setShowLangDropdown(false);
                      }}
                      className={`w-full flex items-center gap-2 px-4 py-2.5 transition-colors ${
                        language === lang.code 
                          ? 'dark:bg-cyber-cyan/15 bg-cyber-purple/10 dark:text-cyber-cyan text-cyber-purple font-bold' 
                          : 'dark:text-gray-400 text-slate-600 dark:hover:bg-white/5 hover:bg-slate-50 dark:hover:text-white hover:text-slate-900'
                      }`}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Toggle Trigger */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg border dark:border-cyber-cyan/35 border-slate-300 dark:text-cyber-cyan text-slate-700 dark:bg-black/30 bg-white dark:shadow-[0_0_5px_rgba(0,240,255,0.1)] active:scale-95 transition-all"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t dark:border-cyber-cyan/15 border-slate-200 dark:bg-[#030303]/95 bg-white/95 backdrop-blur-xl overflow-hidden font-mono"
          >
            <div className="p-6 flex flex-col gap-4">
              {menuItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleScrollTo(item.id)}
                    className={`w-full py-2.5 px-4 rounded-lg text-left text-sm uppercase tracking-widest transition-all ${
                      isActive 
                        ? 'dark:bg-cyber-cyan/10 bg-cyber-purple/5 border-l-4 dark:border-cyber-cyan border-cyber-purple dark:text-cyber-cyan text-cyber-purple font-bold dark:text-shadow-cyan' 
                        : 'dark:text-gray-400 text-slate-600 dark:hover:text-white hover:text-slate-900 dark:hover:bg-white/5 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              
              {/* Language mobile switch deck */}
              <div className="border-t dark:border-cyber-cyan/10 border-slate-200 pt-4 flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`px-3 py-1.5 rounded-md text-xs border transition-all ${
                      language === lang.code
                        ? 'dark:border-cyber-cyan border-cyber-purple dark:text-cyber-cyan text-cyber-purple dark:bg-cyber-cyan/15 bg-cyber-purple/5 font-bold'
                        : 'dark:border-cyber-cyan/10 border-slate-200 dark:text-gray-500 text-slate-500 dark:hover:text-white hover:text-slate-900'
                    }`}
                  >
                    {lang.flag} {lang.code}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
