import { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useInView } from 'framer-motion';
import { Github, ExternalLink, Terminal, FolderKanban, Cpu, Database } from 'lucide-react';
import { translations } from '../translations';

// High-fidelity 3D Perspective Tilt Project Card
const ProjectCard = ({ project, index, isInView, isDark }) => {
  const cardRef = useRef(null);

  // Mouse tilt tracking values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-150, 150], [10, -10]);
  const rotateY = useTransform(x, [-150, 150], [-10, 10]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000
      }}
      whileHover={{ scale: 1.02 }}
      className="group relative dark:bg-[#0a0a0f] bg-white border dark:border-cyber-cyan/20 border-slate-200 hover:border-cyber-pink rounded-2xl overflow-hidden dark:shadow-[0_5px_15px_rgba(0,0,0,0.4)] shadow-sm hover:shadow-md hover:dark:shadow-[0_0_25px_rgba(255,0,127,0.25)] hover:shadow-[0_0_20px_rgba(255,0,127,0.15)] transition-all duration-300 flex flex-col h-[400px]"
    >
      {/* Glitching Laser Scanner Bar */}
      <div className="absolute left-0 right-0 h-0.5 bg-cyber-pink shadow-[0_0_8px_#ff007f] hologram-scanner rounded z-20"></div>

      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 dark:border-cyber-cyan border-cyber-purple z-20"></div>
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 dark:border-cyber-cyan border-cyber-purple z-20"></div>

      {/* Project Image Frame with overlays */}
      <div style={{ transform: "translateZ(30px)" }} className="relative h-48 w-full overflow-hidden shrink-0 bg-black/40">
        
        {/* CRT Scanline mesh overlay */}
        <div className="absolute inset-0 cyber-scanlines opacity-20 pointer-events-none z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] to-transparent opacity-80 z-10"></div>

        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 opacity-70 group-hover:opacity-100"
        />

        {/* Hover slide-in holographic deck trigger */}
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-[10px] text-cyber-cyan font-mono tracking-widest uppercase mb-1">
            Establish Secure Uplink
          </span>
          <div className="flex gap-4">
            <a 
              href={project.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-4 py-2 border border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan hover:text-black font-mono text-[10px] uppercase tracking-widest transition-all rounded shadow-[0_0_10px_rgba(0,240,255,0.2)]"
            >
              [ REPO_UPLINK ]
            </a>
            <a 
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 border border-cyber-pink text-cyber-pink hover:bg-cyber-pink hover:text-black font-mono text-[10px] uppercase tracking-widest transition-all rounded shadow-[0_0_10px_rgba(255,0,127,0.2)]"
            >
              [ STAGE_LIVE ]
            </a>
          </div>
        </div>
      </div>

      {/* Project details card body */}
      <div style={{ transform: "translateZ(50px)" }} className="p-6 flex flex-col justify-between flex-1 relative">
        
        <div className="space-y-3">
          <div className="flex justify-between items-center text-[10px] font-mono">
            <span className="text-cyber-pink font-bold uppercase tracking-widest">{project.category}</span>
            <span className="dark:text-gray-500 text-slate-500">SYS_DATAPACK</span>
          </div>

          <h3 className="text-xl font-display font-black dark:text-white text-slate-900 group-hover:text-cyber-cyan transition-colors uppercase tracking-wider">
            {project.title}
          </h3>

          <p className="dark:text-gray-400 text-slate-600 font-mono text-[11px] leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>

        {/* Tech tags capsule deck */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {project.tags.map((tag) => (
            <span 
              key={tag} 
              className="text-[9px] font-mono px-2 py-0.5 rounded border dark:border-cyber-cyan/15 border-cyber-purple/20 dark:bg-cyber-cyan/5 bg-cyber-purple/5 dark:text-cyber-cyan text-cyber-purple uppercase tracking-wider"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = ({ language = 'EN', isDark = true }) => {
  const t = translations[language];
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [activeFilter, setActiveFilter] = useState('ALL');

  const projects = [
    {
      title: 'Hacker Cyber E-Commerce',
      description: 'Production-ready MERN e-commerce application equipped with a cyberpunk visual panel. Scalable payment gateways integrated alongside structured data encryption hooks.',
      tags: ['React', 'Tailwind', 'Node.js', 'MongoDB', 'Express'],
      category: 'Web App',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80',
      github: 'https://github.com/Ritika062',
      live: '#'
    },
    {
      title: 'Holographic Interactive Portfolio',
      description: 'Stunning premium developer showcase designed around complex coordinate matrix animations, Web Audio synthesizers, and real-time canvas digital rain cascades.',
      tags: ['React', 'Framer Motion', 'Three.js', 'Tailwind', 'Canvas'],
      category: 'Website',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      github: 'https://github.com/Ritika062',
      live: '#'
    },
    {
      title: 'Task Terminal Dashboard',
      description: 'Collaborative MERN database dossier managing real-time security clearances and encrypted workflows, using custom socket channels for high speed connection.',
      tags: ['React', 'Firebase', 'Node.js', 'MongoDB', 'Sockets'],
      category: 'Web App',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80',
      github: 'https://github.com/Ritika062',
      live: '#'
    }
  ];

  const filteredProjects = activeFilter === 'ALL' 
    ? projects 
    : projects.filter(p => p.category.toUpperCase().replace(' ', '_') === activeFilter);

  const filters = [
    { code: 'ALL', label: 'ALL_MODULES (3)' },
    { code: 'WEB_APP', label: 'WEB_APPLICATIONS (2)' },
    { code: 'WEBSITE', label: 'WEBSITES (1)' }
  ];

  return (
    <section 
      id="projects" 
      className="py-24 relative overflow-hidden px-6"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 border-l-4 border-cyber-cyan pl-6">
          <h2 className="text-3xl sm:text-5xl font-display font-black dark:text-white text-slate-900 tracking-wider uppercase">
            [ <span className="text-cyber-cyan glitch-text" data-text="TACTICAL_MODULES">TACTICAL_MODULES</span> ]
          </h2>
          <p className="text-cyber-pink text-xs sm:text-sm font-mono tracking-widest uppercase mt-2">
            Showcase Dossier // Production code repositories
          </p>
        </div>

        {/* Dynamic Filters Platform */}
        <div className="flex gap-3 mb-10 overflow-x-auto pb-2 font-mono text-[10px]">
          {filters.map((filter) => (
            <button
              key={filter.code}
              onClick={() => setActiveFilter(filter.code)}
              className={`px-4 py-2 border rounded transition-all whitespace-nowrap tracking-wider uppercase ${
                activeFilter === filter.code
                  ? 'dark:border-cyber-cyan border-cyber-purple dark:text-cyber-cyan text-cyber-purple dark:bg-cyber-cyan/10 bg-cyber-purple/5 dark:shadow-neon-cyan shadow-sm font-bold'
                  : 'dark:border-cyber-cyan/15 border-slate-200 dark:text-gray-500 text-slate-600 hover:dark:text-white hover:text-slate-900 hover:border-cyber-cyan/45'
              }`}
            >
              [ {filter.label} ]
            </button>
          ))}
        </div>

        {/* Projects Tactical Dossier Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard 
              key={index} 
              project={project} 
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

export default Projects;
