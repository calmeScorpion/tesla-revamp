'use client';

import { motion } from 'framer-motion';
import { CarColorDto } from '@/types';

interface ColorStepProps {
  colors: CarColorDto[];
  selectedId: string | null;
  onSelect: (color: CarColorDto) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function ColorStep({
  colors,
  selectedId,
  onSelect,
  onNext,
  onBack,
}: ColorStepProps) {
  const selected = colors.find((c) => c.id === selectedId);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-2xl font-bold text-tesla-white mb-2">
        Choose Your Color
      </h2>
      <p className="text-white/40 mb-8">
        Express your style with the perfect exterior finish.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {colors.map((color) => (
          <button
            key={color.id}
            onClick={() => onSelect(color)}
            className={`relative p-5 rounded-xl border text-left transition-all duration-300 ${
              color.id === selectedId
                ? 'border-tesla-red bg-tesla-red/5 shadow-glow'
                : 'border-white/5 bg-bg-elevated hover:border-white/10'
            }`}
          >
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-full border border-white/10 flex-shrink-0"
                style={{ backgroundColor: color.hex }}
              />
              <div>
                <p className="font-medium text-tesla-white">{color.name}</p>
                <p className="text-sm text-white/40">
                  {color.priceAddon > 0
                    ? `+$${color.priceAddon.toLocaleString()}`
                    : 'Included'}
                </p>
              </div>
            </div>

            {color.id === selectedId && (
              <div className="absolute top-3 right-3 w-5 h-5 bg-tesla-red rounded-full flex items-center justify-center">
                <svg
                  className="w-3 h-3 text-white"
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

      <div className="mt-8 flex justify-between">
        <button
          onClick={onBack}
          className="px-8 py-3 bg-white/5 text-tesla-white font-medium rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300"
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!selectedId}
          className="px-8 py-3 bg-tesla-red text-white font-medium rounded-xl hover:bg-tesla-red/90 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Review Summary
        </button>
      </div>
    </motion.div>
  );
}
