'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { CarColorDto } from '@/types';

interface ColorSelectorProps {
  colors: CarColorDto[];
  selectedColorId: string | null;
  onSelect: (color: CarColorDto) => void;
}

export default function ColorSelector({
  colors,
  selectedColorId,
  onSelect,
}: ColorSelectorProps) {
  const selected = colors.find((c) => c.id === selectedColorId) || colors.find((c) => c.isDefault) || colors[0];

  return (
    <div>
      <h3 className="text-sm font-medium text-white/60 uppercase tracking-wider mb-4">
        Exterior Color
      </h3>

      {/* Selected color name */}
      <AnimatePresence mode="wait">
        <motion.p
          key={selected?.id}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 5 }}
          className="text-tesla-white font-medium mb-4"
        >
          {selected?.name}
          {selected && selected.priceAddon > 0 && (
            <span className="text-white/40 text-sm ml-2">
              +${selected.priceAddon.toLocaleString()}
            </span>
          )}
        </motion.p>
      </AnimatePresence>

      {/* Color swatches */}
      <div className="flex gap-3">
        {colors.map((color) => (
          <button
            key={color.id}
            onClick={() => onSelect(color)}
            className={`relative w-10 h-10 rounded-full transition-all duration-300 ${
              color.id === selected?.id
                ? 'ring-2 ring-tesla-red ring-offset-2 ring-offset-bg-primary scale-110'
                : 'ring-1 ring-white/10 hover:ring-white/30'
            }`}
            style={{ backgroundColor: color.hex }}
            title={color.name}
            aria-label={`Select ${color.name}`}
          />
        ))}
      </div>
    </div>
  );
}
