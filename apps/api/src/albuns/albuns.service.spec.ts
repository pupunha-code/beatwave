import { Test, TestingModule } from '@nestjs/testing';
import { DrizzleService } from 'src/drizzle/drizzle.service';
import { AlbunsService } from './albuns.service';

describe('AlbunsService', () => {
  let service: AlbunsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AlbunsService,
        {
          provide: DrizzleService,
          useValue: {
            db: {},
          },
        },
      ],
    }).compile();

    service = module.get<AlbunsService>(AlbunsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
