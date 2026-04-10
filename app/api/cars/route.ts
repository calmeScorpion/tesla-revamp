import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getDataSource } from '@/lib/db';
import { CarRepository } from '@/lib/repositories/car.repository';
import { carQuerySchema } from '@/lib/validators/car.validator';

export async function GET(req: NextRequest) {
  try {
    const params = Object.fromEntries(req.nextUrl.searchParams);
    const query = carQuerySchema.parse(params);

    const ds = await getDataSource();
    const carRepo = new CarRepository(ds);
    const result = await carRepo.findAll(query);

    return NextResponse.json({
      success: true,
      data: result.data,
      meta: {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: Math.ceil(result.total / result.limit),
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid query parameters',
          details: error.issues,
        },
        { status: 400 }
      );
    }
    console.error('[GET /api/cars]', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
