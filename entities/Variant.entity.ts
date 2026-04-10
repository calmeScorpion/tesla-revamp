import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Car } from './Car.entity';

@Entity('variants')
export class Variant {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column('int')
  range: number;

  @Column('int')
  topSpeed: number;

  @Column('decimal', { precision: 4, scale: 1 })
  acceleration: number;

  @Column({ default: false })
  isDefault: boolean;

  @ManyToOne(() => Car, (car) => car.variants, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'carId' })
  car: Car;

  @Column()
  carId: string;
}
