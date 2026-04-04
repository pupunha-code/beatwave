import { Injectable } from '@nestjs/common';
import { albuns, eq, ilike } from '@beatwave/database';
import { v7 as uuidv7 } from 'uuid';
import { DrizzleService } from 'src/drizzle/drizzle.service';

@Injectable()
export class AlbunsService {
  constructor(private readonly drizzle: DrizzleService) {}

  private async findAlbumById(id: string) {
    return await this.drizzle.db.query.albuns.findFirst({
      where: eq(albuns.id, id),
      with: {
        Artist: true,
      },
    });
  }

  async create(data: Omit<typeof albuns.$inferInsert, 'id'>) {
    const [createdAlbum] = await this.drizzle.db
      .insert(albuns)
      .values({
        id: uuidv7(),
        ...data,
      })
      .returning({
        id: albuns.id,
      });

    return await this.findAlbumById(createdAlbum.id);
  }

  async findAlbum({ album, artist }: { album: string; artist: string }) {
    const albumsFound = (await this.drizzle.db.query.albuns.findMany({
      where: ilike(albuns.name, album),
      with: {
        Artist: true,
      },
      limit: 10,
    })) as Array<typeof albuns.$inferSelect & { Artist: { name: string } }>;

    return (
      albumsFound.find(
        (currentAlbum) =>
          currentAlbum.Artist.name.toLowerCase() === artist.toLowerCase(),
      ) ?? null
    );
  }

  async findAlbumBySpotifyId(id_spotify: string) {
    return await this.drizzle.db.query.albuns.findFirst({
      where: eq(albuns.id_spotify, id_spotify),
      with: {
        Artist: true,
      },
    });
  }
}
