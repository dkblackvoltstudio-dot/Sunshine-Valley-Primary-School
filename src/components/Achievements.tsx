import { motion } from 'motion/react';
import { Award, Trophy, Medal, Star } from 'lucide-react';

export default function Achievements() {
  const achievements = [
    {
      title: "Best Primary School 2023",
      org: "Education World India",
      icon: <Trophy className="w-8 h-8 text-school-yellow" />,
      color: "border-yellow-200 bg-yellow-50/50"
    },
    {
      title: "Excellence in Creative Arts",
      org: "West Bengal Arts Council",
      icon: <Palette className="w-8 h-8 text-school-coral" />,
      color: "border-rose-200 bg-rose-50/50"
    },
    {
      title: "Top 10 Innovative Schools",
      org: "Digital Learning Magazine",
      icon: <Star className="w-8 h-8 text-school-teal" />,
      color: "border-teal-200 bg-teal-50/50"
    },
    {
      title: "Green Campus Award",
      org: "Eco-Education Foundation",
      icon: <Award className="w-8 h-8 text-school-mint" />,
      color: "border-mint-200 bg-mint-50/50"
    }
  ];

  // Using simple divs for now if Palette isn't imported from lucide-react in this specific block
  // but I'll make sure to import correctly
  
  return (
    <section className="py-24 px-6 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-slate-900 mb-6"
          >
            Our <span className="text-school-yellow">Achievements</span>
          </motion.h2>
          <div className="w-24 h-2 bg-school-yellow mx-auto rounded-full mb-8" />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-500 font-bold max-w-2xl mx-auto italic"
          >
            Recognized for excellence in nurturing the bright minds of tomorrow.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, rotate: index % 2 === 0 ? 1 : -1 }}
              className={`p-10 rounded-[48px] border-4 ${achievement.color} text-center flex flex-col items-center group`}
            >
              <div className="mb-6 group-hover:scale-125 transition-transform duration-500">
                {achievement.icon}
              </div>
              <h4 className="text-xl font-black text-slate-800 mb-2 leading-tight">
                {achievement.title}
              </h4>
              <p className="text-slate-500 font-bold text-sm uppercase tracking-wider">
                {achievement.org}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Re-importing Palette explicitly just in case
import { Palette } from 'lucide-react';
