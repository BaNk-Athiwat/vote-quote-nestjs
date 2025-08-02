import { IsNotEmpty, IsUUID } from 'class-validator';

export class CreateQuoteDto {
  @IsNotEmpty()
  text: string;

  @IsUUID()
  userUuid: string;
}
