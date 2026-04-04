import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { createPostgresClient, drizzle, schema } from '@beatwave/database';

@Injectable()
export class DrizzleService implements OnModuleInit, OnModuleDestroy {
  private client = createPostgresClient();
  public db: any = drizzle(this.client, { schema });

  async onModuleInit() {}

  async onModuleDestroy() {
    if (this.client) {
      await this.client.end();
    }
  }
}
