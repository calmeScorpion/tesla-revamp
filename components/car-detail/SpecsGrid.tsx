'use client';

import { motion } from 'framer-motion';

interface Spec {
  label: string;
  value: string | number;
  suffix: string;
}

interface SpecsGridProps {
  specs: Spec[];
}

export default function SpecsGrid({ specs }: SpecsGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {specs.map((spec, i) => (
        <motion.div
          key={spec.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.1 }}
          className="glass-card p-5 text-center"
        >
          <p className="text-3xl font-bold text-tesla-white">
            {spec.value}
            <span className="text-sm text-white/40 ml-1">{spec.suffix}</span>
          </p>
          <p className="text-xs text-white/40 mt-1 uppercase tracking-wider">
            {spec.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
