import { Test, TestingModule } from '@nestjs/testing';
import { AlbunsController } from './albuns.controller';
import { AlbunsService } from './albuns.service';
import { ArtistsService } from 'src/artists/artists.service';
import { SpotifyService } from 'src/spotify/spotify.service';
import { TracksService } from 'src/tracks/tracks.service';

describe('AlbunsController', () => {
  let controller: AlbunsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AlbunsController],
      providers: [
        {
          provide: AlbunsService,
          useValue: {},
        },
        {
          provide: ArtistsService,
          useValue: {},
        },
        {
          provide: TracksService,
          useValue: {},
        },
        {
          provide: SpotifyService,
          useValue: {},
        },
      ],
    }).compile();

    controller = module.get<AlbunsController>(AlbunsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
