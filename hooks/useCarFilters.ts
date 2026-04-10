'use client';

import { useEffect } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store';
import {
  setSearch,
  setCategory,
  setSortBy,
  setPage,
} from '@/store/slices/filterSlice';
import { useGetCarsQuery } from '@/store/api/carsApi';
import { CarCategory, SortOption } from '@/types';

export function useCarFilters() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { search, category, sortBy, currentPage } = useAppSelector(
    (s) => s.filter
  );

  // Sync URL params to Redux on mount
  useEffect(() => {
    const urlSearch = searchParams.get('search');
    const urlCategory = searchParams.get('category');
    const urlSort = searchParams.get('sortBy');
    const urlPage = searchParams.get('page');

    if (urlSearch) dispatch(setSearch(urlSearch));
    if (urlCategory) dispatch(setCategory(urlCategory as CarCategory));
    if (urlSort) dispatch(setSortBy(urlSort as SortOption));
    if (urlPage) dispatch(setPage(Number(urlPage)));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Sync Redux to URL params
  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (category) params.set('category', category);
    if (sortBy !== 'newest') params.set('sortBy', sortBy);
    if (currentPage > 1) params.set('page', String(currentPage));

    const queryString = params.toString();
    const url = queryString ? `${pathname}?${queryString}` : pathname;
    router.replace(url, { scroll: false });
  }, [search, category, sortBy, currentPage, pathname, router]);

  const { data, isLoading, isFetching } = useGetCarsQuery(
    {
      page: currentPage,
      limit: 9,
      search: search || undefined,
      category: (category || undefined) as CarCategory | undefined,
      sortBy,
    },
    { refetchOnMountOrArgChange: true }
  );

  return {
    cars: data?.data || [],
    meta: data?.meta,
    isLoading: isLoading || isFetching,
  };
}
