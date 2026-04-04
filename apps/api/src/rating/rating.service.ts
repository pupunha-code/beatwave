import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { albuns, and, eq, ratings } from '@beatwave/database';
import { v7 as uuidv7 } from 'uuid';
import { DrizzleService } from 'src/drizzle/drizzle.service';
import { CreateRatingDto } from './dto/create-rating.dto';

@Injectable()
export class RatingService {
  constructor(private readonly drizzle: DrizzleService) {}

  private validateRating(rating: number) {
    if (rating < 0.5 || rating > 5 || rating * 2 !== Math.round(rating * 2)) {
      throw new BadRequestException('A nota deve estar entre 0.5 e 5');
    }
  }

  async create(data: CreateRatingDto, id_user: string) {
    if (!data.id_album?.trim()) {
      throw new BadRequestException('O álbum é obrigatório');
    }

    this.validateRating(data.rating);

    const album = await this.drizzle.db.query.albuns.findFirst({
      where: eq(albuns.id, data.id_album),
      columns: {
        id: true,
      },
    });

    if (!album) {
      throw new NotFoundException('Álbum não encontrado');
    }

    const [rating] = await this.drizzle.db
      .insert(ratings)
      .values({
        id: uuidv7(),
        rating: data.rating,
        id_user,
        id_album: data.id_album,
      })
      .onConflictDoUpdate({
        target: [ratings.id_user, ratings.id_album],
        set: {
          rating: data.rating,
          updated_at: new Date(),
        },
      })
      .returning({
        rating: ratings.rating,
      });

    return rating;
  }

  async findOne(id_user: string, id_album: string) {
    const rating = await this.drizzle.db.query.ratings.findFirst({
      where: and(eq(ratings.id_user, id_user), eq(ratings.id_album, id_album)),
      columns: {
        rating: true,
      },
    });

    return rating ?? { rating: 0 };
  }
}
