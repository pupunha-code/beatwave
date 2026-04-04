import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { createPostgresClient, drizzle, schema, sql } from '@beatwave/database';

@Injectable()
export class DrizzleService implements OnModuleInit, OnModuleDestroy {
  private client = createPostgresClient();
  public db: any = drizzle(this.client, { schema });

  async onModuleInit() {}

  async ping() {
    await this.db.execute(sql`select 1`);
  }

  async onModuleDestroy() {
    if (this.client) {
      await this.client.end();
    }
  }
}
