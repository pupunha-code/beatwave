import { Transform } from 'class-transformer';
import { IsEnum, IsOptional, IsString, MinLength } from 'class-validator';

export enum SearchType {
  ALL = 'all',
  USERS = 'users',
  ALBUMS = 'albums',
}

export class SearchQueryDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(2)
  q: string;

  @Transform(({ value }) => value ?? SearchType.ALL)
  @IsOptional()
  @IsEnum(SearchType)
  type: SearchType = SearchType.ALL;
}
