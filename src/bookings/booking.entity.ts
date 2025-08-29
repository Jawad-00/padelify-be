import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn, Index
} from 'typeorm';
import { User } from 'src/users/user.entity';
import { Court } from 'src/courts/court.entity';

@Entity('bookings')
@Index(['court', 'startTime', 'endTime'])
export class Booking {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (u) => u.bookings, { eager: true })
  user: User;

  @ManyToOne(() => Court, (c) => c.bookings, { eager: true })
  court: Court;

  @Column({ type: 'timestamptz' })
  startTime: Date;

  @Column({ type: 'timestamptz' })
  endTime: Date;

  @Column({ type: 'enum', enum: ['confirmed','cancelled'], default: 'confirmed' })
  status: 'confirmed' | 'cancelled';

  @Column({ type: 'numeric', nullable: true })
  price?: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
