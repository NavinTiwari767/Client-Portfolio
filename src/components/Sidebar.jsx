import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  GraduationCap, 
  Code2, 
  Briefcase, 
  FolderOpen, 
  Award, 
  Bell, 
  Mail,
  Github,
  Linkedin,
  Twitter,
  MapPin,
  Moon,
  Sun,
  Globe,
  ChevronDown,
  Sparkles,
  X
} from 'lucide-react';
import { translations } from '../translations';

const Sidebar = ({ activeTab, setActiveTab, isDark, setIsDark, language, setLanguage, isMagicCursor, setIsMagicCursor, isOpen, onClose }) => {
  const [showLangMenu, setShowLangMenu] = useState(false);
  const t = translations[language];

  const languages = [
    { code: 'EN', name: 'English', flag: '🇺🇸' },
    { code: 'HI', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'ES', name: 'Español', flag: '🇪🇸' },
    { code: 'FR', name: 'Français', flag: '🇫🇷' },
  ];

  const menuItems = [
    { id: 'about', label: t.aboutMe, icon: User },
    { id: 'education', label: t.education, icon: GraduationCap },
    { id: 'skills', label: t.skills, icon: Code2 },
    { id: 'experience', label: t.experience, icon: Briefcase },
    { id: 'portfolio', label: t.portfolio, icon: FolderOpen },
    { id: 'achievements', label: t.achievements, icon: Award },
    { id: 'updates', label: t.updates, icon: Bell },
    { id: 'contact', label: t.contact, icon: Mail },
  ];

  const currentLang = languages.find(l => l.code === language) || languages[0];

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      <div className={`fixed lg:relative top-0 left-0 z-50 h-full w-[280px] ${isDark ? 'bg-[#0a0a0a]' : 'bg-[#d4fcde]/80'} flex flex-col border-r ${isDark ? 'border-white/5' : 'border-[#a7f3d0]'} overflow-y-auto transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        {/* Mobile Close Button */}
        <div className="lg:hidden absolute top-4 right-4 z-50">
          <button onClick={onClose} className={`p-2 rounded-lg ${isDark ? 'bg-white/10 text-white' : 'bg-white/50 text-gray-800'}`}>
            <X size={20} />
          </button>
        </div>
      {/* Profile Section */}
      <div className={`p-6 text-center border-b ${isDark ? 'border-white/5' : 'border-[#a7f3d0]'} transition-colors duration-300`}>
        <div className="relative w-24 h-24 mx-auto mb-4">
          <div className="absolute inset-0 bg-primary/20 rounded-xl rotate-6"></div>
          <div className="absolute inset-0 bg-primary/20 rounded-xl -rotate-6"></div>
          {/* ✅ Hacker Girl - Hoodie + Mask + Laptop SVG Avatar */}
          <div className={`relative w-full h-full rounded-xl border-2 border-primary overflow-hidden transition-colors duration-300 flex items-center justify-center`} style={{background: '#1a0e08'}}>
            <svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <defs>
                <radialGradient id="bgG" cx="50%" cy="50%" r="60%">
                  <stop offset="0%" stopColor="#0d2a1a" />
                  <stop offset="100%" stopColor="#0a0804" />
                </radialGradient>
                <radialGradient id="laptopGlow" cx="50%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#00e5ff44" />
                  <stop offset="100%" stopColor="#00e5ff00" />
                </radialGradient>
                <radialGradient id="faceShade" cx="50%" cy="60%" r="50%">
                  <stop offset="0%" stopColor="#c8905a" />
                  <stop offset="100%" stopColor="#a06030" />
                </radialGradient>
                <filter id="cyanGlow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="1.2" result="blur"/>
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
                <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="0.8" result="blur"/>
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>

              {/* Background */}
              <rect width="100" height="110" fill="url(#bgG)"/>

              {/* Subtle tech gears bg */}
              <circle cx="12" cy="20" r="7" fill="none" stroke="#1a3a2a" strokeWidth="1.5"/>
              <circle cx="12" cy="20" r="4" fill="none" stroke="#1a3a2a" strokeWidth="0.8"/>
              <circle cx="88" cy="18" r="6" fill="none" stroke="#1a3a2a" strokeWidth="1.5"/>
              <circle cx="88" cy="18" r="3" fill="none" stroke="#1a3a2a" strokeWidth="0.8"/>
              <circle cx="82" cy="30" r="4" fill="none" stroke="#152a1e" strokeWidth="1"/>

              {/* Cyan edge glow on body - left */}
              <path d="M22 55 Q18 65 18 110" stroke="#00e5ff" strokeWidth="1.5" fill="none" opacity="0.7" filter="url(#cyanGlow)"/>
              {/* Cyan edge glow - right */}
              <path d="M78 55 Q82 65 82 110" stroke="#00e5ff" strokeWidth="1.5" fill="none" opacity="0.4" filter="url(#cyanGlow)"/>

              {/* HOODIE BODY */}
              <path d="M10 110 L14 72 Q16 62 26 58 Q36 54 50 56 Q64 54 74 58 Q84 62 86 72 L90 110Z" fill="#2d3830"/>
              {/* Hoodie shading */}
              <path d="M14 72 Q16 62 26 58 Q36 54 50 56 Q50 70 50 110 L10 110Z" fill="#252e28" opacity="0.5"/>
              {/* Center hoodie seam */}
              <line x1="50" y1="58" x2="50" y2="110" stroke="#1e2820" strokeWidth="0.8" opacity="0.6"/>
              {/* Hoodie drawstrings */}
              <path d="M44 60 Q41 70 39 82" stroke="#c8c0a0" strokeWidth="0.9" fill="none" opacity="0.7"/>
              <path d="M56 60 Q59 70 61 82" stroke="#c8c0a0" strokeWidth="0.9" fill="none" opacity="0.7"/>
              {/* Drawstring tips */}
              <ellipse cx="39" cy="83" rx="1.2" ry="1.8" fill="#a09070" opacity="0.8"/>
              <ellipse cx="61" cy="83" rx="1.2" ry="1.8" fill="#a09070" opacity="0.8"/>

              {/* Arms on laptop */}
              {/* Left arm */}
              <path d="M14 72 Q10 82 12 95 Q18 98 28 97 Q32 90 34 80 Q32 72 26 68Z" fill="#2d3830"/>
              <path d="M14 72 Q10 82 12 95 Q18 98 28 97 Q32 90 34 80 Q32 72 26 68Z" fill="#1e2820" opacity="0.4"/>
              {/* Right arm */}
              <path d="M86 72 Q90 82 88 95 Q82 98 72 97 Q68 90 66 80 Q68 72 74 68Z" fill="#2d3830"/>
              <path d="M86 72 Q90 82 88 95 Q82 98 72 97 Q68 90 66 80 Q68 72 74 68Z" fill="#252e28" opacity="0.4"/>

              {/* Gloved hands on laptop */}
              <path d="M12 93 Q14 100 28 100 Q32 98 34 93 Q28 96 12 93Z" fill="#3a3228"/>
              <path d="M88 93 Q86 100 72 100 Q68 98 66 93 Q72 96 88 93Z" fill="#3a3228"/>

              {/* LAPTOP */}
              <rect x="20" y="92" width="60" height="38" rx="3" fill="#1a1a1e"/>
              {/* Laptop screen glow */}
              <rect x="23" y="94" width="54" height="34" rx="2" fill="#0d1a14"/>
              <rect x="23" y="94" width="54" height="34" rx="2" fill="url(#laptopGlow)" opacity="0.8"/>
              {/* Screen content - code lines */}
              <rect x="27" y="98" width="20" height="1.2" rx="0.6" fill="#00e5ff" opacity="0.7"/>
              <rect x="27" y="101" width="30" height="1.2" rx="0.6" fill="#00ff88" opacity="0.5"/>
              <rect x="27" y="104" width="15" height="1.2" rx="0.6" fill="#00e5ff" opacity="0.6"/>
              <rect x="27" y="107" width="25" height="1.2" rx="0.6" fill="#00ff88" opacity="0.4"/>
              <rect x="27" y="110" width="18" height="1.2" rx="0.6" fill="#ffffff" opacity="0.3"/>
              {/* Cursor blink */}
              <rect x="46" y="110" width="1.5" height="1.5" fill="#00e5ff" opacity="0.9"/>

              {/* HOOD */}
              <path d="M22 55 Q20 30 50 24 Q80 30 78 55 Q74 60 50 62 Q26 60 22 55Z" fill="#2d3830"/>
              {/* Hood inner shadow */}
              <path d="M26 54 Q25 33 50 27 Q75 33 74 54 Q70 58 50 60 Q30 58 26 54Z" fill="#222c26"/>
              {/* Hood highlight edge */}
              <path d="M23 52 Q22 32 50 25 Q78 32 77 52" fill="none" stroke="#3d4e40" strokeWidth="1"/>

              {/* FACE */}
              <ellipse cx="50" cy="46" rx="14" ry="15" fill="url(#faceShade)"/>
              {/* Face shadow bottom */}
              <ellipse cx="50" cy="52" rx="11" ry="7" fill="#804020" opacity="0.25"/>

              {/* HAIR - dark, peeking from hood */}
              <path d="M36 38 Q35 28 50 25 Q65 28 64 38 Q62 30 50 28 Q38 30 36 38Z" fill="#150800"/>
              <path d="M36 38 Q33 44 34 50 Q35 47 37 44Z" fill="#150800"/>
              <path d="M64 38 Q67 44 66 50 Q65 47 63 44Z" fill="#150800"/>

              {/* EYES - intense, suspicious look */}
              {/* Eye shadow */}
              <ellipse cx="43" cy="42" rx="5" ry="3.5" fill="#6a3a18" opacity="0.4"/>
              <ellipse cx="57" cy="42" rx="5" ry="3.5" fill="#6a3a18" opacity="0.4"/>
              {/* Eyelids - slightly narrowed */}
              <path d="M38.5 41 Q43 38.5 47.5 41 Q43 43.5 38.5 41Z" fill="#c8905a"/>
              <path d="M52.5 41 Q57 38.5 61.5 41 Q57 43.5 52.5 41Z" fill="#c8905a"/>
              {/* Iris */}
              <ellipse cx="43" cy="41.5" rx="3" ry="2.5" fill="#3d1a00"/>
              <ellipse cx="57" cy="41.5" rx="3" ry="2.5" fill="#3d1a00"/>
              {/* Pupil */}
              <ellipse cx="43" cy="41.5" rx="1.8" ry="1.8" fill="#0d0500"/>
              <ellipse cx="57" cy="41.5" rx="1.8" ry="1.8" fill="#0d0500"/>
              {/* Eye shine */}
              <ellipse cx="44" cy="40.5" rx="0.8" ry="0.6" fill="white" opacity="0.85"/>
              <ellipse cx="58" cy="40.5" rx="0.8" ry="0.6" fill="white" opacity="0.85"/>
              {/* Upper eyelid line */}
              <path d="M38.5 40.5 Q43 38 47.5 40.5" stroke="#1a0800" strokeWidth="1" fill="none" strokeLinecap="round"/>
              <path d="M52.5 40.5 Q57 38 61.5 40.5" stroke="#1a0800" strokeWidth="1" fill="none" strokeLinecap="round"/>

              {/* Eyebrows - sharp, arched */}
              <path d="M38 37.5 Q43 35.5 47.5 37.5" stroke="#150800" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
              <path d="M52.5 37.5 Q57 35.5 62 37.5" stroke="#150800" strokeWidth="1.4" fill="none" strokeLinecap="round"/>

              {/* MASK - teal/cyan colored covering nose & mouth */}
              <path d="M36 46 Q38 44 50 44 Q62 44 64 46 Q65 52 64 56 Q62 60 50 61 Q38 60 36 56 Q35 52 36 46Z" fill="#2a7a6a"/>
              {/* Mask highlight */}
              <path d="M37 47 Q50 45 63 47 Q63 46 50 44.5 Q37 46 37 47Z" fill="#3a9a88" opacity="0.6"/>
              {/* Mask shading */}
              <path d="M36 52 Q38 58 50 60 Q62 58 64 52 Q62 56 50 57 Q38 56 36 52Z" fill="#1a5a4a" opacity="0.5"/>
              {/* Mask seam lines */}
              <path d="M36 50 Q50 49 64 50" stroke="#1e6055" strokeWidth="0.5" fill="none" opacity="0.6"/>
              <path d="M36.5 53 Q50 52 63.5 53" stroke="#1e6055" strokeWidth="0.5" fill="none" opacity="0.4"/>
              {/* Mask nose bridge */}
              <path d="M47 44.5 Q50 43 53 44.5" stroke="#2a7a6a" strokeWidth="1.5" fill="none"/>

              {/* Cyan glow accent on mask edges */}
              <path d="M36 46 Q38 44 50 44 Q62 44 64 46" stroke="#00e5ff" strokeWidth="0.6" fill="none" opacity="0.5" filter="url(#cyanGlow)"/>

            </svg>
            <div className="absolute bottom-1 right-1 w-3 h-3 bg-primary rounded-full border-2 border-dark-card animate-pulse"></div>
          </div>
        </div>
        <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-800'} font-display tracking-wide transition-colors duration-300`}>Ritika</h2>
        <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-700'} mt-1 uppercase tracking-wider transition-colors duration-300`}>{t.fullStackDeveloper}</p>
        
        {/* Social Links */}
        <div className="flex justify-center gap-3 mt-4">
          <a href="https://github.com/Ritika062" className={`p-2 ${isDark ? 'bg-white/5 hover:bg-primary/20' : 'bg-white hover:bg-primary/20'} rounded-lg hover:text-primary transition-colors`}>
            <Github size={16} />
          </a>
          <a href="https://www.linkedin.com/in/ritika-r-3a1aa828b/" target="_blank" rel="noopener noreferrer" className={`p-2 ${isDark ? 'bg-white/5 hover:bg-primary/20' : 'bg-gray-100 hover:bg-primary/20'} rounded-lg hover:text-primary transition-colors`}>
            <Linkedin size={16} />
          </a>
          <a href="#" className={`p-2 ${isDark ? 'bg-white/5 hover:bg-primary/20' : 'bg-gray-100 hover:bg-primary/20'} rounded-lg hover:text-primary transition-colors`}>
            <Twitter size={16} />
          </a>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 ${
                    isDark 
                      ? isActive 
                        ? 'text-primary bg-primary/10 border-primary' 
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                      : isActive
                        ? 'text-primary bg-primary/10 border-primary'
                        : 'text-[#047857] hover:text-[#065f46] hover:bg-[#a7f3d0]/30'
                  } transition-all duration-300 border-l-2 ${isActive ? 'border-primary' : 'border-transparent'} relative`}
                >
                  <Icon size={18} />
                  <span className="text-sm font-display tracking-wide font-medium">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className={`absolute inset-0 ${isDark ? 'bg-primary/10' : 'bg-primary/5'} border-l-2 border-primary`}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Controls */}
      <div className={`p-4 border-t ${isDark ? 'border-white/5' : 'border-[#a7f3d0]'} transition-colors duration-300`}>
        <div className="flex items-center justify-between gap-2">
          {/* Language Selector */}
          <div className="relative">
            <button 
              onClick={() => setShowLangMenu(!showLangMenu)}
              className={`flex items-center gap-2 px-3 py-2 ${isDark ? 'bg-white/5 hover:bg-white/10' : 'bg-white/50 hover:bg-white/80'} rounded-lg text-xs ${isDark ? 'text-gray-400 hover:text-white' : 'text-[#047857] hover:text-[#065f46]'} transition-colors`}
            >
              <Globe size={14} />
              <span className="font-medium">{currentLang.flag} {currentLang.code}</span>
              <ChevronDown size={12} className={`transition-transform ${showLangMenu ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {showLangMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`absolute bottom-full left-0 mb-2 ${isDark ? 'bg-[#1a1a1a]' : 'bg-white'} rounded-lg shadow-xl border ${isDark ? 'border-white/10' : 'border-[#a7f3d0]'} overflow-hidden min-w-[140px]`}
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setShowLangMenu(false);
                      }}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-xs ${
                        isDark
                          ? language === lang.code
                            ? 'bg-primary/20 text-primary'
                            : 'text-gray-400 hover:bg-white/5 hover:text-white'
                          : language === lang.code
                            ? 'bg-primary/20 text-primary'
                            : 'text-[#047857] hover:bg-[#d4fcde] hover:text-[#065f46]'
                      } transition-colors`}
                    >
                      <span>{lang.flag}</span>
                      <span className="font-medium">{lang.name}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Theme Toggle */}
          <button 
            onClick={() => setIsDark(!isDark)}
            className={`p-2 ${isDark ? 'bg-white/5 hover:bg-primary/20' : 'bg-white/50 hover:bg-white/80'} rounded-lg ${isDark ? 'text-gray-400' : 'text-[#047857]'} hover:text-primary transition-all duration-300 relative overflow-hidden group`}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            <motion.div
              initial={false}
              animate={{ rotate: isDark ? 0 : 180 }}
              transition={{ duration: 0.3 }}
            >
              {isDark ? <Moon size={16} /> : <Sun size={16} />}
            </motion.div>
            <div className="absolute inset-0 bg-primary/20 scale-0 group-hover:scale-100 transition-transform rounded-lg -z-10"></div>
          </button>

          {/* Magic Cursor Toggle */}
          <button 
            onClick={() => setIsMagicCursor(!isMagicCursor)}
            className={`p-2 ${isDark ? 'bg-white/5 hover:bg-primary/20' : 'bg-white/50 hover:bg-white/80'} rounded-lg ${isMagicCursor ? 'text-primary bg-primary/10' : (isDark ? 'text-gray-400' : 'text-[#047857]')} hover:text-primary transition-all duration-300 relative overflow-hidden group`}
            title={isMagicCursor ? 'Disable Magic Cursor' : 'Enable Magic Cursor'}
          >
            <Sparkles size={16} className={isMagicCursor ? 'fill-primary/20' : ''} />
            <div className="absolute inset-0 bg-primary/20 scale-0 group-hover:scale-100 transition-transform rounded-lg -z-10"></div>
          </button>
        </div>
      </div>
      </div>
    </>
  );
};

export default Sidebar;