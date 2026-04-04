import type { IUserSummary } from './user'
import type { IAlbumSearchResultsResponse } from './album'

export interface ISearchResponse {
  users: IUserSummary[]
  albums: IAlbumSearchResultsResponse['albuns']
}
