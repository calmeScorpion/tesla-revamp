export type CarCategory = 'sedan' | 'suv' | 'truck' | 'roadster';
export type SortOption = 'price_asc' | 'price_desc' | 'range' | 'speed' | 'newest';

export interface CarQueryDto {
  page?: number;
  limit?: number;
  search?: string;
  category?: CarCategory;
  sortBy?: SortOption;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  meta?: PaginationMeta;
  error?: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface CarSummary {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  basePrice: number;
  range: number;
  topSpeed: number;
  acceleration: number;
  category: CarCategory;
  featured: boolean;
  colors: CarColorDto[];
  images: CarImageDto[];
}

export interface CarDetail extends CarSummary {
  description: string;
  variants: VariantDto[];
}

export interface VariantDto {
  id: string;
  name: string;
  price: number;
  range: number;
  topSpeed: number;
  acceleration: number;
  isDefault: boolean;
}

export interface CarColorDto {
  id: string;
  name: string;
  hex: string;
  imageUrl: string;
  isDefault: boolean;
  priceAddon: number;
}

export interface CarImageDto {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
  sortOrder: number;
}

export const CAR_CATEGORIES: { label: string; value: CarCategory }[] = [
  { label: 'Sedan', value: 'sedan' },
  { label: 'SUV', value: 'suv' },
  { label: 'Truck', value: 'truck' },
  { label: 'Roadster', value: 'roadster' },
];

export const SORT_OPTIONS: { label: string; value: SortOption }[] = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Range', value: 'range' },
  { label: 'Top Speed', value: 'speed' },
];
