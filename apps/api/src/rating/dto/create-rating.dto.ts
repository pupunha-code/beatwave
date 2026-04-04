import { IsString, IsNumber, Min, Max } from 'class-validator';

export class CreateRatingDto {
  @IsString()
  id_album: string;

  @IsNumber()
  @Min(0.5)
  @Max(5)
  rating: number;
}
