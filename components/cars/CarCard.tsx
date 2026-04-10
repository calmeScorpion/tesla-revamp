'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CarSummary } from '@/types';

interface CarCardProps {
  car: CarSummary;
  index: number;
}

export default function CarCard({ car, index }: CarCardProps) {
  const primaryImage =
    car.images?.find((img) => img.isPrimary) || car.images?.[0];
  const defaultColor =
    car.colors?.find((c) => c.isDefault) || car.colors?.[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <Link href={`/cars/${car.slug}`} className="block group">
        <div className="glass-card overflow-hidden hover-lift">
          <div className="relative aspect-[16/10] bg-bg-elevated overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-bg-card to-transparent z-10" />
            {primaryImage ? (
              <img
                src={primaryImage.url}
                alt={primaryImage.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-5xl font-bold text-white/5">
                  {car.name}
                </span>
              </div>
            )}
            <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full text-xs font-medium bg-black/50 backdrop-blur-sm text-white/80 capitalize">
              {car.category}
            </span>
          </div>

          <div className="p-6">
            <div className="mb-2">
              <h3 className="text-xl font-semibold text-tesla-white group-hover:text-tesla-red transition-colors duration-300">
                {car.name}
              </h3>
              <p className="text-sm text-white/40">{car.tagline}</p>
            </div>

            {car.colors && car.colors.length > 0 && (
              <div className="flex gap-1.5 my-4">
                {car.colors.slice(0, 5).map((color) => (
                  <div
                    key={color.id}
                    className={`w-4 h-4 rounded-full border ${
                      color.id === defaultColor?.id
                        ? 'border-tesla-red'
                        : 'border-white/10'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            )}

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
              <div>
                <p className="text-lg font-semibold text-tesla-white">
                  {car.range}
                  <span className="text-xs text-white/40 ml-1">mi</span>
                </p>
                <p className="text-xs text-white/30">Range</p>
              </div>
              <div>
                <p className="text-lg font-semibold text-tesla-white">
                  {car.acceleration}
                  <span className="text-xs text-white/40 ml-1">s</span>
                </p>
                <p className="text-xs text-white/30">0-60 mph</p>
              </div>
              <div>
                <p className="text-lg font-semibold text-tesla-white">
                  {car.topSpeed}
                  <span className="text-xs text-white/40 ml-1">mph</span>
                </p>
                <p className="text-xs text-white/30">Top Speed</p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <p className="text-sm text-white/50">
                From{' '}
                <span className="text-tesla-white font-semibold text-lg">
                  ${car.basePrice.toLocaleString()}
                </span>
              </p>
              <span className="text-tesla-red text-sm font-medium group-hover:translate-x-1 transition-transform duration-300 inline-flex items-center gap-1">
                View
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
