export interface IUserResponse {
  id: string
  name: string
  email: string
  image: string | null
  username: string | null
}

export interface IUserSummary {
  id: string
  name: string
  image: string | null
  username: string | null
}

export interface IUserProfileResponse {
  id: string
  name: string
  image: string | null
  username: string | null
  displayUsername?: string | null
  email?: string
  followersCount: number
  followingCount: number
  isFollowing: boolean
  isOwnProfile: boolean
  followers: IUserSummary[]
  following: IUserSummary[]
}
