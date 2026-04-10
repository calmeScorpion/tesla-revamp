'use client';

import { useCallback, useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/store';
import { setSearch } from '@/store/slices/filterSlice';

export default function SearchBar() {
  const dispatch = useAppDispatch();
  const searchValue = useAppSelector((s) => s.filter.search);
  const [local, setLocal] = useState(searchValue);

  useEffect(() => {
    setLocal(searchValue);
  }, [searchValue]);

  const debounceDispatch = useCallback(
    (() => {
      let timer: NodeJS.Timeout;
      return (value: string) => {
        clearTimeout(timer);
        timer = setTimeout(() => dispatch(setSearch(value)), 300);
      };
    })(),
    [dispatch]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocal(value);
    debounceDispatch(value);
  };

  return (
    <div className="relative">
      <svg
        className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
        />
      </svg>
      <input
        type="text"
        value={local}
        onChange={handleChange}
        placeholder="Search vehicles..."
        className="w-full pl-12 pr-4 py-3 bg-bg-elevated border border-white/5 rounded-xl text-tesla-white placeholder:text-white/30 focus:outline-none focus:border-tesla-red/50 focus:ring-1 focus:ring-tesla-red/30 transition-all duration-200"
      />
    </div>
  );
}
