import { DataSource, ILike, FindOptionsWhere } from 'typeorm';
import { Car } from '@/entities';
import { CarQueryDto } from '@/types';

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

    return { data, total, page, limit };
  }

  async findBySlug(slug: string) {
    return this.repo.findOne({
      where: { slug, isActive: true },
      relations: { variants: true, colors: true, images: true },
    });
  }

  async findFeatured() {
    return this.repo.find({
      where: { featured: true, isActive: true },
      relations: { colors: true, images: true },
      order: { createdAt: 'DESC' },
      take: 6,
    });
  }
}
