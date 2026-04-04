// src/spotify/spotify.service.ts
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import * as Buffer from 'buffer';
import { HttpService } from '@nestjs/axios';
import type { IAlbumSearchResultsResponse } from '@beatwave/types';
import {
  SpotifyAlbum,
  SpotifyAlbumSearchResponse,
} from './interfaces/ISpotifyAlbumResponse';
import { IAlbum } from 'src/albuns/Interfaces/IAlbum';

function normalizeSearchText(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function getAlbumSearchScore(
  query: string,
  albumName: string,
  artistName: string,
) {
  const normalizedQuery = normalizeSearchText(query);
  const normalizedAlbum = normalizeSearchText(albumName);
  const normalizedArtist = normalizeSearchText(artistName);
  const fullText = `${normalizedAlbum} ${normalizedArtist}`;
  const parts = normalizedQuery
    .split('-')
    .map((part) => part.trim())
    .filter(Boolean);
  let score = 0;

  if (normalizedAlbum === normalizedQuery) score += 100;
  if (fullText === normalizedQuery) score += 110;
  if (normalizedAlbum.startsWith(normalizedQuery)) score += 70;
  if (normalizedArtist.startsWith(normalizedQuery)) score += 35;
  if (normalizedAlbum.includes(normalizedQuery)) score += 45;
  if (normalizedArtist.includes(normalizedQuery)) score += 20;

  const queryTokens = normalizedQuery.split(' ').filter(Boolean);
  for (const token of queryTokens) {
    if (normalizedAlbum.includes(token)) score += 8;
    if (normalizedArtist.includes(token)) score += 4;
  }

  if (parts.length === 2) {
    const [firstPart, secondPart] = parts;
    if (
      normalizedAlbum.includes(firstPart) &&
      normalizedArtist.includes(secondPart)
    )
      score += 60;
    if (
      normalizedAlbum.includes(secondPart) &&
      normalizedArtist.includes(firstPart)
    )
      score += 60;
  }

  return score;
}

@Injectable()
export class SpotifyService {
  private accessToken: string;
  private tokenExpiresAt: number;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  async authenticate(): Promise<void> {
    const clientId = process.env.SPOTIFY_CLIENT_ID;
    const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
    const authBuffer = Buffer.Buffer.from(
      `${clientId}:${clientSecret}`,
    ).toString('base64');

    const headers = {
      Authorization: `Basic ${authBuffer}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    };

    const data = new URLSearchParams({ grant_type: 'client_credentials' });

    const response = await firstValueFrom(
      this.httpService.post(
        'https://accounts.spotify.com/api/token',
        data.toString(),
        {
          headers,
        },
      ),
    );

    this.accessToken = response.data.access_token;
    this.tokenExpiresAt = Date.now() + response.data.expires_in * 1000;
  }

  async getAccessToken(): Promise<string> {
    if (!this.accessToken || Date.now() >= this.tokenExpiresAt) {
      await this.authenticate();
    }
    return this.accessToken;
  }

  async searchAlbum(name: string): Promise<any> {
    const token = await this.getAccessToken();
    const headers = {
      Authorization: `Bearer ${token}`,
    };

    const response = await firstValueFrom(
      this.httpService.get<SpotifyAlbumSearchResponse>(
        `https://api.spotify.com/v1/search`,
        {
          headers,
          params: {
            q: name,
            type: 'album',
            limit: 50,
          },
        },
      ),
    );
    const rankedAlbums = response.data.albums.items
      .map((album) => {
        const artist = album.artists[0]?.name ?? '';

        return {
          id_spotify: album.id,
          name: album.name,
          cover: album.images.find((image) => image.width === 640)?.url || '',
          artist,
          score: getAlbumSearchScore(name, album.name, artist),
        };
      })
      .sort((firstAlbum, secondAlbum) => secondAlbum.score - firstAlbum.score)
      .map((album) => ({
        id_spotify: album.id_spotify,
        name: album.name,
        cover: album.cover,
        artist: album.artist,
      }));

    const data: IAlbumSearchResultsResponse = {
      meta: {
        search_term: name,
        start_page: 1,
        items_per_page: response.data.albums.limit,
        start_index: response.data.albums.offset,
      },
      albuns: rankedAlbums,
    };
    return data;
  }

  async getAlbumInfo(id: string) {
    const token = await this.getAccessToken();
    const headers = {
      Authorization: `Bearer ${token}`,
    };

    const response = await firstValueFrom(
      this.httpService.get<SpotifyAlbum>(
        `https://api.spotify.com/v1/albums/${id}`,
        {
          headers,
        },
      ),
    );

    const data: IAlbum = {
      id_spotify: response.data.id,
      artist: response.data.artists[0].name,
      artists: response.data.artists.map((artist) => artist.name),
      tags: response.data.genres,
      name: response.data.name,
      cover: {
        photo_url:
          response.data.images.find((img) => img.height === 300)?.url || '',

        size: 'medium',
      },
      tracks: response.data.tracks.items.map((track) => ({
        name: track.name,
        duration: track.duration_ms,
        position_original: track.track_number,
        url: track.external_urls.spotify,
        id_spotify: track.id,
        artists: track.artists.map((artist) => artist.name),
      })),
      wiki: {
        published: response.data.release_date,
        summary: `Álbum lançado em ${response.data.release_date} pela gravadora ${response.data.label}.`,
      },
    };

    return data;
  }
}
