import { NextRequest, NextResponse } from 'next/server';
import { getDataSource } from '@/lib/db';
import { CarRepository } from '@/lib/repositories/car.repository';

export async function GET(
  _req: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const ds = await getDataSource();
    const carRepo = new CarRepository(ds);
    const car = await carRepo.findBySlug(params.slug);

    if (!car) {
      return NextResponse.json(
        { success: false, error: 'Car not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: car });
  } catch (error) {
    console.error(`[GET /api/cars/${params.slug}]`, error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
