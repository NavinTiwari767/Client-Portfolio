import ContentArea from './ContentArea';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import { translations } from '../translations';

const Education = ({ language = 'EN', isDark = true }) => {
  const t = translations[language];
  
  return (
    <ContentArea title={t.education} subtitle={t.myAcademicJourney}>
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Education Item 1 */}
        <div className={`relative pl-8 border-l ${isDark ? 'border-white/10' : 'border-stone-300'} ml-4 transition-colors duration-300`}>
          <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 ${isDark ? 'border-black' : 'border-stone-50'} transition-colors duration-300`}></div>
          
          <div className={`${isDark ? 'bg-[#1a1a1a]' : 'bg-white/90'} p-6 rounded-2xl border ${isDark ? 'border-white/5' : 'border-stone-200'} hover:border-primary/50 transition-all group mb-8 shadow-lg`}>
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shrink-0 border-2 border-primary">
                <span className="font-bold text-black text-sm">NIST</span>
              </div>
              
              <div className="flex-1">
                <div className="flex flex-col md:flex-row justify-between md:items-start mb-3">
                  <div>
                    <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-800'} group-hover:text-primary transition-colors`}>Bachelor in Computer Science</h3>
                    <p className="text-primary text-sm font-medium">NIST University</p>
                  </div>
                  <span className={`text-xs font-mono px-3 py-1 ${isDark ? 'bg-white/5' : 'bg-stone-100'} rounded-full text-primary mt-2 md:mt-0 w-fit transition-colors duration-300`}>2022 - 2026</span>
                </div>
                
                <div className={`flex flex-wrap gap-3 mb-3 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} transition-colors duration-300`}>
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    Berhampur, India
                  </span>
                </div>
                
                <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4 leading-relaxed text-sm transition-colors duration-300`}>
                  Focusing on core computer science subjects, data structures, algorithms, and web technologies. Hands-on experience with modern development frameworks and tools.
                </p>
                
                <div className="flex flex-wrap gap-2">
                  <span className={`px-3 py-1 ${isDark ? 'bg-black/30' : 'bg-stone-100'} rounded-full text-xs ${isDark ? 'text-gray-400' : 'text-gray-700'} transition-colors duration-300`}>Data Structures</span>
                  <span className={`px-3 py-1 ${isDark ? 'bg-black/30' : 'bg-stone-100'} rounded-full text-xs ${isDark ? 'text-gray-400' : 'text-gray-700'} transition-colors duration-300`}>Algorithms</span>
                  <span className={`px-3 py-1 ${isDark ? 'bg-black/30' : 'bg-stone-100'} rounded-full text-xs ${isDark ? 'text-gray-400' : 'text-gray-700'} transition-colors duration-300`}>Web Development</span>
                  <span className={`px-3 py-1 ${isDark ? 'bg-black/30' : 'bg-stone-100'} rounded-full text-xs ${isDark ? 'text-gray-400' : 'text-gray-700'} transition-colors duration-300`}>Database Systems</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Education Item 2 */}
        <div className={`relative pl-8 border-l ${isDark ? 'border-white/10' : 'border-stone-300'} ml-4 transition-colors duration-300`}>
          <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-600 border-4 ${isDark ? 'border-black' : 'border-stone-50'} transition-colors duration-300`}></div>
          
          <div className={`${isDark ? 'bg-[#1a1a1a]' : 'bg-white/90'} p-6 rounded-2xl border ${isDark ? 'border-white/5' : 'border-stone-200'} hover:border-primary/50 transition-all group shadow-lg`}>
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shrink-0">
                <GraduationCap className="text-white" size={28} />
              </div>
              
              <div className="flex-1">
                <div className="flex flex-col md:flex-row justify-between md:items-start mb-3">
                  <div>
                    <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-800'} group-hover:text-primary transition-colors`}>Higher Secondary Education</h3>
                    <p className="text-primary text-sm font-medium">Senior Secondary School</p>
                  </div>
                  <span className={`text-xs font-mono px-3 py-1 ${isDark ? 'bg-white/5 text-gray-400' : 'bg-stone-100 text-gray-600'} rounded-full mt-2 md:mt-0 w-fit transition-colors duration-300`}>2020 - 2022</span>
                </div>
                
                <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4 leading-relaxed text-sm transition-colors duration-300`}>
                  Completed higher secondary education with focus on Science and Mathematics. Developed strong foundation in analytical thinking and problem-solving.
                </p>
                
                <div className="flex flex-wrap gap-2">
                  <span className={`px-3 py-1 ${isDark ? 'bg-black/30' : 'bg-stone-100'} rounded-full text-xs ${isDark ? 'text-gray-400' : 'text-gray-700'} transition-colors duration-300`}>Mathematics</span>
                  <span className={`px-3 py-1 ${isDark ? 'bg-black/30' : 'bg-stone-100'} rounded-full text-xs ${isDark ? 'text-gray-400' : 'text-gray-700'} transition-colors duration-300`}>Physics</span>
                  <span className={`px-3 py-1 ${isDark ? 'bg-black/30' : 'bg-stone-100'} rounded-full text-xs ${isDark ? 'text-gray-400' : 'text-gray-700'} transition-colors duration-300`}>Chemistry</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContentArea>
  );
};

export default Education;
