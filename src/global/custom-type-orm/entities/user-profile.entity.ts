import {
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
  Column,
} from 'typeorm';
import { User } from './user.entity';
import { IsEmail } from 'class-validator';

@Entity({ name: 'user_profile' })
export class UserProfile {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => User, (user) => user.user_profile)
  @JoinColumn({ name: 'user' })
  user: User;

  @Column({ nullable: true, type: 'varchar', unique: true })
  @IsEmail({}, { message: 'Email must be a valid email address' })
  email: string;

  @Column({ nullable: false, type: 'varchar' })
  full_name: string;

  @Column({ nullable: true, unique: false })
  google_id: string;

  @Column({})
  @CreateDateColumn({
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
    select: true,
  })
  createdAt: Date;

  @UpdateDateColumn({
    type: 'timestamptz',
    default: () => 'CURRENT_TIMESTAMP',
    select: true,
  })
  updatedAt: Date;
}
