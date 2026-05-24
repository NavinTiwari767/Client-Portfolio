import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Terminal, X, MessageSquare, Send, Cpu } from 'lucide-react';

const AIHelper = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'ai', text: "SECURE SOCKET INITIATED. RITIKA.OS ASSISTANT ONLINE. ENTER SYSTEM QUERY OR CLICK MACRO CHANNELS BELOW." }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  // Pre-programmed cyber responses mimicking Ritika's AI security assistant
  const getBotResponse = (query) => {
    const q = query.toLowerCase().trim();

    if (q.includes('help') || q.includes('sys_dir')) {
      return "DIRECTORIES DETECTED: [about], [skills], [projects], [timeline], [contact]. EXECUTE CHOSE MODULES VIA STAGE COMMANDS OR NAVBAR DECKS.";
    }
    if (q.includes('skills') || q.includes('get_skills') || q.includes('mern')) {
      return "RETRIEVING CAPABILITY ARCHIVES: MongoDB [90%], Express.js [85%], React.js [95%], Node.js [88%], Next.js [85%], Tailwind [95%], Git [90%]. STATE: PRODUCTION ACTIVE.";
    }
    if (q.includes('projects') || q.includes('get_projects')) {
      return "QUERY SUCCESS: (3) ACTIVE REPOSITORIES DISCOVERED. 1. Cyber E-Commerce [MERN Platform]; 2. Holographic Portfolio [Interactive System]; 3. Task Terminal [Real-Time Dossier]. Repo Uplinks available in Projects grid.";
    }
    if (q.includes('nist') || q.includes('education') || q.includes('secure_nist')) {
      return "SECURITY MATCH FOUND: Ritika is pursuing B.Tech in Computer Science at NIST University (2022 - 2026). Cumulative database records indicate outstanding coding diagnostics and core system studies.";
    }
    if (q.includes('contact') || q.includes('hire')) {
      return "UPLINK DECK IS READY. Secure coordinates: ritikariya062@gmail.com. Complete transmission form in Contact section or send direct stream packets.";
    }
    
    return "UNKNOWN INTERFACE QUERY. SYSTEM INTEGRITY SECURED. TYPE 'HELP' FOR AN OPERATIONAL DIRECTORY MAP.";
  };

  const handleSendMessage = (textToSend) => {
    if (!textToSend.trim()) return;

    // Append User text
    setMessages(prev => [...prev, { sender: 'user', text: textToSend }]);
    setInputValue('');
    setIsTyping(true);

    // Simulate cyber response typing delay
    setTimeout(() => {
      const response = getBotResponse(textToSend);
      setMessages(prev => [...prev, { sender: 'ai', text: response }]);
      setIsTyping(false);
    }, 900);
  };

  return (
    <div className="fixed bottom-6 left-6 z-[999] font-mono text-xs">
      
      {/* Floating Holographic Radar Eye Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300 relative group ${
          isOpen 
            ? 'bg-cyber-pink/15 text-cyber-pink border-cyber-pink shadow-neon-pink'
            : 'bg-black/60 text-cyber-cyan border-cyber-cyan hover:bg-cyber-cyan/15 hover:shadow-neon-cyan'
        }`}
        title="Access Cyber AI Assistant"
      >
        <Bot size={18} />
        
        {/* Pulsing Concentric Radar Rings */}
        {!isOpen && (
          <>
            <span className="absolute inset-0 rounded-full border border-cyber-cyan animate-ping opacity-25"></span>
            <span className="absolute inset-2 rounded-full border border-cyber-cyan/50 animate-pulse"></span>
          </>
        )}

        <div className="absolute bottom-full left-0 mb-3 bg-black/80 border border-cyber-cyan/30 rounded px-2 py-1 text-[9px] uppercase tracking-widest text-cyber-cyan opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          SYS_AI_ASSISTANT
        </div>
      </button>

      {/* Glassmorphism Chat Terminal Box */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            className="absolute bottom-16 left-0 w-[310px] sm:w-[350px] rounded-2xl border border-cyber-cyan/35 bg-black/90 backdrop-blur-xl shadow-[0_5px_30px_rgba(0,240,255,0.2)] overflow-hidden flex flex-col h-[380px]"
          >
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-cyber-cyan/20 bg-black/40">
              <div className="flex items-center gap-1.5 text-cyber-cyan">
                <Cpu size={14} className="animate-spin [animation-duration:8s]" />
                <span className="text-[10px] font-bold uppercase tracking-wider">SYS_AI_ASSISTANT v1.2</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-white transition-colors"
              >
                <X size={14} />
              </button>
            </div>

            {/* Chat Messages Log */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 flex flex-col justify-start">
              {messages.map((msg, index) => (
                <div 
                  key={index}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <span className={`text-[8px] font-bold uppercase tracking-widest mb-1 ${
                    msg.sender === 'user' ? 'text-cyber-pink' : 'text-cyber-cyan'
                  }`}>
                    {msg.sender === 'user' ? 'SENDER_PACKET' : 'RITIKA_AI'}
                  </span>
                  
                  <div className={`p-3 rounded-xl border max-w-[85%] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-cyber-pink/5 border-cyber-pink/20 text-cyber-pink rounded-tr-none'
                      : 'bg-cyber-cyan/5 border-cyber-cyan/20 text-cyber-cyan rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              
              {/* Typing simulation dots */}
              {isTyping && (
                <div className="flex flex-col items-start">
                  <span className="text-[8px] font-bold uppercase tracking-widest text-cyber-cyan mb-1">
                    DECRYPTING RESPONSE...
                  </span>
                  <div className="flex items-center gap-1 px-3 py-2 bg-cyber-cyan/5 border border-cyber-cyan/20 rounded-xl rounded-tl-none text-cyber-cyan">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-bounce" style={{animationDelay: '0s'}}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-bounce" style={{animationDelay: '0.15s'}}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-bounce" style={{animationDelay: '0.3s'}}></span>
                  </div>
                </div>
              )}
              
              <div ref={scrollRef}></div>
            </div>

            {/* Quick Macro Commands Toolbar */}
            <div className="flex gap-1.5 overflow-x-auto px-4 py-2 border-t border-cyber-cyan/15 bg-black/20">
              <button 
                onClick={() => handleSendMessage('SYS_DIR')}
                className="px-2.5 py-1 border border-cyber-cyan/30 text-cyber-cyan rounded text-[9px] uppercase tracking-wider shrink-0 hover:bg-cyber-cyan/10"
              >
                [ HELP ]
              </button>
              <button 
                onClick={() => handleSendMessage('GET_SKILLS')}
                className="px-2.5 py-1 border border-cyber-pink/30 text-cyber-pink rounded text-[9px] uppercase tracking-wider shrink-0 hover:bg-cyber-pink/10"
              >
                [ SKILLS ]
              </button>
              <button 
                onClick={() => handleSendMessage('GET_PROJECTS')}
                className="px-2.5 py-1 border border-cyber-purple/30 text-cyber-purple rounded text-[9px] uppercase tracking-wider shrink-0 hover:bg-cyber-purple/10"
              >
                [ REPOS ]
              </button>
              <button 
                onClick={() => handleSendMessage('SECURE_NIST')}
                className="px-2.5 py-1 border border-cyber-cyan/30 text-cyber-cyan rounded text-[9px] uppercase tracking-wider shrink-0 hover:bg-cyber-cyan/10"
              >
                [ ACADEMICS ]
              </button>
            </div>

            {/* Input Deck prompt */}
            <div className="p-3 border-t border-cyber-cyan/25 bg-black/40 flex gap-2 items-center">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
                placeholder="Type console command (E.g. Help)..."
                className="flex-1 bg-black/60 border border-cyber-cyan/20 focus:border-cyber-cyan focus:outline-none rounded-lg px-3 py-2 text-white text-[10px] placeholder-gray-600"
              />
              <button
                onClick={() => handleSendMessage(inputValue)}
                className="p-2 border border-cyber-cyan text-cyber-cyan rounded-lg hover:bg-cyber-cyan hover:text-black transition-colors"
              >
                <Send size={12} />
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIHelper;
