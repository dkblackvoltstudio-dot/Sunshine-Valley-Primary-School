import { motion } from 'motion/react';

export default function Navbar() {
  const navLinks = [
    { name: 'Impact', id: 'impact' },
    { name: 'Why Us?', id: 'why-us' },
    { name: 'Activities', id: 'activities' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Calendar', id: 'calendar' },
  ];

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', damping: 20, stiffness: 100 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-rose-100/30"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="text-3xl cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            ☀️
          </motion.div>
          <span 
            className="text-2xl font-black tracking-tight text-slate-800 font-heading cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Sunshine <span className="text-school-coral">Valley</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link, index) => (
            <motion.button
              key={link.name}
              onClick={() => scrollTo(link.id)}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.5 }}
              whileHover={{ color: '#4ECDC4', y: -2 }}
              className="text-slate-600 font-bold transition-colors font-sans cursor-pointer outline-none"
            >
              {link.name}
            </motion.button>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollTo('admissions-form')}
            className="bg-school-coral text-white px-8 py-3 rounded-full font-black shadow-lg shadow-rose-200 transition-all hover:shadow-rose-300"
          >
            Admissions
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
}
