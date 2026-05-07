import { motion } from 'motion/react';
import { Sun, Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
               className="text-3xl"
            >
              ☀️
            </motion.div>
            <span className="text-2xl font-black tracking-tight font-heading">
              Sunshine <span className="text-school-coral">Valley</span>
            </span>
          </div>
          <p className="text-slate-400 leading-relaxed font-bold">
            Empowering children in Durgapur to reach their full potential through excellence, creativity, and character.
          </p>
          <div className="flex gap-4">
            <div className="flex gap-2">
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ 
                    duration: 0.6, 
                    repeat: Infinity, 
                    delay: i * 0.15,
                    ease: "easeInOut"
                  }}
                  className={`w-3 h-3 rounded-full ${
                    ['bg-school-coral', 'bg-school-teal', 'bg-school-mint', 'bg-school-yellow'][i]
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-black mb-8 text-white">Explore</h4>
          <ul className="space-y-4">
            {['About Us', 'Academics', 'Admissions', 'Gallery', 'Events', 'Contact'].map((item) => (
              <li key={item}>
                <a href="#" className="text-slate-400 hover:text-school-teal transition-colors font-bold text-lg">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h4 className="text-xl font-black mb-8 text-white">Get in Touch</h4>
          <ul className="space-y-6">
            <li className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-school-teal shrink-0 mt-1" />
              <span className="text-slate-400 font-bold text-lg">Benachity Market, NH2 Road, Durgapur, West Bengal 713213</span>
            </li>
            <li className="flex items-center gap-4">
              <Phone className="w-6 h-6 text-school-teal shrink-0" />
              <span className="text-slate-400 font-bold text-lg">+91 (0343) 254 8899</span>
            </li>
            <li className="flex items-center gap-4">
              <Mail className="w-6 h-6 text-school-teal shrink-0" />
              <span className="text-slate-400 font-bold text-lg">hello@sunshinevalley.edu.in</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-xl font-black mb-8 text-white">Stay Updated</h4>
          <p className="text-slate-400 mb-6 font-bold">Get the latest news and updates from our school.</p>
          <div className="flex bg-white/5 rounded-2xl p-1.5 focus-within:bg-white/10 transition-colors">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-transparent border-none focus:ring-0 px-4 py-2 w-full text-lg outline-none font-bold"
            />
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-school-teal text-slate-900 px-6 py-2 rounded-xl font-black text-lg transition-colors"
            >
              Join
            </motion.button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm font-medium">
        <p>© 2024 Sunshine Valley Primary School. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
