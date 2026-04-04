import { Test, TestingModule } from '@nestjs/testing';
import { SpotifyService } from 'src/spotify/spotify.service';
import { UsersService } from 'src/users/users.service';
import { SearchType } from './dto/search-query.dto';
import { SearchService } from './search.service';

describe('SearchService', () => {
  let service: SearchService;
  const usersService = {
    searchUsers: jest.fn(),
  };
  const spotifyService = {
    searchAlbum: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SearchService,
        {
          provide: UsersService,
          useValue: usersService,
        },
        {
          provide: SpotifyService,
          useValue: spotifyService,
        },
      ],
    }).compile();

    service = module.get<SearchService>(SearchService);
  });

  it('busca com @ retorna somente usuários', async () => {
    usersService.searchUsers.mockResolvedValue([
      { id: '1', name: 'Alex', image: null, username: 'alex' },
    ]);

    const result = await service.search({ q: '@alex', type: SearchType.ALL });

    expect(usersService.searchUsers).toHaveBeenCalledWith('alex');
    expect(spotifyService.searchAlbum).not.toHaveBeenCalled();
    expect(result).toEqual({
      users: [{ id: '1', name: 'Alex', image: null, username: 'alex' }],
      albums: [],
    });
  });

  it('busca all retorna usuários e álbuns', async () => {
    usersService.searchUsers.mockResolvedValue([
      { id: '1', name: 'Alex', image: null, username: 'alex' },
    ]);
    spotifyService.searchAlbum.mockResolvedValue({
      albuns: [
        { id_spotify: '10', name: 'Blonde', cover: '', artist: 'Frank Ocean' },
      ],
    });

    const result = await service.search({ q: 'blonde', type: SearchType.ALL });

    expect(usersService.searchUsers).toHaveBeenCalledWith('blonde');
    expect(spotifyService.searchAlbum).toHaveBeenCalledWith('blonde');
    expect(result).toEqual({
      users: [{ id: '1', name: 'Alex', image: null, username: 'alex' }],
      albums: [
        { id_spotify: '10', name: 'Blonde', cover: '', artist: 'Frank Ocean' },
      ],
    });
  });

  it('busca users nao retorna álbuns', async () => {
    usersService.searchUsers.mockResolvedValue([
      { id: '1', name: 'Alex', image: null, username: 'alex' },
    ]);

    const result = await service.search({ q: 'alex', type: SearchType.USERS });

    expect(usersService.searchUsers).toHaveBeenCalledWith('alex');
    expect(spotifyService.searchAlbum).not.toHaveBeenCalled();
    expect(result.albums).toEqual([]);
  });

  it('busca albums nao retorna usuários', async () => {
    spotifyService.searchAlbum.mockResolvedValue({
      albuns: [
        { id_spotify: '10', name: 'Blonde', cover: '', artist: 'Frank Ocean' },
      ],
    });

    const result = await service.search({
      q: 'blonde',
      type: SearchType.ALBUMS,
    });

    expect(usersService.searchUsers).not.toHaveBeenCalled();
    expect(spotifyService.searchAlbum).toHaveBeenCalledWith('blonde');
    expect(result.users).toEqual([]);
  });
});
