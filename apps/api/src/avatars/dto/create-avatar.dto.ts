import { IsString, MaxLength } from 'class-validator';

export class CreateAvatarDto {
  @IsString()
  @MaxLength(500)
  photoURL: string;

  @IsString()
  userId: string;
}
