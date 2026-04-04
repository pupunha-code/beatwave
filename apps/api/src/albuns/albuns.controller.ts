import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { AllowAnonymous } from '@thallesp/nestjs-better-auth';
import { albuns } from '@beatwave/database';
import { AlbunsService } from './albuns.service';
import { ArtistsService } from 'src/artists/artists.service';
import { TracksService } from 'src/tracks/tracks.service';
import { SpotifyService } from 'src/spotify/spotify.service';

@AllowAnonymous()
@Controller('albuns')
export class AlbunsController {
  constructor(
    private readonly albunsService: AlbunsService,
    private readonly artistsService: ArtistsService,
    private readonly tracksService: TracksService,
    private readonly spotifyService: SpotifyService,
  ) {}
  @Get('search')
  async searchAlbum(@Query('album_name') album: string) {
    if (!album?.trim()) {
      return {
        meta: {
          search_term: '',
          start_page: 1,
          items_per_page: 0,
          start_index: 0,
        },
        albuns: [],
      };
    }

    const albumResponse = await this.spotifyService.searchAlbum(album);
    return albumResponse;
  }

  @Post()
  create(@Body() createAlbunDto: Omit<typeof albuns.$inferInsert, 'id'>) {
    return this.albunsService.create(createAlbunDto);
  }

  @Get('info/:id')
  async getAlbumInfo(
    @Query('album') album: string,
    @Query('artist') artist: string,
    @Param('id') id: string,
  ) {
    if (!id?.trim()) {
      throw new BadRequestException('O id do álbum é obrigatório');
    }

    const albumBySpotifyId = await this.albunsService.findAlbumBySpotifyId(id);

    if (albumBySpotifyId) {
      const tracksDB = await this.tracksService.findAllByAlbumId(
        albumBySpotifyId.id,
      );
      return { album: albumBySpotifyId, tracks: tracksDB };
    }

    const albumDB =
      album?.trim() && artist?.trim()
        ? await this.albunsService.findAlbum({ artist, album })
        : null;

    if (albumDB) {
      const tracksDB = await this.tracksService.findAllByAlbumId(albumDB.id);
      return { album: albumDB, tracks: tracksDB };
    }

    const albumAPI = await this.spotifyService.getAlbumInfo(id);
    const artistName = albumAPI.artist;
    const artistDB = await this.artistsService.findOne(artistName);
    let artistId = artistDB?.id;
    if (!artistDB) {
      const artistCreated = await this.artistsService.create({
        name: artistName,
      });
      artistId = artistCreated.id;
    }

    const albumCreated = await this.albunsService.create({
      tags: albumAPI.tags,
      artists: albumAPI.artists,
      id_spotify: albumAPI.id_spotify,
      artist_id: artistId,
      cover: albumAPI.cover.photo_url,
      name: albumAPI.name,
      tracks_count: albumAPI.tracks.length,
      release_date: albumAPI.wiki.published,
    });

    const tracks = albumAPI.tracks.map((track) => ({
      artists: track.artists,
      id_spotify: track.id_spotify,
      id_album: albumCreated.id,
      name: track.name,
      duration: track.duration,
      position_original: track.position_original,
    }));

    const tracksCreated = await this.tracksService.create(tracks);
    return {
      album: albumCreated,
      tracks: tracksCreated,
    };
  }
}
