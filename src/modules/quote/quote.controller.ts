import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { QuoteService } from './quote.service';
import { GetQuotesQueryDto } from './dto/get-quotes-query.dto';
import { CreateQuoteDto } from './dto/create-quote.dto';
import { UpdateQuoteDto } from './dto/update-quote.dto';
import { AuthGuard } from '@nestjs/passport';
import type { RequestWithUser } from 'src/common/interfaces/request-with-user.interface';

@UseGuards(AuthGuard('jwt'))
@Controller('api')
export class QuoteController {
  constructor(private readonly quoteService: QuoteService) {}

  @Get('quotes')
  async getQuotes(@Query() body: GetQuotesQueryDto) {
    const result = await this.quoteService.getQuotes(body);
    return {
      status: 200,
      data: result,
      message: 'Quotes fetched successfully',
    };
  }

  @Post('quote')
  async createQuote(@Body() body: CreateQuoteDto, @Req() req: RequestWithUser) {
    body.userUuid = req.user.userUuid;
    const result = await this.quoteService.createQuote(body);
    return {
      status: 200,
      data: result,
      message: 'Quote created successfully',
    };
  }

  @Put('quote')
  async updateQuote(@Body() body: UpdateQuoteDto, @Req() req: RequestWithUser) {
    body.userUuid = req.user.userUuid;
    const result = await this.quoteService.updateQuote(body);
    return {
      status: 200,
      data: result,
      message: 'Quote updated successfully',
    };
  }

  @Delete('quote/:quoteUuid')
  async deleteQuote(@Param('quoteUuid') quoteUuid: string) {
    await this.quoteService.deleteQuote(quoteUuid);
    return {
      status: 200,
      message: 'Quote deleted successfully',
    };
  }

  @Get('vote/quote')
  async getVoted(@Req() req: RequestWithUser) {
    const userUuid = req.user.userUuid;
    const result = await this.quoteService.getVoted(userUuid);
    return {
      status: 200,
      data: result,
      message: 'Quote updated successfully',
    };
  }

  @Post('vote/quote/:quoteUuid')
  async createVote(
    @Param('quoteUuid') quoteUuid: string,
    @Req() req: RequestWithUser,
  ) {
    const userUuid = req.user.userUuid;
    const result = await this.quoteService.createVote(userUuid, quoteUuid);
    return {
      status: 200,
      data: result,
      message: 'Quote updated successfully',
    };
  }

  @Delete('vote/quote')
  async deleteVote(@Req() req: RequestWithUser) {
    const userUuid = req.user.userUuid;
    await this.quoteService.deleteVote(userUuid);
    return {
      status: 200,
      message: 'Vote deleted successfully',
    };
  }
}
