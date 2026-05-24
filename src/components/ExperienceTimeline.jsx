import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Briefcase, Calendar, MapPin, Award } from 'lucide-react';

const TimelineCard = ({ item, index, isInView, isDark }) => {
  const Icon = item.icon;
  const isEven = index % 2 === 0;

  return (
    <div className={`relative flex flex-col md:flex-row items-center md:justify-between w-full mb-12 ${
      isEven ? 'md:flex-row-reverse' : ''
    }`}>
      
      {/* Central Timeline pulsing motherboard node */}
      <div className="absolute left-4 md:left-1/2 md:-ml-3.5 top-0 w-7 h-7 rounded-full dark:bg-[#030303] bg-[#f0f9ff] border-2 border-cyber-cyan z-20 flex items-center justify-center shadow-[0_0_10px_#00f0ff]">
        <div className="w-2.5 h-2.5 rounded-full bg-cyber-pink animate-pulse"></div>
      </div>

      {/* Spacing holder column on desktop */}
      <div className="hidden md:block w-[45%]"></div>

      {/* Card timeline content block */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? 50 : -50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.15 }}
        className="w-[90%] md:w-[45%] ml-12 md:ml-0 dark:bg-black/40 bg-white border dark:border-cyber-cyan/10 border-slate-200 hover:dark:border-cyber-cyan/40 hover:border-cyber-cyan/30 p-6 rounded-2xl dark:shadow-lg shadow-sm relative group transition-all duration-300"
      >
        {/* Holographic glowing scanline overlay */}
        <div className="absolute inset-0 bg-cyber-cyan/5 shadow-[0_0_10px_rgba(0,240,255,0.02)] hologram-scanner rounded-2xl"></div>

        {/* Side neon tag markup */}
        <div className="absolute top-4 right-4 text-[8px] font-mono dark:text-gray-500 text-slate-500 uppercase tracking-widest group-hover:text-cyber-pink">
          {item.type}
        </div>

        {/* Header content */}
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
            item.type === 'experience' ? 'bg-cyber-cyan/10 text-cyber-cyan' : 'bg-cyber-pink/10 text-cyber-pink'
          }`}>
            <Icon size={20} />
          </div>
          <div>
            <h3 className="text-base font-display font-black dark:text-white text-slate-900 group-hover:text-cyber-cyan transition-colors uppercase tracking-wider">
              {item.title}
            </h3>
            <p className="dark:text-gray-400 text-slate-600 font-mono text-[11px]">
              {item.subtitle}
            </p>
          </div>
        </div>

        {/* Calendar and location logs */}
        <div className="flex flex-wrap gap-4 font-mono text-[10px] dark:text-gray-500 text-slate-500 mb-3 border-b dark:border-cyber-cyan/10 border-slate-200 pb-3">
          <span className="flex items-center gap-1">
            <Calendar size={11} />
            {item.date}
          </span>
          {item.location && (
            <span className="flex items-center gap-1">
              <MapPin size={11} />
              {item.location}
            </span>
          )}
        </div>

        {/* Description dossier body */}
        <p className="dark:text-gray-400 text-slate-700 font-mono text-[11px] leading-relaxed">
          {item.description}
        </p>

        {/* Dynamic skills tag footer */}
        <div className="flex flex-wrap gap-1 mt-4">
          {item.tags.map((tag) => (
            <span 
              key={tag} 
              className="text-[8px] font-mono px-2 py-0.5 rounded border dark:border-cyber-cyan/10 border-slate-200 dark:bg-black/40 bg-slate-50 dark:text-gray-500 text-slate-600"
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

const ExperienceTimeline = ({ isDark = true }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const timelineData = [
    {
      type: 'experience',
      title: 'Frontend Developer Intern',
      subtitle: 'Tech Solutions Inc.',
      date: '2024 - Present',
      location: 'India // Remote',
      description: 'Engineering highly responsive MERN layouts and Tailwind styling hierarchies. Cooperating with operational engineers to debug browser performance scripts and configure custom state engines.',
      icon: Briefcase,
      tags: ['React', 'Tailwind', 'State_Engines', 'Performance']
    },
    {
      type: 'education',
      title: 'B.Tech in Computer Science',
      subtitle: 'NIST University',
      date: '2022 - 2026',
      location: 'Berhampur, India',
      description: 'Focusing on algorithmic matrices, structural logic nodes, and relational database systems. Running hands-on programming diagnostic research in web paradigms and MERN frameworks.',
      icon: GraduationCap,
      tags: ['Algorithms', 'Data_Structures', 'Operating_Systems', 'DBMS']
    },
    {
      type: 'experience',
      title: 'Freelance Web Architect',
      subtitle: 'Self-Employed',
      date: '2023 - 2024',
      location: 'Freelance Deck',
      description: 'Delivering custom reactive layouts and operational templates for small-scale corporate infrastructures. Overseeing customer requirements, logic testing, and cloud deployments.',
      icon: Award,
      tags: ['HTML5', 'Vanilla_CSS', 'JS_ES6', 'WordPress']
    },
    {
      type: 'education',
      title: 'Higher Secondary Education',
      subtitle: 'Senior Secondary School',
      date: '2020 - 2022',
      location: 'Science Stream',
      description: 'Acquiring core foundational competencies in Advanced Mathematics, Physics models, and Analytical Chemistry equations.',
      icon: GraduationCap,
      tags: ['Mathematics', 'Physics', 'Chemistry', 'Logic']
    }
  ];

  return (
    <section 
      id="timeline" 
      className="py-24 relative overflow-hidden px-6"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 border-l-4 border-cyber-pink pl-6">
          <h2 className="text-3xl sm:text-5xl font-display font-black dark:text-white text-slate-900 tracking-wider uppercase">
            [ <span className="text-cyber-pink glitch-text" data-text="OS_HISTORY_LOG">OS_HISTORY_LOG</span> ]
          </h2>
          <p className="dark:text-cyber-cyan text-cyber-purple text-xs sm:text-sm font-mono tracking-widest uppercase mt-2">
            Timeline dossier // Academic & Professional milestones
          </p>
        </div>

        {/* Central Vertical Connector System */}
        <div className="relative w-full mt-12 flex flex-col items-center">
          
          {/* Laser central glowing cable line */}
          <div className="absolute left-[29px] md:left-1/2 md:-ml-0.5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyber-cyan via-cyber-purple to-cyber-pink opacity-45 shadow-[0_0_10px_rgba(0,240,255,0.3)]"></div>

          {timelineData.map((item, index) => (
            <TimelineCard 
              key={index} 
              item={item} 
              index={index} 
              isInView={isInView}
              isDark={isDark}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;
