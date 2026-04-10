import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CarCategory, SortOption } from '@/types';

interface FilterState {
  search: string;
  category: CarCategory | '';
  priceRange: [number, number];
  sortBy: SortOption;
  currentPage: number;
}

const initialState: FilterState = {
  search: '',
  category: '',
  priceRange: [0, 200000],
  sortBy: 'newest',
  currentPage: 1,
};

export const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
      state.currentPage = 1;
    },
    setCategory: (state, action: PayloadAction<CarCategory | ''>) => {
      state.category = action.payload;
      state.currentPage = 1;
    },
    setPriceRange: (state, action: PayloadAction<[number, number]>) => {
      state.priceRange = action.payload;
    },
    setSortBy: (state, action: PayloadAction<SortOption>) => {
      state.sortBy = action.payload;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    resetFilters: () => initialState,
  },
});

export const {
  setSearch,
  setCategory,
  setPriceRange,
  setSortBy,
  setPage,
  resetFilters,
} = filterSlice.actions;

export default filterSlice.reducer;
