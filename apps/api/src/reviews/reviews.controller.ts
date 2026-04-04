import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AllowAnonymous, Session } from '@thallesp/nestjs-better-auth';
import type { UserSession } from '@thallesp/nestjs-better-auth';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post()
  create(
    @Session() session: UserSession,
    @Body() createReviewDto: CreateReviewDto,
  ) {
    return this.reviewsService.create(createReviewDto, session.user.id);
  }

  @AllowAnonymous()
  @Get(':id_album')
  findAll(@Param('id_album') id_album: string) {
    return this.reviewsService.findAll(id_album);
  }
}
