import { IsString, MaxLength } from 'class-validator';

export class CreateArtistDto {
  @IsString()
  @MaxLength(300)
  name: string;
}
