import { Injectable } from '@nestjs/common';
import type { ISearchResponse } from '@beatwave/types';
import { SpotifyService } from 'src/spotify/spotify.service';
import { UsersService } from 'src/users/users.service';
import { SearchQueryDto, SearchType } from './dto/search-query.dto';

@Injectable()
export class SearchService {
  constructor(
    private readonly usersService: UsersService,
    private readonly spotifyService: SpotifyService,
  ) {}

  async search(dto: SearchQueryDto): Promise<ISearchResponse> {
    const isUserLookup = dto.q.startsWith('@');
    const term = isUserLookup ? dto.q.replace(/^@+/, '').trim() : dto.q.trim();
    const type = isUserLookup ? SearchType.USERS : dto.type;

    if (type === SearchType.USERS) {
      const users = await this.usersService.searchUsers(term);
      return { users, albums: [] };
    }

    if (type === SearchType.ALBUMS) {
      const albumsResponse = await this.spotifyService.searchAlbum(term);
      return { users: [], albums: albumsResponse.albuns };
    }

    const [users, albumsResponse] = await Promise.all([
      this.usersService.searchUsers(term),
      this.spotifyService.searchAlbum(term),
    ]);

    return {
      users,
      albums: albumsResponse.albuns,
    };
  }
}
