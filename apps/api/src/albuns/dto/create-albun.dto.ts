import { IsString, MaxLength } from 'class-validator';

export class CreateAlbumDto {
  @IsString()
  @MaxLength(500)
  cover: string;

  @IsString()
  @MaxLength(300)
  name: string;
}
