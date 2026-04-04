import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { and, eq, tracks, tracksOrder } from '@beatwave/database';
import { v7 as uuidv7 } from 'uuid';
import { DrizzleService } from 'src/drizzle/drizzle.service';

@Injectable()
export class TracksService {
  constructor(private readonly drizzle: DrizzleService) {}

  create(data: Array<Omit<typeof tracks.$inferInsert, 'id'>>) {
    const dataWithIds = data.map((track) => ({
      id: uuidv7(),
      ...track,
    }));

    return this.drizzle.db.insert(tracks).values(dataWithIds).returning();
  }

  findAllByAlbumId(id_album: string) {
    return this.drizzle.db.query.tracks.findMany({
      where: eq(tracks.id_album, id_album),
      orderBy: (trackFields, { asc }) => [asc(trackFields.position_original)],
    });
  }

  async updateTracksOrder(
    id_album: string,
    id_user: string,
    id_tracks: string[],
  ) {
    return this.drizzle.db.transaction(async (tx) => {
      const albumTracks = await tx
        .select({ id: tracks.id })
        .from(tracks)
        .where(eq(tracks.id_album, id_album));

      if (albumTracks.length === 0) {
        throw new NotFoundException('Álbum não encontrado');
      }

      const validTrackIds = albumTracks.map((track) => track.id);
      const receivedTrackIds = id_tracks ?? [];
      const uniqueTrackIds = new Set(receivedTrackIds);

      if (receivedTrackIds.length !== validTrackIds.length) {
        throw new BadRequestException(
          'A ordem deve conter todas as faixas do álbum',
        );
      }

      if (uniqueTrackIds.size !== receivedTrackIds.length) {
        throw new BadRequestException(
          'A ordem não pode conter faixas repetidas',
        );
      }

      if (
        receivedTrackIds.some((trackId) => !validTrackIds.includes(trackId))
      ) {
        throw new BadRequestException(
          'A ordem contém faixas inválidas para este álbum',
        );
      }

      const [result] = await tx
        .insert(tracksOrder)
        .values({
          id: uuidv7(),
          id_album,
          id_user,
          track_ids: id_tracks,
        })
        .onConflictDoUpdate({
          target: [tracksOrder.id_user, tracksOrder.id_album],
          set: {
            track_ids: id_tracks,
            updated_at: new Date(),
          },
        })
        .returning();

      return result;
    });
  }

  async findTrackList(id_album: string, id_user: string) {
    const [storedTracksOrder, albumTracks] = await Promise.all([
      this.drizzle.db.query.tracksOrder.findFirst({
        where: and(
          eq(tracksOrder.id_user, id_user),
          eq(tracksOrder.id_album, id_album),
        ),
      }),
      this.drizzle.db.query.tracks.findMany({
        where: eq(tracks.id_album, id_album),
        orderBy: (trackFields, { asc }) => [asc(trackFields.position_original)],
      }),
    ]);

    if (!storedTracksOrder) {
      return albumTracks;
    }

    const tracksById = new Map(albumTracks.map((track) => [track.id, track]));
    const orderedTracks = storedTracksOrder.track_ids
      .map((trackId) => tracksById.get(trackId))
      .filter(
        (track): track is (typeof albumTracks)[number] => track !== undefined,
      );
    const remainingTracks = albumTracks.filter(
      (track) => !storedTracksOrder.track_ids.includes(track.id),
    );

    return [...orderedTracks, ...remainingTracks];
  }

  resetOrder(id_album: string, id_user: string) {
    return this.drizzle.db
      .delete(tracksOrder)
      .where(
        and(
          eq(tracksOrder.id_album, id_album),
          eq(tracksOrder.id_user, id_user),
        ),
      );
  }
}
