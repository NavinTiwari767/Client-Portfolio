import ContentArea from './ContentArea';
import { motion } from 'framer-motion';
import { Trophy, Award, Star, Medal } from 'lucide-react';
import { translations } from '../translations';

const Achievements = ({ language = 'EN', isDark = true }) => {
  const t = translations[language];
  
  const achievements = [
    {
      title: 'Best Project Award',
      organization: 'NIST University',
      date: '2024',
      description: 'Received recognition for outstanding final year project in web development',
      icon: Trophy,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10'
    },
    {
      title: 'Hackathon Winner',
      organization: 'Tech Fest 2023',
      date: '2023',
      description: 'First place in 24-hour coding challenge with innovative solution',
      icon: Medal,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10'
    },
    {
      title: 'Academic Excellence',
      organization: 'NIST University',
      date: '2023',
      description: 'Maintained consistent academic performance throughout the program',
      icon: Star,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10'
    },
    {
      title: 'Open Source Contributor',
      organization: 'GitHub',
      date: '2022-Present',
      description: 'Active contributor to various open-source projects',
      icon: Award,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10'
    }
  ];

  return (
    <ContentArea title={t.achievementsTitle} subtitle={t.milestonesRecognition}>
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`${isDark ? 'bg-[#1a1a1a]' : 'bg-white/90'} p-6 rounded-2xl border ${isDark ? 'border-white/5' : 'border-stone-200'} hover:border-primary/50 transition-all group shadow-lg`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 ${achievement.bgColor} rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                    <Icon className={achievement.color} size={24} />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-800'} group-hover:text-primary transition-colors`}>
                        {achievement.title}
                      </h3>
                      <span className={`text-xs font-mono px-2 py-1 ${isDark ? 'bg-white/5' : 'bg-stone-100'} rounded text-primary shrink-0 ml-2 transition-colors duration-300`}>
                        {achievement.date}
                      </span>
                    </div>
                    
                    <p className="text-primary text-sm font-medium mb-2">{achievement.organization}</p>
                    <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm leading-relaxed transition-colors duration-300`}>
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </ContentArea>
  );
};

export default Achievements;
