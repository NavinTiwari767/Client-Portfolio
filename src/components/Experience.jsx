import ContentArea from './ContentArea';
import { motion } from 'framer-motion';
import { translations } from '../translations';

const Experience = ({ language = 'EN', isDark = true }) => {
  const t = translations[language];
  
  return (
    <ContentArea title={t.experienceTitle} subtitle={t.myProfessionalJourney}>
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Experience Item 1 */}
        <div className={`relative pl-8 border-l ${isDark ? 'border-white/10' : 'border-stone-300'} ml-4 transition-colors duration-300`}>
          <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 ${isDark ? 'border-black' : 'border-stone-50'} transition-colors duration-300`}></div>
          
          <div className={`${isDark ? 'bg-[#1a1a1a]' : 'bg-white/90'} p-6 rounded-2xl border ${isDark ? 'border-white/5' : 'border-stone-200'} hover:border-primary/50 transition-all group mb-8 shadow-lg`}>
            <div className="flex flex-col md:flex-row justify-between md:items-center mb-4">
              <div>
                <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-800'} group-hover:text-primary transition-colors`}>Frontend Developer Intern</h3>
                <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm transition-colors duration-300`}>Tech Solutions Inc.</p>
              </div>
              <span className={`text-xs font-mono px-3 py-1 ${isDark ? 'bg-white/5' : 'bg-stone-100'} rounded-full text-primary mt-2 md:mt-0 w-fit transition-colors duration-300`}>2024 - Present</span>
            </div>
            
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4 leading-relaxed text-sm transition-colors duration-300`}>
              Developing responsive web interfaces using React.js and Tailwind CSS. Collaborating with senior developers to implement new features and optimize performance.
            </p>
            
            <div className="flex flex-wrap gap-2">
              <span className={`px-3 py-1 ${isDark ? 'bg-black/30' : 'bg-stone-100'} rounded-full text-xs ${isDark ? 'text-gray-400' : 'text-gray-700'} transition-colors duration-300`}>React</span>
              <span className={`px-3 py-1 ${isDark ? 'bg-black/30' : 'bg-stone-100'} rounded-full text-xs ${isDark ? 'text-gray-400' : 'text-gray-700'} transition-colors duration-300`}>Tailwind</span>
              <span className={`px-3 py-1 ${isDark ? 'bg-black/30' : 'bg-stone-100'} rounded-full text-xs ${isDark ? 'text-gray-400' : 'text-gray-700'} transition-colors duration-300`}>Git</span>
            </div>
          </div>
        </div>

         {/* Experience Item 2 */}
         <div className={`relative pl-8 border-l ${isDark ? 'border-white/10' : 'border-stone-300'} ml-4 transition-colors duration-300`}>
          <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-600 border-4 ${isDark ? 'border-black' : 'border-stone-50'} transition-colors duration-300`}></div>
          
          <div className={`${isDark ? 'bg-[#1a1a1a]' : 'bg-white/90'} p-6 rounded-2xl border ${isDark ? 'border-white/5' : 'border-stone-200'} hover:border-primary/50 transition-all group shadow-lg`}>
            <div className="flex flex-col md:flex-row justify-between md:items-center mb-4">
              <div>
                <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-800'} group-hover:text-primary transition-colors`}>Freelance Web Developer</h3>
                <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm transition-colors duration-300`}>Self-Employed</p>
              </div>
              <span className={`text-xs font-mono px-3 py-1 ${isDark ? 'bg-white/5 text-gray-400' : 'bg-stone-100 text-gray-600'} rounded-full mt-2 md:mt-0 w-fit transition-colors duration-300`}>2023 - 2024</span>
            </div>
            
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4 leading-relaxed text-sm transition-colors duration-300`}>
              Built custom websites for small businesses and personal portfolios. Managed client requirements and delivered projects on time.
            </p>
            
            <div className="flex flex-wrap gap-2">
              <span className={`px-3 py-1 ${isDark ? 'bg-black/30' : 'bg-stone-100'} rounded-full text-xs ${isDark ? 'text-gray-400' : 'text-gray-700'} transition-colors duration-300`}>HTML/CSS</span>
              <span className={`px-3 py-1 ${isDark ? 'bg-black/30' : 'bg-stone-100'} rounded-full text-xs ${isDark ? 'text-gray-400' : 'text-gray-700'} transition-colors duration-300`}>WordPress</span>
              <span className={`px-3 py-1 ${isDark ? 'bg-black/30' : 'bg-stone-100'} rounded-full text-xs ${isDark ? 'text-gray-400' : 'text-gray-700'} transition-colors duration-300`}>JS</span>
            </div>
          </div>
        </div>
      </div>
    </ContentArea>
  );
};

export default Experience;
