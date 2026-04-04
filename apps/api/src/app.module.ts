import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { AuthModule as BetterAuthModule } from '@thallesp/nestjs-better-auth';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DrizzleModule } from './drizzle/drizzle.module';
import { AvatarsModule } from './avatars/avatars.module';
import { AlbunsModule } from './albuns/albuns.module';
import { ArtistsModule } from './artists/artists.module';
import { TracksModule } from './tracks/tracks.module';
import { SpotifyModule } from './spotify/spotify.module';
import { ReviewsModule } from './reviews/reviews.module';
import { RatingModule } from './rating/rating.module';
import { StorageModule } from './storage/storage.module';
import { SearchModule } from './search/search.module';
import { UsersModule } from './users/users.module';
import { auth } from './auth/auth.config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot({
      throttlers: [{ ttl: 60_000, limit: 100 }],
    }),
    DrizzleModule,
    BetterAuthModule.forRoot({ auth }),
    AvatarsModule,
    AlbunsModule,
    ArtistsModule,
    TracksModule,
    SpotifyModule,
    ReviewsModule,
    RatingModule,
    StorageModule,
    SearchModule,
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService, { provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}
