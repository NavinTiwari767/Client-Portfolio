import { useRef } from 'react';
import { motion, useMotionValue, useTransform, useInView } from 'framer-motion';
import { Database, Code2, Cpu, Terminal, Layers, Globe, ShieldCheck, GitBranch } from 'lucide-react';
import { translations } from '../translations';

// High-fidelity 3D Perspective Tilt Skill Card Component
const SkillCard = ({ skill, isDark }) => {
  const cardRef = useRef(null);
  const Icon = skill.icon;

  // Motion values for coordinate-based 3D rotation
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Map coordinate offsets to angle rotations
  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Calculate relative mouse position from card center
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    // Smooth reset
    x.set(0);
    y.set(0);
  };

  const isNextJS = skill.id === 'nextjs';
  const displayColor = isNextJS ? (isDark ? 'text-white' : 'text-slate-900') : skill.color;
  const displayBgColor = isNextJS ? (isDark ? 'bg-white/10' : 'bg-slate-200') : skill.bgColor;
  const displayBarColor = isNextJS ? (isDark ? 'bg-white' : 'bg-slate-800') : skill.barColor;
  const displayGlowBorder = isNextJS ? (isDark ? 'border-white/20 hover:border-white hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]' : 'border-slate-200 hover:border-slate-500 hover:shadow-md') : skill.glowBorder;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000
      }}
      whileHover={{ scale: 1.03 }}
      className={`relative dark:bg-black/40 bg-white border dark:border-white/10 border-slate-200 rounded-2xl p-6 transition-all duration-300 group cursor-pointer ${displayGlowBorder} shadow-sm dark:shadow-lg flex flex-col justify-between h-[180px] overflow-hidden`}
    >
      {/* Glitchy laser telemetry overlays inside the card */}
      <div className="absolute top-2 right-2 font-mono text-[8px] dark:text-gray-500 text-slate-500 uppercase tracking-widest pointer-events-none group-hover:text-cyber-pink">
        SYS_NODE_{skill.level}%
      </div>
      <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br from-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-tl-full pointer-events-none"></div>

      {/* Card Header: Icon + Name */}
      <div style={{ transform: "translateZ(50px)" }} className="flex items-start gap-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(0,0,0,0.3)] dark:shadow-none transition-transform group-hover:scale-110 duration-500 ${displayBgColor} ${displayColor}`}>
          <Icon size={24} />
        </div>
        <div>
          <h4 className="text-base font-display font-black dark:text-white text-slate-900 group-hover:text-cyber-cyan transition-colors uppercase tracking-wider">
            {skill.name}
          </h4>
          <span className="text-[10px] dark:text-gray-500 text-slate-500 font-mono tracking-widest uppercase">
            {skill.category}
          </span>
        </div>
      </div>

      {/* Progress Bar with glowing indicator */}
      <div style={{ transform: "translateZ(30px)" }} className="space-y-2 mt-auto">
        <div className="flex justify-between font-mono text-[10px] dark:text-gray-400 text-slate-600">
          <span>Proficiency_Eng</span>
          <span className={`${displayColor} font-bold`}>{skill.level}%</span>
        </div>
        
        {/* Dynamic bar */}
        <div className="h-2 dark:bg-black/60 bg-slate-200/80 rounded-full border dark:border-white/5 border-slate-300/30 overflow-hidden p-0.5 relative">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.1 }}
            className={`h-full rounded-full ${displayBarColor}`}
          />
        </div>
      </div>
    </motion.div>
  );
};

const Skills = ({ language = 'EN', isDark = true }) => {
  const t = translations[language];
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillsData = [
    {
      id: 'mongodb',
      name: 'MongoDB',
      category: 'Database_Core',
      level: 90,
      icon: Database,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-400/10',
      barColor: 'bg-emerald-400 shadow-[0_0_8px_#34d399]',
      glowBorder: 'border-emerald-400/25 hover:border-emerald-400 hover:shadow-[0_0_20px_rgba(52,211,153,0.15)]'
    },
    {
      id: 'express',
      name: 'Express.js',
      category: 'Server_Router',
      level: 85,
      icon: Terminal,
      color: 'text-purple-400',
      bgColor: 'bg-purple-400/10',
      barColor: 'bg-purple-400 shadow-[0_0_8px_#c084fc]',
      glowBorder: 'border-purple-400/25 hover:border-purple-400 hover:shadow-[0_0_20px_rgba(192,132,252,0.15)]'
    },
    {
      id: 'react',
      name: 'React.js',
      category: 'Interface_Engine',
      level: 95,
      icon: Cpu,
      color: 'text-cyber-cyan',
      bgColor: 'bg-cyber-cyan/10',
      barColor: 'bg-cyber-cyan shadow-[0_0_8px_#00f0ff]',
      glowBorder: 'border-cyber-cyan/25 hover:border-cyber-cyan hover:shadow-[0_0_20px_rgba(0,240,255,0.15)]'
    },
    {
      id: 'node',
      name: 'Node.js',
      category: 'Runtime_Kernel',
      level: 88,
      icon: Code2,
      color: 'text-lime-400',
      bgColor: 'bg-lime-400/10',
      barColor: 'bg-lime-400 shadow-[0_0_8px_#a3e635]',
      glowBorder: 'border-lime-400/25 hover:border-lime-400 hover:shadow-[0_0_20px_rgba(163,230,53,0.15)]'
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      category: 'Script_Compiler',
      level: 92,
      icon: Globe,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-400/10',
      barColor: 'bg-yellow-400 shadow-[0_0_8px_#facc15]',
      glowBorder: 'border-yellow-400/25 hover:border-yellow-400 hover:shadow-[0_0_20px_rgba(250,204,21,0.15)]'
    },
    {
      id: 'nextjs',
      name: 'Next.js',
      category: 'Production_Stack',
      level: 85,
      icon: Layers,
      color: 'text-white',
      bgColor: 'bg-white/10',
      barColor: 'bg-white shadow-[0_0_8px_#ffffff]',
      glowBorder: 'border-white/20 hover:border-white hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]'
    },
    {
      id: 'tailwind',
      name: 'Tailwind CSS',
      category: 'Utility_Stylesheet',
      level: 95,
      icon: ShieldCheck,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-400/10',
      barColor: 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]',
      glowBorder: 'border-cyan-400/25 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)]'
    },
    {
      id: 'github',
      name: 'Git & GitHub',
      category: 'Version_Control',
      level: 90,
      icon: GitBranch,
      color: 'text-cyber-pink',
      bgColor: 'bg-cyber-pink/10',
      barColor: 'bg-cyber-pink shadow-[0_0_8px_#ff007f]',
      glowBorder: 'border-cyber-pink/25 hover:border-cyber-pink hover:shadow-[0_0_20px_rgba(255,0,127,0.15)]'
    }
  ];

  return (
    <section 
      id="skills" 
      className="py-24 relative overflow-hidden px-6"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 border-l-4 border-cyber-pink pl-6">
          <h2 className="text-3xl sm:text-5xl font-display font-black dark:text-white text-slate-900 tracking-wider uppercase">
            [ <span className="text-cyber-pink glitch-text" data-text="CORE_CAPABILITIES">CORE_CAPABILITIES</span> ]
          </h2>
          <p className="dark:text-cyber-cyan text-cyber-purple text-xs sm:text-sm font-mono tracking-widest uppercase mt-2">
            MERN Engineering // Operational Skill matrix
          </p>
        </div>

        {/* 3D Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillsData.map((skill, index) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <SkillCard skill={skill} isDark={isDark} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
