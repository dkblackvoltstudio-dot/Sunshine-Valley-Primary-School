import { motion } from 'motion/react';

export default function Testimonials() {
  const testimonials = [
    {
      name: "Radhika Sharma",
      role: "Parent of Grade 2 Student",
      emoji: "👩‍💼",
      text: "Sunshine Valley has been a second home for my daughter. The teachers are incredibly caring and the curriculum is very engaging."
    },
    {
      name: "Amit Gupta",
      role: "Parent of Grade 4 Student",
      emoji: "👨‍💻",
      text: "I've seen a massive improvement in my son's confidence. The focus on arts and sports alongside academics is exactly what we wanted."
    },
    {
      name: "Priya Das",
      role: "Parent of Kindergarten Student",
      emoji: "👩‍⚕️",
      text: "The best school in Durgapur! The smart classrooms and playful teaching methods make learning so much fun for the little ones."
    }
  ];

  return (
    <section className="py-24 px-6 bg-slate-900 overflow-hidden relative">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-white mb-4"
          >
            What Parents Say
          </motion.h2>
          <div className="w-24 h-2 bg-school-teal mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 backdrop-blur-md p-8 rounded-[40px] border border-white/10 hover:bg-white/10 transition-all group"
            >
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform">{t.emoji}</div>
              <p className="text-slate-300 italic mb-8 text-lg font-medium leading-relaxed leading-relaxed">
                "{t.text}"
              </p>
              <div>
                <h4 className="text-white font-black text-xl">{t.name}</h4>
                <p className="text-school-teal font-bold text-sm uppercase tracking-wider">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
