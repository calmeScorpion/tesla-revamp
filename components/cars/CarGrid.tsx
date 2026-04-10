'use client';

import { CarSummary } from '@/types';
import CarCard from './CarCard';

interface CarGridProps {
  cars: CarSummary[];
  isLoading: boolean;
}

function SkeletonCard() {
  return (
    <div className="glass-card overflow-hidden">
      <div className="aspect-[16/10] skeleton" />
      <div className="p-6 space-y-3">
        <div className="h-6 w-32 skeleton rounded" />
        <div className="h-4 w-48 skeleton rounded" />
        <div className="flex gap-1.5 my-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="w-4 h-4 rounded-full skeleton" />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
          <div className="h-10 skeleton rounded" />
          <div className="h-10 skeleton rounded" />
          <div className="h-10 skeleton rounded" />
        </div>
      </div>
    </div>
  );
}

export default function CarGrid({ cars, isLoading }: CarGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (cars.length === 0) {
    return (
      <div className="text-center py-20">
        <svg
          className="w-16 h-16 mx-auto text-white/10 mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
          />
        </svg>
        <p className="text-white/40 text-lg">No vehicles found</p>
        <p className="text-white/20 text-sm mt-1">
          Try adjusting your search or filters
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cars.map((car, index) => (
        <CarCard key={car.id} car={car} index={index} />
      ))}
    </div>
  );
}
