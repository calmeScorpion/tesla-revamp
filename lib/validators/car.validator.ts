import { z } from 'zod';

export const carQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(50).default(9),
  search: z.string().optional(),
  category: z.enum(['sedan', 'suv', 'truck', 'roadster']).optional(),
  sortBy: z
    .enum(['price_asc', 'price_desc', 'range', 'speed', 'newest'])
    .optional(),
});

export type CarQueryInput = z.infer<typeof carQuerySchema>;

export const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
});
