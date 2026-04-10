import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Car, Variant, CarColor, CarImage } from '@/entities';

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  ssl:
    process.env.NODE_ENV === 'production'
      ? { rejectUnauthorized: false }
      : false,
  synchronize: false,
  logging: process.env.NODE_ENV === 'development',
  entities: [Car, Variant, CarColor, CarImage],
  migrations: ['migrations/*.ts'],
  extra: {
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
  },
});

declare global {
  // eslint-disable-next-line no-var
  var _dataSource: DataSource | undefined;
}

export async function getDataSource(): Promise<DataSource> {
  if (global._dataSource?.isInitialized) {
    try {
      // Verify entity metadata is still valid (can become stale after HMR)
      global._dataSource.getMetadata(Car);
      return global._dataSource;
    } catch {
      // Metadata is stale — destroy and reinitialize
      await global._dataSource.destroy();
      global._dataSource = undefined;
    }
  }

  const ds = new DataSource({
    ...AppDataSource.options,
    entities: [Car, Variant, CarColor, CarImage],
  });
  await ds.initialize();
  global._dataSource = ds;
  return ds;
}
