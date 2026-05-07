import { motion } from 'motion/react';
import { Theater, Music, Trophy, Brush, Dumbbell, Microscope } from 'lucide-react';

export default function Activities() {
  const activities = [
    { name: 'Drama Club', emoji: '🎭', color: 'bg-indigo-50' },
    { name: 'Music Band', emoji: '🎸', color: 'bg-purple-50' },
    { name: 'Football', emoji: '⚽', color: 'bg-blue-50' },
    { name: 'Painting', emoji: '🎨', color: 'bg-pink-50' },
    { name: 'Gymnastics', emoji: '🤸', color: 'bg-orange-50' },
    { name: 'Science Fair', emoji: '🔬', color: 'bg-teal-50' },
    { name: 'Book Club', emoji: '📖', color: 'bg-yellow-50' },
    { name: 'Coding', emoji: '💻', color: 'bg-slate-50' },
  ];

  return (
    <section id="activities" className="py-24 px-6 bg-school-cream relative overflow-hidden">
      <div className="max-w-6xl mx-auto bg-white/60 backdrop-blur-md p-10 lg:p-20 rounded-[64px] border border-white/80 school-card-shadow relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-slate-900 mb-6"
          >
            Life @ <span className="text-school-teal">Sunshine</span>
          </motion.h2>
          <div className="w-24 h-2 bg-school-teal mx-auto rounded-full mb-8" />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-500 font-bold italic"
          >
            Beyond the classroom — where memories are made.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {activities.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ 
                scale: 1.05, 
                rotate: [0, -2, 2, 0],
                transition: { duration: 0.3 }
              }}
              className={`${activity.color} p-8 rounded-[40px] flex flex-col items-center justify-center gap-4 transition-all hover:shadow-xl hover:shadow-slate-200 cursor-pointer`}
            >
              <div className="text-5xl mb-2">{activity.emoji}</div>
              <span className="font-black text-slate-700 text-lg">{activity.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
