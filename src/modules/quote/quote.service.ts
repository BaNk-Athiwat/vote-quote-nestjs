import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Quote } from './entities/quote.entity';
import { Repository } from 'typeorm';
import { GetQuotesQueryDto } from './dto/get-quotes-query.dto';
import { QuotesResponseDto } from './dto/response-quotes.dto';
import { CreateQuoteDto } from './dto/create-quote.dto';
import { User } from '../user/entities/user.entity';
import { UpdateQuoteDto } from './dto/update-quote.dto';
import { Vote } from '../vote/entities/vote.entity';

interface RawQuote {
  q_id: string;
  q_text: string;
  u_name: string;
  q_create_date: Date;
  q_update_date: Date;
  v_user_uuid?: string | null;
}

@Injectable()
export class QuoteService {
  constructor(
    @InjectRepository(Quote)
    private quoteRepository: Repository<Quote>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Vote)
    private readonly voteRepository: Repository<Vote>,
  ) {}

  async getQuotes(req: GetQuotesQueryDto) {
    const { page, searchTerm, sortBy, filterBy } = req;
    const pageSize = 5;
    const skip = (Number(page) - 1) * pageSize;

    const query = this.quoteRepository
      .createQueryBuilder('q')
      .innerJoin('q.author_relation', 'u')
      .leftJoin('q.votes', 'v')
      .where('q.text ILIKE :searchTerm', {
        searchTerm: `%${searchTerm || ''}%`,
      });

    if (filterBy === 'hasVote') {
      query.andWhere('v.quote_uuid IS NOT NULL');
    } else if (filterBy === 'noVote') {
      query.andWhere('v.quote_uuid IS NULL');
    }

    if (sortBy === 'newest') {
      query.orderBy('q.create_date', 'DESC');
    } else if (sortBy === 'Oldest') {
      query.orderBy('q.create_date', 'ASC');
    }
    query.addOrderBy('q.text', 'ASC');

    query.limit(pageSize).offset(skip);

    const quotes = await query
      .select([
        'q.id',
        'q.text',
        'u.name',
        'q.create_date',
        'q.update_date',
        'v.user_uuid',
      ])
      .getRawMany<RawQuote>();

    const result: QuotesResponseDto[] = quotes.map((q) => ({
      id: q.q_id,
      text: q.q_text,
      author: q.u_name,
      voted: q.v_user_uuid ? true : false,
      create_date: q.q_create_date,
      update_date: q.q_update_date,
    }));

    return result;
  }

  async createQuote(req: CreateQuoteDto) {
    const { text, userUuid } = req;

    const user = await this.userRepository.findOne({
      where: { id: userUuid },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const newQuote = this.quoteRepository.create({
      text,
      author_relation: user,
    });

    const quote = await this.quoteRepository.save(newQuote);

    const result: QuotesResponseDto = {
      id: quote.id,
      text: quote.text,
      author: quote.author_relation.name,
      voted: false,
      create_date: quote.create_date,
      update_date: quote.update_date,
    };

    return result;
  }

  async updateQuote(req: UpdateQuoteDto) {
    const { text, userUuid, id } = req;

    const quote = await this.quoteRepository.findOne({
      where: { id, author_relation: { id: userUuid } },
    });

    if (!quote) {
      throw new NotFoundException('Quote not found or not owned by user');
    }

    quote.text = text?.toString() || quote.text;

    return await this.quoteRepository.save(quote);
  }

  deleteQuote = async (quoteUuid: string) => {
    const result = await this.quoteRepository.delete({ id: quoteUuid });
    if (result.affected === 0) throw new NotFoundException('Quote not found');
  };

  async getVoted(userUuid: string) {
    const voted = await this.voteRepository.findOne({
      where: { user_uuid: userUuid },
    });

    if (voted) {
      return voted.quote_uuid;
    } else {
      return '';
    }
  }

  async createVote(userUuid: string, quoteUuid: string) {
    const user = await this.userRepository.findOne({
      where: { id: userUuid },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const newVote = this.voteRepository.create({
      user_relation: user,
      quote_uuid: quoteUuid,
    });

    const vote = await this.voteRepository.save(newVote);

    return vote.quote_uuid;
  }

  async deleteVote(userUuid: string) {
    const result = await this.voteRepository.delete({ user_uuid: userUuid });
    if (result.affected === 0) throw new NotFoundException('Vote not found');
  }
}
