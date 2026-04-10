'use client';

import { Suspense } from 'react';
import { motion } from 'framer-motion';
import SearchBar from '@/components/cars/SearchBar';
import FilterPanel from '@/components/cars/FilterPanel';
import CarGrid from '@/components/cars/CarGrid';
import Pagination from '@/components/cars/Pagination';
import { useCarFilters } from '@/hooks/useCarFilters';

function CarsContent() {
  const { cars, meta, isLoading } = useCarFilters();

  return (
    <div className="min-h-screen pt-24 pb-16 bg-bg-primary">
      <div className="section-padding">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-sm text-tesla-red font-medium uppercase tracking-wider">
            Vehicles
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold mt-2 gradient-text">
            Explore Our Lineup
          </h1>
          <p className="text-white/40 mt-3 max-w-xl">
            Discover the perfect Tesla for your lifestyle. Filter by category,
            sort by what matters to you.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:w-72 flex-shrink-0"
          >
            <div className="lg:sticky lg:top-24 space-y-6">
              <SearchBar />
              <FilterPanel />
            </div>
          </motion.aside>

          {/* Main content */}
          <div className="flex-1">
            {meta && !isLoading && (
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-white/40">
                  Showing{' '}
                  <span className="text-tesla-white font-medium">
                    {cars.length}
                  </span>{' '}
                  of{' '}
                  <span className="text-tesla-white font-medium">
                    {meta.total}
                  </span>{' '}
                  vehicles
                </p>
              </div>
            )}

            <CarGrid cars={cars} isLoading={isLoading} />

            {meta && <Pagination totalPages={meta.totalPages} />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CarsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-bg-primary">
          <div className="w-12 h-12 border-2 border-tesla-red/30 border-t-tesla-red rounded-full animate-spin" />
        </div>
      }
    >
      <CarsContent />
    </Suspense>
  );
}
