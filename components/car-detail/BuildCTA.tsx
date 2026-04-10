'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

interface BuildCTAProps {
  slug: string;
  price: number;
}

export default function BuildCTA({ slug, price }: BuildCTAProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass-card p-6 lg:sticky lg:top-24"
    >
      <p className="text-sm text-white/40 mb-1">Starting at</p>
      <p className="text-3xl font-bold text-tesla-white mb-6">
        ${price.toLocaleString()}
      </p>

      <div className="space-y-3">
        <Link
          href={`/cars/${slug}/build`}
          className="block w-full px-6 py-4 bg-tesla-red text-white font-medium rounded-xl text-center hover:bg-tesla-red/90 transition-all duration-300 hover:shadow-glow"
        >
          Build &amp; Price
        </Link>
        <button className="w-full px-6 py-4 bg-white/5 text-tesla-white font-medium rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300">
          Schedule Test Drive
        </button>
      </div>

      <div className="mt-6 pt-6 border-t border-white/5">
        <div className="flex items-center gap-3 text-sm text-white/40">
          <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Free Supercharging included
        </div>
        <div className="flex items-center gap-3 text-sm text-white/40 mt-2">
          <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Over-the-air software updates
        </div>
      </div>
    </motion.div>
  );
}
