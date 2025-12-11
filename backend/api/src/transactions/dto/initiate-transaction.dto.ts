import { IsNotEmpty, IsNumber, IsPositive, IsString } from 'class-validator';

export class InitiateTransactionDto {
  @IsString()
  @IsNotEmpty()
  fromAccount: string;

  @IsString()
  @IsNotEmpty()
  toAccount: string;

  @IsNumber()
  @IsPositive()
  amount: number;

  @IsString()
  @IsNotEmpty()
  currency: string;

  @IsString()
  @IsNotEmpty()
  userId: string;
}
