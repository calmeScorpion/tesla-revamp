import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';
import { Variant } from './Variant.entity';
import { CarColor } from './CarColor.entity';
import { CarImage } from './CarImage.entity';

@Entity('cars')
export class Car {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index()
  @Column({ unique: true })
  slug: string;

  @Index()
  @Column()
  name: string;

  @Column()
  tagline: string;

  @Column('text')
  description: string;

  @Column('decimal', { precision: 10, scale: 2 })
  basePrice: number;

  @Column('int', { comment: 'Range in miles' })
  range: number;

  @Column('int', { comment: 'Top speed in mph' })
  topSpeed: number;

  @Column('decimal', { precision: 4, scale: 1, comment: '0-60 mph in seconds' })
  acceleration: number;

  @Index()
  @Column({
    type: 'enum',
    enum: ['sedan', 'suv', 'truck', 'roadster'],
  })
  category: 'sedan' | 'suv' | 'truck' | 'roadster';

  @Column({ default: false })
  featured: boolean;

  @Column({ default: true })
  isActive: boolean;

  @OneToMany(() => Variant, (v) => v.car, { cascade: true, eager: false })
  variants: Variant[];

  @OneToMany(() => CarColor, (c) => c.car, { cascade: true, eager: false })
  colors: CarColor[];

  @OneToMany(() => CarImage, (i) => i.car, { cascade: true, eager: false })
  images: CarImage[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
