'use client';

import { motion } from 'framer-motion';
import { VariantDto } from '@/types';

interface VariantStepProps {
  variants: VariantDto[];
  selectedId: string | null;
  onSelect: (variant: VariantDto) => void;
  onNext: () => void;
}

export default function VariantStep({
  variants,
  selectedId,
  onSelect,
  onNext,
}: VariantStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-2xl font-bold text-tesla-white mb-2">
        Choose Your Variant
      </h2>
      <p className="text-white/40 mb-8">
        Select the performance tier that suits your driving style.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {variants.map((variant) => (
          <button
            key={variant.id}
            onClick={() => onSelect(variant)}
            className={`relative p-6 rounded-xl border text-left transition-all duration-300 ${
              variant.id === selectedId
                ? 'border-tesla-red bg-tesla-red/5 shadow-glow'
                : 'border-white/5 bg-bg-elevated hover:border-white/10'
            }`}
          >
            <p className="font-semibold text-tesla-white text-lg mb-1">
              {variant.name}
            </p>
            <p className="text-3xl font-bold text-tesla-white mb-4">
              ${variant.price.toLocaleString()}
            </p>

            <div className="grid grid-cols-3 gap-3 text-sm">
              <div className="glass-card p-3 text-center">
                <p className="font-semibold text-tesla-white">{variant.range}</p>
                <p className="text-xs text-white/40">mi range</p>
              </div>
              <div className="glass-card p-3 text-center">
                <p className="font-semibold text-tesla-white">{variant.acceleration}s</p>
                <p className="text-xs text-white/40">0-60 mph</p>
              </div>
              <div className="glass-card p-3 text-center">
                <p className="font-semibold text-tesla-white">{variant.topSpeed}</p>
                <p className="text-xs text-white/40">mph top</p>
              </div>
            </div>

            {variant.id === selectedId && (
              <div className="absolute top-4 right-4 w-6 h-6 bg-tesla-red rounded-full flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75l6 6 9-13.5"
                  />
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={onNext}
          disabled={!selectedId}
          className="px-8 py-3 bg-tesla-red text-white font-medium rounded-xl hover:bg-tesla-red/90 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Continue to Color
        </button>
      </div>
    </motion.div>
  );
}
