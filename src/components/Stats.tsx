import { motion, useMotionValue, useSpring, useTransform, useInView } from 'motion/react';
import { useEffect, useRef } from 'react';

function Counter({ value }: { value: string }) {
  const num = parseInt(value.replace(/\D/g, ''));
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { damping: 40, stiffness: 100 });
  const display = useTransform(springValue, (latest) => 
    Math.floor(latest).toLocaleString() + (value.includes('+') ? '+' : '')
  );
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      motionValue.set(num);
    }
  }, [isInView, num, motionValue]);

  return <motion.div ref={ref} className="font-heading">{display}</motion.div>;
}

export default function Stats() {
  const stats = [
    { value: '1200+', label: 'Happy Students' },
    { value: '62', label: 'Expert Teachers' },
    { value: '27', label: 'Years of Excellence' },
    { value: '18', label: 'Clubs & Activities' },
  ];

  return (
    <section id="impact" className="bg-slate-900 py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#FFD93D_2px,transparent_1px)] [background-size:32px_32px]" />
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 relative z-10">
        {stats.map((stat, index) => (
          <div key={index} className="text-center group">
            <div className="text-6xl md:text-8xl font-black text-school-yellow mb-4 group-hover:scale-110 transition-transform duration-500">
              <Counter value={stat.value} />
            </div>
            <div className="text-slate-400 text-sm md:text-lg font-black uppercase tracking-[0.2em]">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
