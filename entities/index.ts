import 'reflect-metadata';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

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

@Entity('car_images')
export class CarImage {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  url: string;

  @Column()
  alt: string;

  @Column({ default: false })
  isPrimary: boolean;

  @Column({ default: 0 })
  sortOrder: number;

  @ManyToOne(() => Car, (car) => car.images, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'carId' })
  car: Car;

  @Column()
  carId: string;
}
