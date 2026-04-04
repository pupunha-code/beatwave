import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { AllowAnonymous } from '@thallesp/nestjs-better-auth';
import { AppService } from './app.service';
import { DrizzleService } from './drizzle/drizzle.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly drizzleService: DrizzleService,
  ) {}

  @AllowAnonymous()
  @Get('health')
  async healthCheck(): Promise<{
    status: string;
    database: string;
    timestamp: string;
  }> {
    const timestamp = new Date().toISOString();

    try {
      await this.drizzleService.ping();

      return {
        status: 'ok',
        database: 'ok',
        timestamp,
      };
    } catch {
      throw new ServiceUnavailableException({
        status: 'error',
        database: 'unavailable',
        timestamp,
      });
    }
  }

  @AllowAnonymous()
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
