export interface IAlbumSearchResultsResponse {
  meta: {
    search_term: string
    start_page: number
    items_per_page: number
    start_index: number
  }
  albuns: {
    name: string
    cover: string
    artist: string
    id_spotify: string
    total_tracks?: string
  }[]
}

export interface Artist {
  id: string
  id_spotify: string | null
  name: string
  created_at: string
  updated_at: string
}

export interface Album {
  id: string
  id_spotify: string
  artist_id: string
  cover: string
  tracks_count: number
  created_at: string
  updated_at: string
  name: string
  release_date: string | null
  Artist: Artist
  tags: string[]
}

export interface Track {
  artists: string[]
  id: string
  id_spotify: string
  id_album: string
  name: string
  duration: number
  position_original: number
  created_at: string
  updated_at: string
}

export interface IAlbumInfoResponse {
  album: Album
  tracks: Track[]
}

export interface IAlbumReviewResponse {
  id: string
  review: string | null
  listen_at: string
  created_at: string
  User: {
    name: string
    username: string | null
    image: string | null
  }
  Ratings: {
    rating: number
  }[]
}
