import { Test, TestingModule } from '@nestjs/testing';
import { DrizzleService } from 'src/drizzle/drizzle.service';
import { RatingService } from './rating.service';

describe('RatingService', () => {
  let service: RatingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RatingService,
        {
          provide: DrizzleService,
          useValue: {
            db: {},
          },
        },
      ],
    }).compile();

    service = module.get<RatingService>(RatingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
