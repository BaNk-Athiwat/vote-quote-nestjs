import { Quote } from 'src/modules/quote/entities/quote.entity';
import { User } from 'src/modules/user/entities/user.entity';
import {
  Entity,
  PrimaryColumn,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
@Entity('vote')
export class Vote {
  @PrimaryColumn({ name: 'user_uuid' })
  user_uuid: string;

  @PrimaryColumn({ name: 'quote_uuid' })
  quote_uuid: string;

  @ManyToOne(() => User, (user) => user.votes)
  @JoinColumn({ name: 'user_uuid' })
  user_relation: User;

  @ManyToOne(() => Quote, (quote) => quote.votes)
  @JoinColumn({ name: 'quote_uuid' })
  quote_relation: Quote;

  @CreateDateColumn({ name: 'create_date' })
  create_date: Date;

  @UpdateDateColumn({ name: 'update_date' })
  update_date: Date;
}
