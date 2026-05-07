import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function AdmissionsCTA() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-school-coral to-rose-500 rounded-[64px] p-12 lg:p-24 text-center text-white relative overflow-hidden shadow-3xl shadow-rose-200"
        >
          {/* Decorative Oversized Sun */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute -top-32 -right-32 text-[300px] opacity-10 pointer-events-none"
          >
            ☀️
          </motion.div>

          {/* Content */}
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-5xl lg:text-7xl font-black mb-8 leading-tight">
              Ready to <span className="italic">Glow</span> with Us?
            </h2>
            <p className="text-xl lg:text-2xl font-bold opacity-90 mb-12 leading-relaxed">
              Admissions for the 2025-26 academic year are now open. Start your journey with Sunshine Valley today!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <motion.button
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('admissions-form')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-school-coral px-12 py-5 rounded-full font-black text-2xl shadow-xl hover:bg-slate-50 transition-colors flex items-center gap-3"
              >
                Admissions Form
                <ArrowRight className="w-6 h-6" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
