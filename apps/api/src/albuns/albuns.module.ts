import { Module } from '@nestjs/common';
import { AlbunsService } from './albuns.service';
import { AlbunsController } from './albuns.controller';
import { ArtistsModule } from 'src/artists/artists.module';
import { TracksModule } from 'src/tracks/tracks.module';
import { SpotifyModule } from 'src/spotify/spotify.module';

@Module({
  controllers: [AlbunsController],
  providers: [AlbunsService],
  imports: [ArtistsModule, TracksModule, SpotifyModule],
})
export class AlbunsModule {}
