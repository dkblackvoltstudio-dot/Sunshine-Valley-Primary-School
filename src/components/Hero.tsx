import { motion } from 'motion/react';
import { GraduationCap, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-20 pb-12 lg:pt-24 lg:pb-20 px-6 overflow-hidden">
      {/* Drifting Clouds */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ x: -200 }}
            animate={{ x: '110vw' }}
            transition={{ 
              duration: 35 + i * 15, 
              repeat: Infinity, 
              ease: "linear",
              delay: i * 8
            }}
            className="absolute opacity-40"
            style={{ top: `${10 + i * 15}%` }}
          >
            <svg width="180" height="70" viewBox="0 0 180 70" fill="white">
              <circle cx="40" cy="45" r="25" />
              <circle cx="80" cy="35" r="35" />
              <circle cx="120" cy="35" r="35" />
              <circle cx="155" cy="45" r="25" />
            </svg>
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl lg:text-8xl font-black leading-tight text-slate-900 mb-8 font-heading"
          >
            Where <span className="text-school-coral font-black">Every Child</span> 
            <br />
            Learns to <span className="text-school-teal font-black">Shine</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-xl text-slate-600 mb-10 max-w-xl leading-relaxed font-bold italic"
          >
            Sunshine Valley Primary School nurtures curious minds, brave hearts, and big dreams — right in the heart of Durgapur since 1998.
          </motion.p>

          <div className="flex flex-wrap gap-5">
            <motion.button
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('admissions-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-school-coral text-white px-10 py-5 rounded-3xl font-black text-xl shadow-2xl shadow-rose-200 flex items-center gap-3 transition-shadow hover:shadow-rose-400"
            >
              Apply for 2025-26
              <ArrowRight className="w-6 h-6" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white border-4 border-slate-900 text-slate-900 px-10 py-5 rounded-3xl font-black text-xl hover:bg-slate-50 transition-all font-sans"
            >
              Take a Tour
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative hidden lg:block"
        >
          <div className="relative aspect-square w-full max-w-[600px] bg-white rounded-[80px] school-card-shadow overflow-hidden p-16 border-8 border-white">
             <div className="w-full h-full relative flex items-end justify-center">
                {/* Sun with Rays */}
                <motion.div 
                  className="absolute top-0 right-0 w-32 h-32 flex items-center justify-center"
                >
                   <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 flex items-center justify-center"
                   >
                     {[...Array(12)].map((_, i) => (
                       <div key={i} className="absolute w-1.5 h-12 bg-school-yellow/30 rounded-full" style={{ transform: `rotate(${i * 30}deg) translateY(-24px)` }} />
                     ))}
                   </motion.div>
                   <motion.div 
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="w-16 h-16 bg-school-yellow rounded-full shadow-[0_0_40px_rgba(255,217,61,0.5)] z-10"
                   />
                </motion.div>

                {/* Hills Background */}
                <div className="absolute bottom-16 left-0 right-0 h-40 bg-school-mint/20 rounded-[100%_100%_0_0]" />

                {/* Building */}
                <div className="w-full h-[70%] bg-[#fff9f0] rounded-t-[40px] border-x-4 border-t-4 border-yellow-100 relative z-10">
                   {/* Flag */}
                   <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-1 h-12 bg-slate-400">
                     <motion.div 
                       animate={{ skewY: [-5, 5, -5] }}
                       transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                       className="absolute top-0 left-0 w-10 h-6 bg-school-teal rounded-sm origin-left"
                     />
                   </div>

                   <div className="absolute -top-16 left-0 right-0 h-16 bg-school-coral rounded-[100%_100%_0_0] flex items-center justify-center">
                     <div className="bg-white/95 px-6 py-1.5 rounded-full text-[12px] font-black text-school-coral shadow-sm tracking-widest leading-none">SUNSHINE VALLEY</div>
                   </div>
                   
                   <div className="grid grid-cols-3 gap-8 p-10 mt-12">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="aspect-square bg-school-teal/30 rounded-2xl border-2 border-school-teal/10 flex items-center justify-center">
                           <div className="w-full h-0.5 bg-school-teal/10" />
                           <div className="w-0.5 h-full bg-school-teal/10 absolute" />
                        </div>
                      ))}
                   </div>
                   <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-28 bg-school-yellow rounded-t-3xl border-x-4 border-t-4 border-yellow-400" />
                </div>
                
                {/* Flora & Figures */}
                <div className="absolute bottom-4 left-0 text-7xl z-20">🌳</div>
                <div className="absolute bottom-4 right-0 text-7xl z-20">🌲</div>
                <div className="absolute bottom-2 left-[25%] text-5xl z-30">🧒</div>
                <div className="absolute bottom-2 right-[25%] text-5xl z-30">👧</div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
