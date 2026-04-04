import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { OptionalAuth, Session } from '@thallesp/nestjs-better-auth';
import type { UserSession } from '@thallesp/nestjs-better-auth';
import { RatingService } from './rating.service';
import { CreateRatingDto } from './dto/create-rating.dto';

@Controller('rating')
export class RatingController {
  constructor(private readonly ratingService: RatingService) {}

  @Post()
  create(
    @Session() session: UserSession,
    @Body() createRatingDto: CreateRatingDto,
  ) {
    return this.ratingService.create(createRatingDto, session.user.id);
  }

  @OptionalAuth()
  @Get(':id')
  findOne(@Session() session: UserSession | null, @Param('id') id: string) {
    if (!session) {
      return { rating: 0 };
    }

    return this.ratingService.findOne(session.user.id, id);
  }
}
