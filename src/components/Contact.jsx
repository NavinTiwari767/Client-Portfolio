import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Instagram, Send, Terminal, Loader2 } from 'lucide-react';
import { translations } from '../translations';

const Contact = ({ language = 'EN', isDark = true }) => {
  const t = translations[language];
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitLogs, setSubmitLogs] = useState([]);

  // Mock secure terminal transmission sequence
  const executeUplink = async () => {
    setIsSubmitting(true);
    setSubmitLogs([]);

    const logs = [
      "ESTABLISHING HANDSHAKE PROTOCOL ON PORT 443...",
      "GENERATING EPHEMERAL RSA-4096 DECRYPTION KEYS...",
      "ESTABLISHING SECURE SOCKET TO RITIKA.DB SERVER...",
      "COMPRESSING MESSAGE PACKAGE INTO CYBER STREAM...",
      "MESSAGE PACKAGE TRANSMITTED SECURELY! LOGGED."
    ];

    for (let i = 0; i < logs.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 500));
      setSubmitLogs(prev => [...prev, `[OK] ${logs[i]}`]);
    }

    setTimeout(() => {
      alert("Cyber Transmission logged successfully!");
      setFormData({ name: '', email: '', message: '' });
      setSubmitLogs([]);
      setIsSubmitting(false);
    }, 800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeUplink();
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const contactInfo = [
    { icon: Mail, label: 'Email Address', value: 'ritikariya062@gmail.com', glow: 'border-cyber-cyan/25 hover:border-cyber-cyan shadow-neon-cyan', color: 'text-cyber-cyan' },
    { icon: Phone, label: 'Secure Phone', value: '+91 84345 71306', glow: 'border-cyber-purple/25 hover:border-cyber-purple shadow-neon-purple', color: 'text-cyber-purple' },
    { icon: MapPin, label: 'Uplink Location', value: 'India // NIST Campus', glow: 'border-cyber-pink/25 hover:border-cyber-pink shadow-neon-pink', color: 'text-cyber-pink' }
  ];

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: 'https://github.com/Ritika062', color: 'hover:text-white hover:border-white hover:shadow-[0_0_15px_rgba(255,255,255,0.4)]' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/ritika-r-3a1aa828b/', color: 'hover:text-cyber-cyan hover:border-cyber-cyan hover:shadow-neon-cyan' },
    { icon: Twitter, label: 'Twitter', href: '#', color: 'hover:text-sky-400 hover:border-sky-400 hover:shadow-[0_0_15px_rgba(56,189,248,0.4)]' },
    { icon: Instagram, label: 'Instagram', href: '#', color: 'hover:text-cyber-pink hover:border-cyber-pink hover:shadow-neon-pink' }
  ];

  return (
    <section 
      id="contact" 
      className="py-24 relative overflow-hidden px-6"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 border-l-4 border-cyber-cyan pl-6">
          <h2 className="text-3xl sm:text-5xl font-display font-black dark:text-white text-slate-900 tracking-wider uppercase">
            [ <span className="text-cyber-cyan glitch-text" data-text="ESTABLISH_UPLINK">ESTABLISH_UPLINK</span> ]
          </h2>
          <p className="text-cyber-pink text-xs sm:text-sm font-mono tracking-widest uppercase mt-2">
            Secure Deck // Direct console messaging deck
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Panel: Contact dossiers & Social node grids */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <h3 className="text-xl font-display font-black dark:text-white text-slate-900 uppercase tracking-wider">
              UPLINK_DIAGNOSTICS
            </h3>

            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div
                    key={index}
                    className={`dark:bg-[#0a0a0f] bg-white border dark:border-white/5 border-slate-200 rounded-2xl p-5 flex items-center gap-4 transition-all duration-300 relative group overflow-hidden ${info.glow} shadow-sm`}
                  >
                    {/* Glowing scanning laser line */}
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity hologram-scanner"></div>

                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-black/40 border border-white/5 ${info.color}`}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono dark:text-gray-500 text-slate-500 uppercase tracking-widest">
                        {info.label}
                      </span>
                      <p className="dark:text-white text-slate-900 font-mono text-xs sm:text-sm mt-1">
                        {info.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Social Grid capsules */}
            <div className="pt-6">
              <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-4">
                COMMUNICATION_CHANNELS
              </h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-12 h-12 bg-black/40 border border-white/10 rounded-full flex items-center justify-center transition-all duration-300 ${social.color}`}
                      title={social.label}
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Panel: Hacker Uplink Console Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 dark:bg-black/60 bg-white border dark:border-cyber-cyan/25 border-slate-200 rounded-2xl p-6 sm:p-8 dark:shadow-[0_0_25px_rgba(0,240,255,0.05)] shadow-sm relative overflow-hidden font-mono"
          >
            {/* Holographic scanning overlay */}
            <div className="absolute inset-0 bg-cyber-pink/5 shadow-[0_0_8px_rgba(255,0,127,0.01)] hologram-scanner rounded-2xl pointer-events-none"></div>

            {/* Console Deck Header */}
            <div className="flex items-center gap-2 border-b dark:border-cyber-cyan/15 border-slate-200 pb-4 mb-6">
              <Terminal size={16} className="dark:text-cyber-cyan text-cyber-purple" />
              <span className="text-[11px] font-bold dark:text-cyber-cyan text-cyber-purple uppercase tracking-wider">message_uploader.bat</span>
            </div>

            {isSubmitting ? (
              // Secure Submitting Terminal sequence screen
              <div className="h-[280px] bg-black/80 rounded-xl border border-cyber-cyan/30 p-5 space-y-3 flex flex-col justify-start text-[11px]">
                <div className="flex items-center gap-2 text-cyber-pink font-bold uppercase tracking-widest animate-pulse">
                  <Loader2 size={14} className="animate-spin" />
                  <span>TRANSMITTING DATA STREAM...</span>
                </div>
                
                <div className="space-y-2 mt-4">
                  {submitLogs.map((log, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-cyber-cyan leading-relaxed"
                    >
                      <span className="text-cyber-pink">&gt;&gt;</span> {log}
                    </motion.div>
                  ))}
                </div>
              </div>
            ) : (
              // Contact Form inputs
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Inputs wrapper */}
                <div className="relative group">
                  <span className="absolute -top-2 left-3 dark:bg-[#030303] bg-white px-2 text-[8px] dark:text-cyber-cyan text-cyber-purple uppercase tracking-wider z-10">
                    [ ENTER_SENDER_NAME ]
                  </span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 dark:bg-black/40 bg-slate-50 border dark:border-cyber-cyan/25 border-slate-200 focus:border-cyber-cyan focus:shadow-neon-cyan focus:outline-none rounded-xl dark:text-white text-slate-900 text-xs dark:placeholder-gray-600 placeholder-gray-400 transition-all font-mono"
                    placeholder="E.g. Hacker_Core"
                  />
                </div>

                <div className="relative group">
                  <span className="absolute -top-2 left-3 dark:bg-[#030303] bg-white px-2 text-[8px] text-cyber-pink uppercase tracking-wider z-10">
                    [ ENTER_SENDER_EMAIL ]
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 dark:bg-black/40 bg-slate-50 border dark:border-cyber-pink/25 border-slate-200 focus:border-cyber-pink focus:shadow-neon-pink focus:outline-none rounded-xl dark:text-white text-slate-900 text-xs dark:placeholder-gray-600 placeholder-gray-400 transition-all font-mono"
                    placeholder="hacker@terminal.io"
                  />
                </div>

                <div className="relative group">
                  <span className="absolute -top-2 left-3 dark:bg-[#030303] bg-white px-2 text-[8px] dark:text-cyber-cyan text-cyber-purple uppercase tracking-wider z-10">
                    [ SECURE_MESSAGE_DATAPACK ]
                  </span>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-5 py-4 dark:bg-black/40 bg-slate-50 border dark:border-cyber-cyan/25 border-slate-200 focus:border-cyber-cyan focus:shadow-neon-cyan focus:outline-none rounded-xl dark:text-white text-slate-900 text-xs dark:placeholder-gray-600 placeholder-gray-400 transition-all resize-none font-mono"
                    placeholder="Enter message stream..."
                  ></textarea>
                </div>

                {/* Animated Send Button */}
                <button
                  type="submit"
                  className="cyber-btn w-full flex items-center justify-center gap-2 py-3.5"
                >
                  <Send size={14} />
                  <span>[ EXECUTE_TRANSMISSION ]</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
