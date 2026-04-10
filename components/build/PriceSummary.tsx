'use client';

import { motion } from 'framer-motion';
import { VariantDto, CarColorDto } from '@/types';

interface PriceSummaryProps {
  carName: string;
  variant: VariantDto | undefined;
  color: CarColorDto | undefined;
  totalPrice: number;
  isSticky?: boolean;
}

export default function PriceSummary({
  carName,
  variant,
  color,
  totalPrice,
  isSticky = false,
}: PriceSummaryProps) {
  return (
    <div
      className={`glass-card p-6 ${isSticky ? 'lg:sticky lg:top-24' : ''}`}
    >
      <h3 className="text-lg font-semibold text-tesla-white mb-6">
        Your {carName}
      </h3>

      <div className="space-y-4">
        {variant && (
          <div className="flex justify-between items-center py-3 border-b border-white/5">
            <div>
              <p className="text-sm text-white/40">Variant</p>
              <p className="text-tesla-white font-medium">{variant.name}</p>
            </div>
            <p className="text-tesla-white font-medium">
              ${variant.price.toLocaleString()}
            </p>
          </div>
        )}

        {color && (
          <div className="flex justify-between items-center py-3 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div
                className="w-6 h-6 rounded-full border border-white/10"
                style={{ backgroundColor: color.hex }}
              />
              <div>
                <p className="text-sm text-white/40">Exterior Color</p>
                <p className="text-tesla-white font-medium">{color.name}</p>
              </div>
            </div>
            <p className="text-tesla-white font-medium">
              {color.priceAddon > 0
                ? `+$${color.priceAddon.toLocaleString()}`
                : 'Included'}
            </p>
          </div>
        )}

        <div className="pt-4">
          <div className="flex justify-between items-center">
            <p className="text-white/60">Total Price</p>
            <motion.p
              key={totalPrice}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              className="text-2xl font-bold text-tesla-white"
            >
              ${totalPrice.toLocaleString()}
            </motion.p>
          </div>
        </div>
      </div>
    </div>
  );
}
