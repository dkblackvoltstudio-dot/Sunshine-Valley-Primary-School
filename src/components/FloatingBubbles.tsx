import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export default function FloatingBubbles() {
  const [bubbles, setBubbles] = useState<any[]>([]);

  useEffect(() => {
    const colors = ['bg-school-coral', 'bg-school-teal', 'bg-school-mint', 'bg-school-lavender', 'bg-school-yellow'];
    const newBubbles = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      color: colors[i % colors.length],
      size: Math.random() * 100 + 50,
      left: Math.random() * 100,
      duration: Math.random() * 20 + 20,
      delay: Math.random() * 10,
    }));
    setBubbles(newBubbles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {bubbles.map((bubble) => (
        <motion.div
          key={bubble.id}
          className={`bubble ${bubble.color}`}
          style={{
            width: bubble.size,
            height: bubble.size,
            left: `${bubble.left}%`,
            bottom: '-10%',
          }}
          animate={{
            y: ['0vh', '-120vh'],
            x: [0, Math.random() * 100 - 50],
          }}
          transition={{
            duration: bubble.duration,
            delay: bubble.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
