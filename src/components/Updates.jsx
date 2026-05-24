import ContentArea from './ContentArea';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { translations } from '../translations';

const Updates = ({ language = 'EN', isDark = true }) => {
  const t = translations[language];

  const updates = [
    {
      title: 'Started Learning Next.js',
      date: 'Feb 2026',
      category: 'Learning',
      description: 'Diving deep into Next.js 14 and server-side rendering concepts.',
      color: 'bg-blue-500',
      categoryColor: 'text-blue-500'
    },
    {
      title: 'New Project Launch',
      date: 'Jan 2026',
      category: 'Project',
      description: 'Launched a new e-commerce platform with modern features.',
      color: 'bg-green-500',
      categoryColor: 'text-green-500'
    },
    {
      title: 'Blog Post Published',
      date: 'Dec 2025',
      category: 'Writing',
      description: 'Published article on React best practices and performance optimization.',
      color: 'bg-purple-500',
      categoryColor: 'text-purple-500'
    },
    {
      title: 'Completed React Course',
      date: 'Nov 2025',
      category: 'Learning',
      description: 'Successfully completed advanced React development certification.',
      color: 'bg-yellow-500',
      categoryColor: 'text-yellow-500'
    }
  ];

  return (
    <ContentArea title={t.updatesTitle} subtitle={t.latestActivities}>
      <div className="max-w-4xl mx-auto">
        <div className="space-y-4">
          {updates.map((update, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`${isDark ? 'bg-[#1a1a1a] border-white/5' : 'bg-white/90 border-stone-200'} p-6 rounded-2xl border hover:border-primary/50 transition-all group cursor-pointer shadow-sm hover:shadow-md`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-3 h-3 ${update.color} rounded-full mt-2 shrink-0 group-hover:scale-150 transition-transform shadow-[0_0_10px_rgba(0,0,0,0.2)]`}></div>
                
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-800'} group-hover:text-primary transition-colors`}>
                        {update.title}
                      </h3>
                      <span className={`px-2 py-1 ${isDark ? 'bg-white/5' : 'bg-stone-100'} rounded text-xs font-medium ${update.categoryColor} transition-colors`}>
                        {update.category}
                      </span>
                    </div>
                    
                    <div className={`flex items-center gap-2 ${isDark ? 'text-gray-400' : 'text-gray-500'} text-sm mt-1 md:mt-0`}>
                      <Calendar size={14} />
                      <span>{update.date}</span>
                    </div>
                  </div>
                  
                  <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm leading-relaxed transition-colors`}>
                    {update.description}
                  </p>
                </div>
                
                <ArrowRight className={`${isDark ? 'text-gray-600' : 'text-stone-400'} group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0`} size={20} />
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-8 text-center">
          <p className={`${isDark ? 'text-gray-500' : 'text-gray-500'} text-sm`}>
            Stay tuned for more updates! 🚀
          </p>
        </div>
      </div>
    </ContentArea>
  );
};

export default Updates;
