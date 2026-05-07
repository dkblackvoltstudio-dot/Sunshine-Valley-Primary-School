import { motion } from 'motion/react';
import { BookOpen, Palette, Trophy, Laptop } from 'lucide-react';

export default function Features() {
  const features = [
    {
      title: 'Strong Academics',
      description: 'CBSE curriculum enriched with activity-based learning that makes every subject exciting and meaningful.',
      icon: <BookOpen className="w-8 h-8 text-blue-500" />,
      color: 'bg-blue-50',
    },
    {
      title: 'Creative Arts',
      description: 'Dedicated studios for art, music, and drama — because imagination is the foundation of intelligence.',
      icon: <Palette className="w-8 h-8 text-pink-500" />,
      color: 'bg-pink-50',
    },
    {
      title: 'Sports & Fitness',
      description: 'State-of-the-art playgrounds and trained coaches helping children build confidence through sport.',
      icon: <Trophy className="w-8 h-8 text-orange-500" />,
      color: 'bg-orange-50',
    },
    {
      title: 'Smart Classrooms',
      description: 'Technology-integrated teaching with smart boards and coding labs, preparing students for tomorrow.',
      icon: <Laptop className="w-8 h-8 text-teal-500" />,
      color: 'bg-teal-50',
    },
  ];

  return (
    <section id="why-us" className="py-24 px-6 bg-[#fffcf7] relative overflow-hidden">
      {/* Decorative Blur Blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-school-yellow/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-school-teal/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto text-center mb-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-black text-slate-900 mb-6"
        >
          Why <span className="text-school-coral">Us</span>?
        </motion.h2>
        <div className="w-24 h-2 bg-school-coral mx-auto rounded-full mb-8" />
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-slate-500 font-bold max-w-2xl mx-auto italic"
        >
          Providing a holistic learning environment where imagination meets intelligence.
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            whileHover={{ y: -20 }}
            className="group relative bg-white p-10 rounded-[48px] school-card-shadow flex flex-col items-center text-center transition-all duration-300 hover:shadow-3xl hover:shadow-slate-200"
          >
            {/* Color Wash Overlay */}
            <div className={`absolute inset-0 rounded-[48px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br ${feature.color.replace('bg-', 'from-')}/20 to-transparent pointer-events-none`} />

            <div className={`w-24 h-24 ${feature.color} rounded-3xl flex items-center justify-center mb-8 scale-100 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-sm relative z-10`}>
              {feature.icon}
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-4 relative z-10">{feature.title}</h3>
            <p className="text-slate-500 leading-relaxed font-bold text-base relative z-10">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
