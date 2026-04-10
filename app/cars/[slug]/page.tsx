'use client';

import { useParams } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { useGetCarBySlugQuery } from '@/store/api/carsApi';
import ColorSelector from '@/components/car-detail/ColorSelector';
import VariantSelector from '@/components/car-detail/VariantSelector';
import SpecsGrid from '@/components/car-detail/SpecsGrid';
import { useColorSelector } from '@/hooks/useColorSelector';
import { VariantDto } from '@/types';

function StickyBottomBar({
  carName,
  price,
  slug,
  visible,
}: {
  carName: string;
  price: number;
  slug: string;
  visible: boolean;
}) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed bottom-0 left-0 right-0 z-40 bg-bg-primary/90 backdrop-blur-xl border-t border-white/10"
        >
          <div className="section-padding py-4 flex items-center justify-between">
            <div>
              <p className="text-tesla-white font-semibold text-lg">{carName}</p>
              <p className="text-white/50 text-sm">
                From <span className="text-tesla-white font-medium">${price.toLocaleString()}</span>
              </p>
            </div>
            <div className="flex gap-3">
              <Link
                href={`/cars/${slug}/build`}
                className="px-6 py-3 bg-tesla-red text-white font-medium rounded-full hover:bg-tesla-red/90 transition-all duration-300 hover:shadow-glow text-sm"
              >
                Build &amp; Price
              </Link>
              <button className="hidden sm:block px-6 py-3 bg-white/5 text-tesla-white font-medium rounded-full border border-white/10 hover:bg-white/10 transition-all duration-300 text-sm">
                Test Drive
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CarDetailContent() {
  const params = useParams();
  const slug = params.slug as string;
  const { data, isLoading, error } = useGetCarBySlugQuery(slug);
  const car = data?.data;

  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
  const [showBottomBar, setShowBottomBar] = useState(false);

  // Use window scroll to avoid SSR hydration issues with target refs
  const { scrollY } = useScroll();

  const heroScale = useTransform(scrollY, [0, 600], [1, 1.1]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  useMotionValueEvent(scrollY, 'change', (v) => {
    setShowBottomBar(v > 400);
  });

  const colors = car?.colors || [];
  const { selectedColor, selectedColorId, selectColor } = useColorSelector(colors);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg-primary">
        <div className="h-[70vh] skeleton" />
        <div className="section-padding py-12">
          <div className="h-12 w-64 skeleton rounded mb-4" />
          <div className="h-6 w-96 skeleton rounded mb-8" />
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
    <div className="min-h-screen bg-bg-primary">
      {/* Full-width hero image — edge to edge */}
      <div className="relative h-[75vh] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedColor?.id || 'default'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
            style={{ scale: heroScale }}
          >
            {selectedColor?.imageUrl ? (
              <img
                src={selectedColor.imageUrl}
                alt={`${car.name} in ${selectedColor.name}`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-bg-elevated flex items-center justify-center">
                <span className="text-[120px] font-bold text-white/5">{car.name}</span>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Bottom gradient overlay */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg-primary to-transparent" />

        {/* Top gradient for navbar */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/50 to-transparent" />

        {/* Model name overlay at bottom */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="absolute bottom-0 left-0 right-0 section-padding pb-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="text-sm text-tesla-red font-medium uppercase tracking-wider">
              {car.category}
            </span>
            <h1 className="text-5xl sm:text-7xl font-bold mt-2 text-white tracking-[-0.03em]">
              {car.name}
            </h1>
            <p className="text-lg text-white/60 mt-2 font-light">{car.tagline}</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Content below hero */}
      <div className="section-padding pb-32">
        <div className="space-y-12 max-w-5xl mx-auto">
          {/* Specs */}
          <SpecsGrid specs={specs} />

          {/* Color selector */}
          {colors.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <ColorSelector
                colors={colors}
                selectedColorId={selectedColorId}
                onSelect={selectColor}
              />
            </motion.div>
          )}

          {/* Variant selector */}
          {car.variants.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <VariantSelector
                variants={car.variants}
                selectedVariantId={selectedVariantId}
                onSelect={handleVariantSelect}
              />
            </motion.div>
          )}

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <h2 className="text-2xl font-bold text-tesla-white mb-4">About</h2>
            <p className="text-white/50 leading-relaxed max-w-3xl">{car.description}</p>
          </motion.div>

          {/* Inline CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 pt-8"
          >
            <Link
              href={`/cars/${car.slug}/build`}
              className="px-8 py-4 bg-tesla-red text-white font-medium rounded-full hover:bg-tesla-red/90 transition-all duration-300 hover:shadow-glow text-center"
            >
              Build &amp; Price — ${currentPrice.toLocaleString()}
            </Link>
            <button className="px-8 py-4 bg-white/5 text-tesla-white font-medium rounded-full border border-white/10 hover:bg-white/10 transition-all duration-300">
              Schedule Test Drive
            </button>
          </motion.div>
        </div>
      </div>

      {/* Sticky bottom CTA bar */}
      <StickyBottomBar
        carName={car.name}
        price={currentPrice}
        slug={car.slug}
        visible={showBottomBar}
      />
    </div>
  );
}

export default function CarDetailPage() {
  return <CarDetailContent />;
}
