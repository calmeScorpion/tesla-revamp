'use client';

import { useAppDispatch, useAppSelector } from '@/store';
import {
  setCategory,
  setSortBy,
  resetFilters,
} from '@/store/slices/filterSlice';
import { CAR_CATEGORIES, SORT_OPTIONS, CarCategory, SortOption } from '@/types';

export default function FilterPanel() {
  const dispatch = useAppDispatch();
  const { category, sortBy } = useAppSelector((s) => s.filter);

  return (
    <div className="space-y-6">
      {/* Category filter */}
      <div>
        <h3 className="text-sm font-medium text-white/60 uppercase tracking-wider mb-3">
          Category
        </h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => dispatch(setCategory(''))}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              category === ''
                ? 'bg-tesla-red text-white'
                : 'bg-bg-elevated text-white/50 hover:text-white/80 border border-white/5'
            }`}
          >
            All
          </button>
          {CAR_CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => dispatch(setCategory(cat.value as CarCategory))}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                category === cat.value
                  ? 'bg-tesla-red text-white'
                  : 'bg-bg-elevated text-white/50 hover:text-white/80 border border-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <h3 className="text-sm font-medium text-white/60 uppercase tracking-wider mb-3">
          Sort By
        </h3>
        <select
          value={sortBy}
          onChange={(e) => dispatch(setSortBy(e.target.value as SortOption))}
          className="w-full px-4 py-3 bg-bg-elevated border border-white/5 rounded-xl text-tesla-white focus:outline-none focus:border-tesla-red/50 transition-all duration-200 appearance-none cursor-pointer"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Reset */}
      <button
        onClick={() => dispatch(resetFilters())}
        className="w-full px-4 py-2 text-sm text-white/40 hover:text-tesla-red border border-white/5 rounded-lg transition-colors duration-200"
      >
        Reset Filters
      </button>
    </div>
  );
}
