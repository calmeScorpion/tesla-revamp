import { DataSource, ILike, FindOptionsWhere } from 'typeorm';
import { Car } from '@/entities';
import { CarQueryDto } from '@/types';

/** TypeORM returns decimal columns as strings — convert them to numbers */
function normalizeDecimals(car: Car): Car {
  car.basePrice = Number(car.basePrice);
  car.acceleration = Number(car.acceleration);
  if (car.variants) {
    for (const v of car.variants) {
      v.price = Number(v.price);
      v.acceleration = Number(v.acceleration);
    }
  }
  if (car.colors) {
    for (const c of car.colors) {
      c.priceAddon = Number(c.priceAddon);
    }
  }
  return car;
}

export class CarRepository {
  private repo;

  constructor(dataSource: DataSource) {
    this.repo = dataSource.getRepository(Car);
  }

  async findAll(query: CarQueryDto) {
    const { page = 1, limit = 9, search, category, sortBy } = query;

    const where: FindOptionsWhere<Car> = { isActive: true };
    if (search) where.name = ILike(`%${search}%`);
    if (category) where.category = category as Car['category'];

    const orderMap: Record<string, object> = {
      price_asc: { basePrice: 'ASC' },
      price_desc: { basePrice: 'DESC' },
      range: { range: 'DESC' },
      speed: { topSpeed: 'DESC' },
      newest: { createdAt: 'DESC' },
    };

    const [data, total] = await this.repo.findAndCount({
      where,
      relations: { variants: true, colors: true, images: true },
      order: (orderMap[sortBy || 'newest'] || { createdAt: 'DESC' }) as Record<string, 'ASC' | 'DESC'>,
      take: limit,
      skip: (page - 1) * limit,
    });

    return { data: data.map(normalizeDecimals), total, page, limit };
  }

  async findBySlug(slug: string) {
    const car = await this.repo.findOne({
      where: { slug, isActive: true },
      relations: { variants: true, colors: true, images: true },
    });
    return car ? normalizeDecimals(car) : null;
  }

  async findFeatured() {
    const cars = await this.repo.find({
      where: { featured: true, isActive: true },
      relations: { colors: true, images: true },
      order: { createdAt: 'DESC' },
      take: 6,
    });
    return cars.map(normalizeDecimals);
  }
}
