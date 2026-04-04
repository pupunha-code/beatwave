import {
  IsString,
  IsOptional,
  IsNumber,
  IsDateString,
  MinLength,
  MaxLength,
  Min,
  Max,
} from 'class-validator';
import type { CreateReviewPayload } from '@beatwave/types';

export class CreateReviewDto implements CreateReviewPayload {
  @IsString()
  @MinLength(5)
  @MaxLength(5000)
  review: string;

  @IsDateString()
  listen_at: string;

  @IsString()
  id_album: string;

  @IsOptional()
  @IsNumber()
  @Min(0.5)
  @Max(5)
  rating?: number;
}
