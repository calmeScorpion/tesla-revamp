import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Car } from './Car.entity';

@Entity('car_colors')
export class CarColor {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  hex: string;

  @Column()
  imageUrl: string;

  @Column({ default: false })
  isDefault: boolean;

  @Column('decimal', { precision: 8, scale: 2, default: 0 })
  priceAddon: number;

  @ManyToOne(() => Car, (car) => car.colors, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'carId' })
  car: Car;

  @Column()
  carId: string;
}
