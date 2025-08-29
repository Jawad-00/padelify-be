import {
  Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn
} from 'typeorm';
import { Booking } from 'src/bookings/booking.entity';

@Entity('courts')
export class Court {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string; // Court 1, Court 2, etc.

  @Column({ nullable: true })
  description?: string;

  @Column({ type: 'enum', enum: ['available','maintenance','closed'], default: 'available' })
  status: 'available' | 'maintenance' | 'closed';

  @OneToMany(() => Booking, (b) => b.court)
  bookings: Booking[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
