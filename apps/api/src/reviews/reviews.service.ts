import { BadRequestException, Injectable } from '@nestjs/common';
import { albuns, count, eq, ratings, reviews } from '@beatwave/database';
import { v7 as uuidv7 } from 'uuid';
import { DrizzleService } from 'src/drizzle/drizzle.service';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class ReviewsService {
  constructor(private readonly drizzle: DrizzleService) {}

  private validateRating(rating?: number) {
    if (rating === undefined) {
      return;
    }

    if (rating < 0.5 || rating > 5 || rating * 2 !== Math.round(rating * 2)) {
      throw new BadRequestException('A nota deve estar entre 0.5 e 5');
    }
  }

  count() {
    return this.drizzle.db
      .select({ count: count() })
      .from(reviews)
      .then(([result]) => Number(result?.count ?? 0));
  }

  async create(createReviewDto: CreateReviewDto, id_user: string) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(createReviewDto.listen_at)) {
      throw new BadRequestException('A data deve estar no formato YYYY-MM-DD');
    }

    if (!createReviewDto.id_album?.trim()) {
      throw new BadRequestException('O álbum é obrigatório');
    }

    const reviewText = createReviewDto.review?.trim();

    if (!reviewText || reviewText.length < 5) {
      throw new BadRequestException(
        'A review deve ter pelo menos 5 caracteres',
      );
    }

    this.validateRating(createReviewDto.rating);

    const album = await this.drizzle.db.query.albuns.findFirst({
      where: eq(albuns.id, createReviewDto.id_album),
      columns: {
        id: true,
      },
    });

    if (!album) {
      throw new BadRequestException('Álbum não encontrado');
    }

    const listenAt = new Date(`${createReviewDto.listen_at}T00:00:00.000Z`);

    if (Number.isNaN(listenAt.getTime())) {
      throw new BadRequestException('Data de escuta inválida');
    }

    return this.drizzle.db.transaction(async (tx) => {
      const [review] = await tx
        .insert(reviews)
        .values({
          id: uuidv7(),
          review: reviewText,
          rating: createReviewDto.rating ?? null,
          listen_at: listenAt,
          id_user,
          id_album: createReviewDto.id_album,
        })
        .returning();

      if (createReviewDto.rating !== undefined) {
        await tx
          .insert(ratings)
          .values({
            id: uuidv7(),
            rating: createReviewDto.rating,
            id_user,
            id_album: createReviewDto.id_album,
          })
          .onConflictDoUpdate({
            target: [ratings.id_user, ratings.id_album],
            set: {
              rating: createReviewDto.rating,
              updated_at: new Date(),
            },
          });
      }

      return review;
    });
  }

  async findAll(id_album: string) {
    const albumReviews = await this.drizzle.db.query.reviews.findMany({
      where: eq(reviews.id_album, id_album),
      with: {
        User: {
          columns: {
            name: true,
            username: true,
            image: true,
          },
        },
      },
      orderBy: (reviewFields, { desc }) => [desc(reviewFields.created_at)],
    });

    return albumReviews.map((review) => ({
      id: review.id,
      review: review.review,
      listen_at: review.listen_at,
      created_at: review.created_at,
      User: review.User,
      Ratings:
        review.rating === null
          ? []
          : [
              {
                rating: review.rating,
              },
            ],
    }));
  }
}
