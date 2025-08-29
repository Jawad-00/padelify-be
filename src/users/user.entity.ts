import {
  Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn
} from 'typeorm';
import { Booking } from 'src/bookings/booking.entity';

export type UserRole = 'player' | 'admin';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  name: string;

  @Column()
  password: string; // hashed

  @Column({ type: 'enum', enum: ['player','admin'], default: 'player' })
  role: UserRole;

  @OneToMany(() => Booking, (b) => b.user)
  bookings: Booking[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
