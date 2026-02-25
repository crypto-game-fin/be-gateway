import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { UserProfile } from './user-profile.entity';
import { UserRole } from './user-role.entity';

@Entity({ name: 'user' })
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid', unique: true })
  payment_id: string;

  @Column({ type: 'uuid', unique: true })
  credit_id: string;

  @OneToOne(() => UserProfile, (userProfile) => userProfile.user)
  @JoinColumn({ name: 'user_profile' })
  user_profile: UserProfile;

  @OneToMany(() => UserRole, (userRole) => userRole.user)
  @JoinColumn({ name: 'user_role' })
  user_role: UserRole[];

  @Column({ type: 'boolean', default: true })
  is_active: boolean;

  @Column({ type: 'varchar', nullable: true })
  refresh_token: string;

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
