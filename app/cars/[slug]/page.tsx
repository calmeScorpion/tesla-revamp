'use client';

import { useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useGetCarBySlugQuery } from '@/store/api/carsApi';
import ColorSelector from '@/components/car-detail/ColorSelector';
import VariantSelector from '@/components/car-detail/VariantSelector';
import SpecsGrid from '@/components/car-detail/SpecsGrid';
import BuildCTA from '@/components/car-detail/BuildCTA';
import { useColorSelector } from '@/hooks/useColorSelector';
import { VariantDto } from '@/types';
import { useState } from 'react';

function CarDetailContent() {
  const params = useParams();
  const slug = params.slug as string;
  const { data, isLoading, error } = useGetCarBySlugQuery(slug);
  const car = data?.data;

  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);

  const colors = car?.colors || [];
  const { selectedColor, selectedColorId, selectColor } = useColorSelector(colors);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-24 pb-16 bg-bg-primary">
        <div className="section-padding">
          <div className="h-8 w-32 skeleton rounded mb-4" />
          <div className="h-12 w-64 skeleton rounded mb-8" />
          <div className="aspect-[16/9] skeleton rounded-2xl mb-8" />
          <div className="grid grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-24 skeleton rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error || !car) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-primary">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-tesla-white mb-4">
            Vehicle Not Found
          </h2>
          <p className="text-white/50 mb-8">
            The vehicle you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            href="/cars"
            className="px-8 py-3 bg-tesla-red text-white font-medium rounded-full hover:bg-tesla-red/90 transition-colors"
          >
            Browse Vehicles
          </Link>
        </div>
      </div>
    );
  }

  const activeVariant =
    car.variants.find((v) => v.id === selectedVariantId) ||
    car.variants.find((v) => v.isDefault) ||
    car.variants[0];

  const currentPrice =
    (activeVariant?.price || car.basePrice) +
    (selectedColor?.priceAddon || 0);

  const specs = [
    { label: 'Range', value: activeVariant?.range || car.range, suffix: 'mi' },
    { label: '0-60 mph', value: activeVariant?.acceleration || car.acceleration, suffix: 's' },
    { label: 'Top Speed', value: activeVariant?.topSpeed || car.topSpeed, suffix: 'mph' },
    { label: 'Starting At', value: `$${(activeVariant?.price || car.basePrice).toLocaleString()}`, suffix: '' },
  ];

  const handleVariantSelect = (variant: VariantDto) => {
    setSelectedVariantId(variant.id);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 bg-bg-primary">
      <div className="section-padding">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2 text-sm text-white/40 mb-8"
        >
          <Link href="/cars" className="hover:text-tesla-white transition-colors">
            Vehicles
          </Link>
          <span>/</span>
          <span className="text-tesla-white">{car.name}</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main content - 2 cols */}
          <div className="lg:col-span-2 space-y-10">
            {/* Hero image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-bg-elevated">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedColor?.id || 'default'}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0"
                  >
                    {selectedColor?.imageUrl ? (
                      <img
                        src={selectedColor.imageUrl}
                        alt={`${car.name} in ${selectedColor.name}`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-8xl font-bold text-white/5">
                          {car.name}
                        </span>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Title + tagline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="text-sm text-tesla-red font-medium uppercase tracking-wider">
                {car.category}
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold mt-2 text-tesla-white">
                {car.name}
              </h1>
              <p className="text-xl text-white/50 mt-2">{car.tagline}</p>
            </motion.div>

            {/* Specs */}
            <SpecsGrid specs={specs} />

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold text-tesla-white mb-4">About</h2>
              <p className="text-white/50 leading-relaxed">{car.description}</p>
            </motion.div>

            {/* Color selector */}
            {colors.length > 0 && (
              <ColorSelector
                colors={colors}
                selectedColorId={selectedColorId}
                onSelect={selectColor}
              />
            )}

            {/* Variant selector */}
            {car.variants.length > 0 && (
              <VariantSelector
                variants={car.variants}
                selectedVariantId={selectedVariantId}
                onSelect={handleVariantSelect}
              />
            )}
          </div>

          {/* Sidebar - CTA */}
          <div>
            <BuildCTA slug={car.slug} price={currentPrice} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CarDetailPage() {
  return <CarDetailContent />;
}
