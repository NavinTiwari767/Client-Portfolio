import { motion } from 'framer-motion';
import { useContext } from 'react';

const ContentArea = ({ children, title, subtitle }) => {
  // Check if we're in dark mode by checking document class
  const isDark = document.documentElement.classList.contains('dark');
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="p-4 pt-16 md:p-8 h-full overflow-y-auto"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Header */}
        <div className="mb-0 border-l-4 border-primary pl-6 w-full text-center"> 
          <h1 className="text-4xl md:text-5xl font-display font-bold dark:text-white text-slate-900 mb-2 tracking-tight transition-colors duration-300">
            {title}
          </h1>
          {subtitle && (
            <p className="dark:text-gray-400 text-slate-600 text-lg flex items-center justify-center gap-2 transition-colors duration-300"> {/* Center the subtitle */}
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              {subtitle}
            </p>
          )}
        </div>

        {/* Content Body */}
        <div className="flex-1 relative w-full mt-8"> {/* Ensure content takes full width */}
          {children}
        </div>

        {/* Floating Decoration */}
        <div className="absolute top-0 right-0 -z-10 opacity-20 pointer-events-none">
          <div className="w-64 h-64 bg-primary/20 rounded-full blur-[100px] animate-blob"></div>
        </div>
      </div>
    </motion.div>
  );
};

export default ContentArea;
