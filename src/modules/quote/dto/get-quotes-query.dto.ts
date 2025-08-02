import { IsNumberString, IsOptional, IsString } from 'class-validator';

export class GetQuotesQueryDto {
  @IsOptional()
  @IsNumberString()
  page?: string;

  @IsOptional()
  @IsString()
  searchTerm?: string;

  @IsOptional()
  @IsString()
  sortBy?: string;

  @IsOptional()
  @IsString()
  filterBy?: string;
}
