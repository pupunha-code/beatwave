import { relations } from 'drizzle-orm'
import {
  account,
  albuns,
  artists,
  favorites,
  follows,
  ratings,
  reviews,
  session,
  tracks,
  tracksOrder,
  user,
  verification,
} from './schema'

export const userRelations = relations(user, ({ many }) => ({
  sessions: many(session),
  accounts: many(account),
  reviews: many(reviews),
  ratings: many(ratings),
  tracksOrders: many(tracksOrder),
  favorites: many(favorites),
  following: many(follows, { relationName: 'follower' }),
  followers: many(follows, { relationName: 'following' }),
}))

export const sessionRelations = relations(session, ({ one }) => ({
  user: one(user, { fields: [session.userId], references: [user.id] }),
}))

export const accountRelations = relations(account, ({ one }) => ({
  user: one(user, { fields: [account.userId], references: [user.id] }),
}))

export const verificationRelations = relations(verification, () => ({}))

export const albunsRelations = relations(albuns, ({ many, one }) => ({
  Artist: one(artists, { fields: [albuns.artist_id], references: [artists.id] }),
  Tracks: many(tracks),
  Reviews: many(reviews),
  Ratings: many(ratings),
  TracksOrder: many(tracksOrder),
  Favorites: many(favorites),
}))

export const artistsRelations = relations(artists, ({ many }) => ({
  Albuns: many(albuns),
}))

export const tracksRelations = relations(tracks, ({ one }) => ({
  Albuns: one(albuns, { fields: [tracks.id_album], references: [albuns.id] }),
}))

export const reviewsRelations = relations(reviews, ({ one }) => ({
  Album: one(albuns, { fields: [reviews.id_album], references: [albuns.id] }),
  User: one(user, { fields: [reviews.id_user], references: [user.id] }),
}))

export const ratingsRelations = relations(ratings, ({ one }) => ({
  Album: one(albuns, { fields: [ratings.id_album], references: [albuns.id] }),
  User: one(user, { fields: [ratings.id_user], references: [user.id] }),
}))

export const tracksOrderRelations = relations(tracksOrder, ({ one }) => ({
  Albuns: one(albuns, { fields: [tracksOrder.id_album], references: [albuns.id] }),
  User: one(user, { fields: [tracksOrder.id_user], references: [user.id] }),
}))

export const favoritesRelations = relations(favorites, ({ one }) => ({
  Album: one(albuns, { fields: [favorites.id_album], references: [albuns.id] }),
  User: one(user, { fields: [favorites.id_user], references: [user.id] }),
}))

export const followsRelations = relations(follows, ({ one }) => ({
  following: one(user, {
    fields: [follows.id_following],
    references: [user.id],
    relationName: 'following',
  }),
  follower: one(user, {
    fields: [follows.id_follower],
    references: [user.id],
    relationName: 'follower',
  }),
}))
