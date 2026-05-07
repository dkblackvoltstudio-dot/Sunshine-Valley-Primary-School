import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';
import { Camera, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery() {
  const [images] = useState([
    {
      title: "Smart Classroom",
      category: "Facility",
      url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2104&auto=format&fit=crop",
      span: "md:col-span-2 md:row-span-2"
    },
    {
      title: "Annual Sports Day",
      category: "Event",
      url: "https://rkmodernssecschool.com/wp-content/uploads/2024/12/annual-day-1024x512.png.webp",
      span: "md:col-span-1 md:row-span-1"
    },
    {
      title: "Science Lab",
      category: "Facility",
      url: "https://ngsnoida.com/storage/facilities/20251214102923.jpg",
      span: "md:col-span-1 md:row-span-1"
    },
    {
      title: "Library Corner",
      category: "Facility",
      url: "https://i0.wp.com/kidsusamontessori.org/wp-content/uploads/2025/11/Preschool-Reading-Corner-Ideas.jpg?w=1280&ssl=1",
      span: "md:col-span-1 md:row-span-1"
    },
    {
      title: "Cultural Fest",
      category: "Event",
      url: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop",
      span: "md:col-span-1 md:row-span-1"
    }
  ]);

  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);

  const nextImage = () => {
    if (selectedImageIndex !== null) {
      setDirection(1);
      setSelectedImageIndex((selectedImageIndex + 1) % images.length);
    }
  };

  const prevImage = () => {
    if (selectedImageIndex !== null) {
      setDirection(-1);
      setSelectedImageIndex((selectedImageIndex - 1 + images.length) % images.length);
    }
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 500 : -500,
      opacity: 0,
      scale: 1.05
    })
  };

  // Keyboard navigation
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'Escape') setSelectedImageIndex(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageIndex]);

  return (
    <section id="gallery" className="py-24 px-6 bg-school-cream relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/4 left-0 w-32 h-32 bg-school-coral/10 rounded-full blur-2xl -translate-x-1/2" />
      <div className="absolute bottom-1/4 right-0 w-48 h-48 bg-school-teal/10 rounded-full blur-3xl translate-x-1/2" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
          <div className="text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-school-teal/20 text-school-teal px-4 py-1.5 rounded-full font-black text-xs uppercase tracking-widest mb-6"
            >
              <Camera className="w-4 h-4" />
              Visual Tour
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-black text-slate-900 mb-4"
            >
              School <span className="text-school-teal">Gallery</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-500 font-bold max-w-2xl italic"
            >
              Glimpses of life at Sunshine Valley.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[250px]">
          {images.map((img, index) => (
            <motion.div
              key={img.title + index}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              onClick={() => {
                setDirection(0);
                setSelectedImageIndex(index);
              }}
              className={`group relative overflow-hidden rounded-[32px] border-4 border-white school-card-shadow cursor-pointer ${img.span}`}
            >
              <img 
                src={img.url} 
                alt={img.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-school-yellow font-black text-xs uppercase tracking-widest mb-2">
                  {img.category}
                </span>
                <h4 className="text-white text-xl font-black leading-tight">
                  {img.title}
                </h4>
              </div>

              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-white/20 backdrop-blur-md p-2 rounded-full border border-white/30 text-white">
                  <Maximize2 className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-school-teal border-4 border-school-teal px-10 py-4 rounded-3xl font-black text-lg transition-all hover:bg-school-teal hover:text-white shadow-xl shadow-teal-900/5"
          >
            View All Photos
          </motion.button>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImageIndex(null)}
              className="fixed inset-0 bg-slate-950/98 backdrop-blur-2xl z-[200] flex items-center justify-center"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-0 z-[201] flex flex-col items-center justify-center pointer-events-none p-4 md:p-8"
            >
              <div className="relative w-full max-w-6xl flex flex-col items-center pointer-events-auto h-full max-h-[90vh]">
                {/* Header/Close */}
                <div className="w-full flex justify-end mb-4">
                  <motion.button 
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedImageIndex(null)}
                    className="p-4 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all border border-white/10 backdrop-blur-md"
                  >
                    <X className="w-6 h-6" />
                  </motion.button>
                </div>

                {/* Main Content Area */}
                <div className="relative w-full flex-grow rounded-[40px] overflow-hidden border-[12px] border-white/5 shadow-[0_0_80px_rgba(0,0,0,0.5)]">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <AnimatePresence initial={false} custom={direction}>
                      <motion.img
                        key={selectedImageIndex}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                          x: { type: "spring", stiffness: 300, damping: 30 },
                          opacity: { duration: 0.2 }
                        }}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={1}
                        onDragEnd={(_, info) => {
                          const swipe = info.offset.x;
                          if (swipe < -100) nextImage();
                          else if (swipe > 100) prevImage();
                        }}
                        src={images[selectedImageIndex].url}
                        alt={images[selectedImageIndex].title}
                        className="w-full h-full object-contain md:object-cover cursor-grab active:cursor-grabbing absolute inset-0"
                      />
                    </AnimatePresence>
                  </div>

                  {/* Navigation Arrows */}
                  <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 md:px-8 pointer-events-none">
                    <motion.button 
                      whileHover={{ scale: 1.1, x: -5 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => { e.stopPropagation(); prevImage(); }}
                      className="pointer-events-auto p-4 md:p-6 bg-slate-900/40 hover:bg-slate-900/60 backdrop-blur-xl rounded-full text-white transition-all border border-white/10 shadow-2xl"
                    >
                      <ChevronLeft className="w-8 h-8" />
                    </motion.button>
                    <motion.button 
                      whileHover={{ scale: 1.1, x: 5 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => { e.stopPropagation(); nextImage(); }}
                      className="pointer-events-auto p-4 md:p-6 bg-slate-900/40 hover:bg-slate-900/60 backdrop-blur-xl rounded-full text-white transition-all border border-white/10 shadow-2xl"
                    >
                      <ChevronRight className="w-8 h-8" />
                    </motion.button>
                  </div>
                </div>

                {/* Info & Navigation Strip */}
                <div className="w-full mt-8 flex flex-col items-center">
                  <div className="text-center mb-8">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedImageIndex}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                      >
                        <span className="text-school-yellow font-black text-sm uppercase tracking-[0.3em] mb-2 block">
                          {images[selectedImageIndex].category}
                        </span>
                        <h3 className="text-white text-3xl md:text-5xl font-black tracking-tight">
                          {images[selectedImageIndex].title}
                        </h3>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Thumbnails */}
                  <div className="flex gap-3 p-3 bg-white/5 backdrop-blur-md rounded-[32px] border border-white/10 overflow-x-auto max-w-full no-scrollbar">
                    {images.map((thumb, idx) => (
                      <motion.button
                        key={`thumb-${idx}`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          setDirection(idx > (selectedImageIndex || 0) ? 1 : -1);
                          setSelectedImageIndex(idx);
                        }}
                        className={`relative w-14 h-14 md:w-20 md:h-20 rounded-2xl overflow-hidden flex-shrink-0 border-4 transition-all duration-300 ${
                          idx === selectedImageIndex 
                            ? 'border-school-yellow scale-110 shadow-[0_0_20px_rgba(255,191,71,0.3)]' 
                            : 'border-transparent opacity-40 hover:opacity-100'
                        }`}
                      >
                        <img src={thumb.url} className="w-full h-full object-cover" alt="" />
                      </motion.button>
                    ))}
                  </div>
                  
                  <div className="mt-4 text-white/30 font-black text-sm tracking-widest uppercase">
                    {selectedImageIndex + 1} / {images.length}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}

