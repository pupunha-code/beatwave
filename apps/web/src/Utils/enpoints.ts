const endpointsSpotify = {
   auth: '/auth/spotify/login'
}

const ENDPOINTS_API = {
  me: '/auth/me',
  Login: '/auth/login',
  refresh : '/auth/refresh'
}


const ENDPOINTS_ALBUM = {
  searchAlbum: '/albuns/search',
  getInfoAlbum: '/albuns/info',
  reviewsCreate: '/reviews',
  reviewsList: '/reviews',
  rating: '/rating'
}

const ENDPOINTS_TRACKS = {
  updateOrder : '/tracks/reorder',
  getOrder : '/tracks/order'
}

const ENDPOINTS_PROFILE = {
  avatar: '/avatars',
  me: '/users/me',
  usernameAvailable: '/users/username-available',
  profile: '/users/profile',
  search: '/users/search'
}

const ENDPOINTS_SEARCH = {
  search: '/search'
}


export {
  endpointsSpotify,
  ENDPOINTS_API,
  ENDPOINTS_ALBUM,
  ENDPOINTS_TRACKS,
  ENDPOINTS_PROFILE,
  ENDPOINTS_SEARCH
}
