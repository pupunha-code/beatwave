import { Injectable } from '@nestjs/common';
import { artists, eq } from '@beatwave/database';
import { v7 as uuidv7 } from 'uuid';
import { DrizzleService } from 'src/drizzle/drizzle.service';

@Injectable()
export class ArtistsService {
  constructor(private readonly drizzle: DrizzleService) {}

  async create(data: { name: string; id_spotify?: string | null }) {
    const [artist] = await this.drizzle.db
      .insert(artists)
      .values({
        id: uuidv7(),
        name: data.name,
        id_spotify: data.id_spotify ?? null,
      })
      .returning();

    return artist;
  }

  async findOne(artist_name: string) {
    return await this.drizzle.db.query.artists.findFirst({
      where: eq(artists.name, artist_name),
    });
  }
}
