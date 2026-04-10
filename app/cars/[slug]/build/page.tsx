'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useGetCarBySlugQuery } from '@/store/api/carsApi';
import StepProgress from '@/components/build/StepProgress';
import VariantStep from '@/components/build/VariantStep';
import ColorStep from '@/components/build/ColorStep';
import PriceSummary from '@/components/build/PriceSummary';
import { useBuildConfig } from '@/hooks/useBuildConfig';

const STEP_LABELS = ['Variant', 'Color', 'Summary'];

export default function BuildPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { data, isLoading } = useGetCarBySlugQuery(slug);
  const car = data?.data;

  const {
    config,
    handleSelectVariant,
    handleSelectColor,
    handleSetStep,
    handleReset,
  } = useBuildConfig();

  const [orderComplete, setOrderComplete] = useState(false);

  // Reset config on mount
  useEffect(() => {
    handleReset();
  }, [handleReset]);

  // Auto-select defaults
  useEffect(() => {
    if (!car) return;
    const defaultVariant = car.variants.find((v) => v.isDefault) || car.variants[0];
    if (defaultVariant && !config.variantId) {
      handleSelectVariant(defaultVariant);
    }
    const defaultColor = car.colors.find((c) => c.isDefault) || car.colors[0];
    if (defaultColor && !config.colorId) {
      handleSelectColor(defaultColor);
    }
  }, [car]); // eslint-disable-line react-hooks/exhaustive-deps

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-primary">
        <div className="w-12 h-12 border-2 border-tesla-red/30 border-t-tesla-red rounded-full animate-spin" />
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-primary">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-tesla-white mb-4">Vehicle Not Found</h2>
          <Link href="/cars" className="text-tesla-red hover:underline">
            Browse Vehicles
          </Link>
        </div>
      </div>
    );
  }

  const selectedVariant = car.variants.find((v) => v.id === config.variantId);
  const selectedColor = car.colors.find((c) => c.id === config.colorId);

  if (orderComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-primary">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-10 h-10 text-accent"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 12.75l6 6 9-13.5"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-tesla-white mb-4">
            Order Confirmed!
          </h2>
          <p className="text-white/50 mb-2">
            Your {car.name} {selectedVariant?.name} in {selectedColor?.name} is being prepared.
          </p>
          <p className="text-2xl font-bold text-tesla-white mb-8">
            Total: ${config.totalPrice.toLocaleString()}
          </p>
          <Link
            href="/cars"
            className="px-8 py-3 bg-tesla-red text-white font-medium rounded-full hover:bg-tesla-red/90 transition-colors"
          >
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-bg-primary">
      <div className="section-padding">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-white/40 mb-8">
          <Link href="/cars" className="hover:text-tesla-white transition-colors">
            Vehicles
          </Link>
          <span>/</span>
          <Link
            href={`/cars/${car.slug}`}
            className="hover:text-tesla-white transition-colors"
          >
            {car.name}
          </Link>
          <span>/</span>
          <span className="text-tesla-white">Build</span>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-4xl font-bold text-tesla-white mb-2"
        >
          Build Your {car.name}
        </motion.h1>
        <p className="text-white/40 mb-8">
          Customize every detail to make it yours.
        </p>

        <StepProgress
          currentStep={config.step}
          totalSteps={3}
          labels={STEP_LABELS}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Step content */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {config.step === 1 && (
                <VariantStep
                  key="variant"
                  variants={car.variants}
                  selectedId={config.variantId}
                  onSelect={handleSelectVariant}
                  onNext={() => handleSetStep(2)}
                />
              )}

              {config.step === 2 && (
                <ColorStep
                  key="color"
                  colors={car.colors}
                  selectedId={config.colorId}
                  onSelect={handleSelectColor}
                  onNext={() => handleSetStep(3)}
                  onBack={() => handleSetStep(1)}
                />
              )}

              {config.step === 3 && (
                <motion.div
                  key="summary"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <h2 className="text-2xl font-bold text-tesla-white mb-2">
                    Review Your Configuration
                  </h2>
                  <p className="text-white/40 mb-8">
                    Confirm your selections and complete your order.
                  </p>

                  <div className="glass-card p-8 space-y-6">
                    {selectedVariant && (
                      <div className="flex justify-between items-center pb-4 border-b border-white/5">
                        <div>
                          <p className="text-sm text-white/40">Variant</p>
                          <p className="text-xl font-semibold text-tesla-white">
                            {selectedVariant.name}
                          </p>
                          <p className="text-sm text-white/40 mt-1">
                            {selectedVariant.range} mi &middot; {selectedVariant.acceleration}s
                            0-60 &middot; {selectedVariant.topSpeed} mph
                          </p>
                        </div>
                        <p className="text-xl font-bold text-tesla-white">
                          ${selectedVariant.price.toLocaleString()}
                        </p>
                      </div>
                    )}

                    {selectedColor && (
                      <div className="flex justify-between items-center pb-4 border-b border-white/5">
                        <div className="flex items-center gap-4">
                          <div
                            className="w-10 h-10 rounded-full border border-white/10"
                            style={{ backgroundColor: selectedColor.hex }}
                          />
                          <div>
                            <p className="text-sm text-white/40">Exterior Color</p>
                            <p className="text-lg font-semibold text-tesla-white">
                              {selectedColor.name}
                            </p>
                          </div>
                        </div>
                        <p className="text-lg font-bold text-tesla-white">
                          {selectedColor.priceAddon > 0
                            ? `+$${selectedColor.priceAddon.toLocaleString()}`
                            : 'Included'}
                        </p>
                      </div>
                    )}

                    <div className="flex justify-between items-center pt-2">
                      <p className="text-lg text-white/60">Total</p>
                      <p className="text-3xl font-bold text-tesla-white">
                        ${config.totalPrice.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 flex justify-between">
                    <button
                      onClick={() => handleSetStep(2)}
                      className="px-8 py-3 bg-white/5 text-tesla-white font-medium rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setOrderComplete(true)}
                      className="px-8 py-4 bg-tesla-red text-white font-semibold rounded-xl hover:bg-tesla-red/90 transition-all duration-300 hover:shadow-glow"
                    >
                      Complete Order
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Price summary sidebar */}
          <div>
            <PriceSummary
              carName={car.name}
              variant={selectedVariant}
              color={selectedColor}
              totalPrice={config.totalPrice}
              isSticky
            />
          </div>
        </div>
      </div>
    </div>
  );
}
