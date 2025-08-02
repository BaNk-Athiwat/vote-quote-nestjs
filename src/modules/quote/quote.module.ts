import { Module } from '@nestjs/common';
import { QuoteService } from './quote.service';
import { QuoteController } from './quote.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Quote } from './entities/quote.entity';
import { User } from '../user/entities/user.entity';
import { Vote } from '../vote/entities/vote.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Quote, User, Vote])],
  controllers: [QuoteController],
  providers: [QuoteService],
})
export class QuoteModule {}
