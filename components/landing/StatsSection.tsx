'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface StatItemProps {
  value: number;
  suffix: string;
  label: string;
  delay: number;
}

function StatItem({ value, suffix, label, delay }: StatItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(interval);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timer);
  }, [isInView, value, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay: delay / 1000 }}
      className="text-center"
    >
      <div className="text-5xl sm:text-6xl font-bold text-tesla-red mb-2">
        {isInView ? count.toLocaleString() : '0'}
        <span className="text-3xl">{suffix}</span>
      </div>
      <p className="text-sm text-white/40 uppercase tracking-wider">{label}</p>
    </motion.div>
  );
}

const stats = [
  { value: 405, suffix: ' mi', label: 'Range', delay: 0 },
  { value: 1, suffix: '.99s', label: '0-60 mph', delay: 200 },
  { value: 200, suffix: ' mph', label: 'Top Speed', delay: 400 },
  { value: 45000, suffix: '+', label: 'Superchargers', delay: 600 },
];

export default function StatsSection() {
  return (
    <section className="min-h-screen bg-bg-primary relative flex items-center">
      <div className="absolute inset-0 bg-gradient-to-b from-bg-secondary/50 to-transparent" />
      <div className="section-padding relative w-full">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
