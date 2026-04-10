'use client';

import { useAppDispatch, useAppSelector } from '@/store';
import { setPage } from '@/store/slices/filterSlice';

interface PaginationProps {
  totalPages: number;
}

export default function Pagination({ totalPages }: PaginationProps) {
  const dispatch = useAppDispatch();
  const currentPage = useAppSelector((s) => s.filter.currentPage);

  if (totalPages <= 1) return null;

  const pages: number[] = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="flex items-center justify-center gap-2 mt-12">
      <button
        onClick={() => dispatch(setPage(currentPage - 1))}
        disabled={currentPage <= 1}
        className="px-4 py-2 rounded-lg text-sm font-medium bg-bg-elevated border border-white/5 text-white/50 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
      >
        Previous
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => dispatch(setPage(page))}
          className={`w-10 h-10 rounded-lg text-sm font-medium transition-all duration-200 ${
            page === currentPage
              ? 'bg-tesla-red text-white'
              : 'bg-bg-elevated text-white/50 hover:text-white border border-white/5'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => dispatch(setPage(currentPage + 1))}
        disabled={currentPage >= totalPages}
        className="px-4 py-2 rounded-lg text-sm font-medium bg-bg-elevated border border-white/5 text-white/50 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
      >
        Next
      </button>
    </div>
  );
}
