'use client';

import { motion } from 'framer-motion';
import { VariantDto } from '@/types';

interface VariantSelectorProps {
  variants: VariantDto[];
  selectedVariantId: string | null;
  onSelect: (variant: VariantDto) => void;
}

export default function VariantSelector({
  variants,
  selectedVariantId,
  onSelect,
}: VariantSelectorProps) {
  const selected = selectedVariantId || variants.find((v) => v.isDefault)?.id || variants[0]?.id;

  return (
    <div>
      <h3 className="text-sm font-medium text-white/60 uppercase tracking-wider mb-4">
        Variant
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {variants.map((variant) => (
          <motion.button
            key={variant.id}
            onClick={() => onSelect(variant)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`relative p-5 rounded-xl border text-left transition-all duration-300 ${
              variant.id === selected
                ? 'border-tesla-red bg-tesla-red/5 shadow-glow'
                : 'border-white/5 bg-bg-elevated hover:border-white/10'
            }`}
          >
            <p className="font-semibold text-tesla-white mb-1">
              {variant.name}
            </p>
            <p className="text-2xl font-bold text-tesla-white">
              ${variant.price.toLocaleString()}
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-white/40">
              <div>
                <span className="text-tesla-white font-medium">{variant.range}</span> mi
              </div>
              <div>
                <span className="text-tesla-white font-medium">{variant.acceleration}</span>s
              </div>
              <div>
                <span className="text-tesla-white font-medium">{variant.topSpeed}</span> mph
              </div>
            </div>
            {variant.id === selected && (
              <motion.div
                layoutId="variant-indicator"
                className="absolute top-3 right-3 w-5 h-5 bg-tesla-red rounded-full flex items-center justify-center"
              >
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
