import { Controller, Get } from '@nestjs/common';
import { AllowAnonymous } from '@thallesp/nestjs-better-auth';
import { AppService } from './app.service';
import { ReviewsService } from './reviews/reviews.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly reviewsService: ReviewsService,
  ) {}
  @AllowAnonymous()
  @Get('health')
  async healthCheck(): Promise<{ status: string; timestamp: string }> {
    await this.reviewsService.count();
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
    };
  }
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
