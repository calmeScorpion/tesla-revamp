import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { ApiResponse, CarDetail, CarSummary, CarQueryDto } from '@/types';

export const carsApi = createApi({
  reducerPath: 'carsApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Cars'],
  endpoints: (builder) => ({
    getCars: builder.query<ApiResponse<CarSummary[]>, CarQueryDto>({
      query: (params) => ({
        url: '/cars',
        params,
      }),
      providesTags: ['Cars'],
    }),
    getCarBySlug: builder.query<ApiResponse<CarDetail>, string>({
      query: (slug) => `/cars/${slug}`,
    }),
    getFeaturedCars: builder.query<ApiResponse<CarSummary[]>, void>({
      query: () => '/cars/featured',
    }),
  }),
});

export const {
  useGetCarsQuery,
  useGetCarBySlugQuery,
  useGetFeaturedCarsQuery,
} = carsApi;
