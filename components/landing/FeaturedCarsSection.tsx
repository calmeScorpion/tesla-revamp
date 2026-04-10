'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useGetFeaturedCarsQuery } from '@/store/api/carsApi';
import { CarSummary } from '@/types';

function CarCard({ car, index }: { car: CarSummary; index: number }) {
  const primaryImage = car.images?.find((img) => img.isPrimary) || car.images?.[0];
  const defaultColor = car.colors?.find((c) => c.isDefault) || car.colors?.[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link href={`/cars/${car.slug}`} className="block group">
        <div className="glass-card overflow-hidden hover-lift">
          {/* Image container */}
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
                <span className="text-6xl font-bold text-white/5">{car.name}</span>
              </div>
            )}
            {/* Category badge */}
            <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full text-xs font-medium bg-black/50 backdrop-blur-sm text-white/80 capitalize">
              {car.category}
            </span>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-xl font-semibold text-tesla-white group-hover:text-tesla-red transition-colors duration-300">
                  {car.name}
                </h3>
                <p className="text-sm text-white/40">{car.tagline}</p>
              </div>
            </div>

            {/* Colors */}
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

            {/* Specs row */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
              <div>
                <p className="text-lg font-semibold text-tesla-white">{car.range}<span className="text-xs text-white/40 ml-1">mi</span></p>
                <p className="text-xs text-white/30">Range</p>
              </div>
              <div>
                <p className="text-lg font-semibold text-tesla-white">{car.acceleration}<span className="text-xs text-white/40 ml-1">s</span></p>
                <p className="text-xs text-white/30">0-60 mph</p>
              </div>
              <div>
                <p className="text-lg font-semibold text-tesla-white">{car.topSpeed}<span className="text-xs text-white/40 ml-1">mph</span></p>
                <p className="text-xs text-white/30">Top Speed</p>
              </div>
            </div>

            {/* Price */}
            <div className="mt-4 flex items-center justify-between">
              <p className="text-sm text-white/50">
                From <span className="text-tesla-white font-semibold text-lg">${car.basePrice.toLocaleString()}</span>
              </p>
              <span className="text-tesla-red text-sm font-medium group-hover:translate-x-1 transition-transform duration-300 inline-flex items-center gap-1">
                View
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function SkeletonCard() {
  return (
    <div className="glass-card overflow-hidden">
      <div className="aspect-[16/10] skeleton" />
      <div className="p-6 space-y-3">
        <div className="h-6 w-32 skeleton rounded" />
        <div className="h-4 w-48 skeleton rounded" />
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5 mt-4">
          <div className="h-10 skeleton rounded" />
          <div className="h-10 skeleton rounded" />
          <div className="h-10 skeleton rounded" />
        </div>
      </div>
    </div>
  );
}

export default function FeaturedCarsSection() {
  const { data, isLoading } = useGetFeaturedCarsQuery();
  const cars = data?.data || [];

  return (
    <section id="vehicles" className="min-h-screen py-32 bg-bg-primary relative flex items-center">
      <div className="section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-16"
        >
          <div>
            <span className="text-sm text-tesla-red font-medium uppercase tracking-wider">
              Featured
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mt-4 gradient-text">
              Our Lineup
            </h2>
          </div>
          <Link
            href="/cars"
            className="mt-4 sm:mt-0 text-sm text-white/50 hover:text-tesla-white transition-colors inline-flex items-center gap-2 group"
          >
            View All
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
            : cars.map((car, i) => <CarCard key={car.id} car={car} index={i} />)}
        </div>

        {!isLoading && cars.length === 0 && (
          <div className="text-center py-20">
            <p className="text-white/40 text-lg">No featured vehicles available yet.</p>
            <Link href="/cars" className="mt-4 inline-block text-tesla-red hover:underline">
              Browse all vehicles
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
