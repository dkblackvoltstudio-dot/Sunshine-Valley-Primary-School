import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';
import { Calendar as CalendarIcon, MapPin, Clock, Sun, Sparkles, Palmtree, Gift, X, ExternalLink, CalendarPlus } from 'lucide-react';

interface Holiday {
  event: string;
  date: string;
  type: string;
  icon: React.ReactNode;
  theme: string;
  description: string;
  startDate: string; // YYYYMMDD
  endDate: string; // YYYYMMDD
}

export default function Calendar() {
  const [selectedHoliday, setSelectedHoliday] = useState<Holiday | null>(null);

  const holidays: Holiday[] = [
    {
      event: "Summer Break",
      date: "May 15 - June 15, 2025",
      type: "Vacation",
      icon: <Sun className="w-8 h-8 text-amber-500" />,
      theme: "bg-amber-50 border-amber-100 text-amber-900",
      description: "Our longest break of the year! A perfect time for children to recharge, engage in hobby classes, and travel with family. The school will remain completely closed during this period.",
      startDate: "20250515",
      endDate: "20250616"
    },
    {
      event: "Independence Day",
      date: "August 15, 2025",
      type: "Public Holiday",
      icon: <Sparkles className="w-8 h-8 text-school-coral" />,
      theme: "bg-rose-50 border-rose-100 text-rose-900",
      description: "Celebrating India's freedom with a flag hoisting ceremony in the morning (mandatory for grades 3-5) followed by patriotic cultural performances. Non-teaching day.",
      startDate: "20250815",
      endDate: "20250816"
    },
    {
      event: "Dushera Holidays",
      date: "October 10 - 14, 2025",
      type: "Festival",
      icon: <Palmtree className="w-8 h-8 text-school-teal" />,
      theme: "bg-teal-50 border-teal-100 text-teal-900",
      description: "A short break to celebrate the spirit of victory of good over evil. We encourage families to participate in local community festivities during this time.",
      startDate: "20251010",
      endDate: "20251015"
    },
    {
      event: "Diwali Break",
      date: "Oct 29 - Nov 2, 2025",
      type: "Festival",
      icon: <Sparkles className="w-8 h-8 text-school-yellow" />,
      theme: "bg-yellow-50 border-yellow-100 text-yellow-900",
      description: "The Festival of Lights! A 5-day holiday for our staff and students to spend time with their families. We wish everyone a bright and safe green Diwali.",
      startDate: "20251029",
      endDate: "20251103"
    },
    {
      event: "Winter Vacation",
      date: "Dec 24 - Jan 2, 2026",
      type: "Vacation",
      icon: <Gift className="w-8 h-8 text-blue-500" />,
      theme: "bg-blue-50 border-blue-100 text-blue-900",
      description: "Winter break for students to enjoy the cool weather. School offices will remain open for administrative work except on public holidays.",
      startDate: "20251224",
      endDate: "20260103"
    },
    {
      event: "Republic Day",
      date: "January 26, 2026",
      type: "Public Holiday",
      icon: <CalendarIcon className="w-8 h-8 text-indigo-500" />,
      theme: "bg-indigo-50 border-indigo-100 text-indigo-900",
      description: "Commemorating the Constitution of India. Special assembly and march past by school cadets at 8:30 AM. Attendance is strictly required.",
      startDate: "20260126",
      endDate: "20260127"
    }
  ];

  const addToGoogleCalendar = (holiday: Holiday) => {
    const url = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(holiday.event)}&dates=${holiday.startDate}/${holiday.endDate}&details=${encodeURIComponent(holiday.description)}&location=Sunshine+Valley+Primary+School`;
    window.open(url, '_blank');
  };

  return (
    <section id="calendar" className="py-24 px-6 bg-white relative overflow-hidden">
      {/* Decorative background patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-school-yellow/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-school-teal/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-school-yellow/20 text-school-yellow px-4 py-1.5 rounded-full font-black text-xs uppercase tracking-widest mb-6"
          >
            <CalendarIcon className="w-4 h-4" />
            Upcoming Events
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-slate-900 mb-6"
          >
            Holiday <span className="text-school-yellow">Calendar</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-500 font-bold max-w-2xl mx-auto italic"
          >
            Mark these dates! Plan your breaks and family time with our annual holiday schedule.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {holidays.map((holiday, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => setSelectedHoliday(holiday)}
              className={`p-8 rounded-[40px] border-4 flex flex-col ${holiday.theme} transition-all duration-300 shadow-sm hover:shadow-xl cursor-pointer group`}
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-4 bg-white rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                  {holiday.icon}
                </div>
                <span className="text-xs font-black uppercase tracking-widest bg-white/50 px-3 py-1 rounded-full border border-current">
                  {holiday.type}
                </span>
              </div>
              <h3 className="text-2xl font-black mb-2 leading-tight">
                {holiday.event}
              </h3>
              <div className="flex items-center gap-2 mt-auto font-bold opacity-80">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{holiday.date}</span>
              </div>
              <div className="flex items-center gap-2 mt-2 font-bold opacity-80">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Campus Closure</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <button className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-8 py-4 rounded-3xl font-black text-lg transition-colors flex items-center gap-3 mx-auto">
            <CalendarIcon className="w-5 h-5" />
            Download Full PDF Calendar
          </button>
        </motion.div>
      </div>

      {/* Holiday Detail Modal */}
      <AnimatePresence>
        {selectedHoliday && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedHoliday(null)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-6"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className={`fixed z-[101] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-2rem)] max-w-xl max-h-[90vh] overflow-y-auto p-8 md:p-12 rounded-[48px] border-8 border-white ${selectedHoliday.theme.split(' ')[0]} shadow-2xl relative`}
            >
              <button 
                onClick={() => setSelectedHoliday(null)}
                className="absolute top-8 right-8 p-3 hover:bg-black/5 rounded-full transition-colors z-10"
              >
                <X className="w-6 h-6" />
              </button>

              <motion.div 
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.1
                    }
                  }
                }}
                className="flex flex-col items-center text-center"
              >
                <motion.div 
                  variants={{
                    hidden: { opacity: 0, scale: 0.5, rotate: -10 },
                    visible: { opacity: 1, scale: 1.25, rotate: 0 }
                  }}
                  className="p-6 bg-white rounded-3xl shadow-lg mb-8"
                >
                  {selectedHoliday.icon}
                </motion.div>

                <motion.span 
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  className="text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full border-2 border-current mb-4"
                >
                  {selectedHoliday.type}
                </motion.span>

                <motion.h3 
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  className="text-4xl md:text-5xl font-black mb-6 leading-tight"
                >
                  {selectedHoliday.event}
                </motion.h3>
                
                <motion.div 
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  className="space-y-4 mb-10 text-lg font-bold opacity-80"
                >
                  <div className="flex items-center justify-center gap-3">
                    <Clock className="w-6 h-6 text-slate-400" />
                    <span>{selectedHoliday.date}</span>
                  </div>
                  <div className="flex items-center justify-center gap-3">
                    <MapPin className="w-6 h-6 text-slate-400" />
                    <span>Sunshine Valley Main Campus</span>
                  </div>
                </motion.div>

                <motion.p 
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 0.7 }
                  }}
                  className="text-xl font-medium leading-relaxed mb-10 italic"
                >
                  "{selectedHoliday.description}"
                </motion.p>

                <motion.div 
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  className="flex flex-col sm:flex-row gap-4 w-full"
                >
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => addToGoogleCalendar(selectedHoliday)}
                    className="flex-1 bg-slate-900 text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-xl hover:bg-slate-800 transition-colors"
                  >
                    <CalendarPlus className="w-6 h-6" />
                    Add to Personal Calendar
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 bg-white border-4 border-slate-200 text-slate-600 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-slate-50 transition-colors"
                  >
                    <ExternalLink className="w-6 h-6" />
                    Event Details
                  </motion.button>
                </motion.div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
