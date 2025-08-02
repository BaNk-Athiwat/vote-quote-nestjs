import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Quote } from 'src/modules/quote/entities/quote.entity';
import { Vote } from 'src/modules/vote/entities/vote.entity';
import { Exclude } from 'class-transformer';

@Entity('user')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  username: string;

  @Column()
  @Exclude()
  password: string;

  @OneToMany(() => Quote, (quote) => quote.author_relation)
  quotes: Quote[];

  @OneToMany(() => Vote, (vote) => vote.user_relation)
  votes: Vote[];

  @CreateDateColumn({ name: 'create_date' })
  create_date: Date;

  @UpdateDateColumn({ name: 'update_date' })
  update_date: Date;
}
