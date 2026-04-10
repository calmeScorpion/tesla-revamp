import { NextResponse } from 'next/server';
import { getDataSource } from '@/lib/db';
import { CarRepository } from '@/lib/repositories/car.repository';

export async function GET() {
  try {
    const ds = await getDataSource();
    const carRepo = new CarRepository(ds);
    const cars = await carRepo.findFeatured();

    return NextResponse.json({
      success: true,
      data: cars,
    });
  } catch (error) {
    console.error('[GET /api/cars/featured]', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
