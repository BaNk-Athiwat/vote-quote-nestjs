import { User } from 'src/modules/user/entities/user.entity';
import { Vote } from 'src/modules/vote/entities/vote.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
@Entity('quote')
export class Quote {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text')
  text: string;

  @Column()
  author: string; // This is the FK to user.id

  @ManyToOne(() => User, (user) => user.quotes)
  @JoinColumn({ name: 'author' })
  author_relation: User;

  @OneToMany(() => Vote, (vote) => vote.quote_relation)
  votes: Vote[];

  @CreateDateColumn({ name: 'create_date' })
  create_date: Date;

  @UpdateDateColumn({ name: 'update_date' })
  update_date: Date;
  // Virtual property for vote count
  voteCount?: number;
}
