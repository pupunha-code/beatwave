import {
  boolean,
  doublePrecision,
  index,
  integer,
  pgSchema,
  primaryKey,
  smallint,
  text,
  timestamp,
  date,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core'

const beatwave = pgSchema('beatwave')

export const user = beatwave.table('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('emailVerified').notNull(),
  image: text('image'),
  createdAt: timestamp('createdAt', { mode: 'date' }).notNull(),
  updatedAt: timestamp('updatedAt', { mode: 'date' }).notNull(),
  username: text('username').unique(),
  displayUsername: text('displayUsername'),
})

export const session = beatwave.table('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expiresAt', { mode: 'date' }).notNull(),
  token: text('token').notNull().unique(),
  createdAt: timestamp('createdAt', { mode: 'date' }).notNull(),
  updatedAt: timestamp('updatedAt', { mode: 'date' }).notNull(),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
})

export const account = beatwave.table('account', {
  id: text('id').primaryKey(),
  accountId: text('accountId').notNull(),
  providerId: text('providerId').notNull(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  accessToken: text('accessToken'),
  refreshToken: text('refreshToken'),
  idToken: text('idToken'),
  accessTokenExpiresAt: timestamp('accessTokenExpiresAt', { mode: 'date' }),
  refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt', { mode: 'date' }),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('createdAt', { mode: 'date' }).notNull(),
  updatedAt: timestamp('updatedAt', { mode: 'date' }).notNull(),
})

export const verification = beatwave.table('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expiresAt', { mode: 'date' }).notNull(),
  createdAt: timestamp('createdAt', { mode: 'date' }),
  updatedAt: timestamp('updatedAt', { mode: 'date' }),
})

export const artists = beatwave.table('Artists', {
  id: text('id').primaryKey(),
  id_spotify: varchar('id_spotify', { length: 255 }),
  name: varchar('name', { length: 255 }).notNull(),
  created_at: timestamp('created_at', { mode: 'date' }).defaultNow().notNull(),
  updated_at: timestamp('updated_at', { mode: 'date' })
    .notNull()
    .$onUpdate(() => new Date()),
})

export const albuns = beatwave.table('Albuns', {
  id: text('id').primaryKey(),
  id_spotify: varchar('id_spotify', { length: 255 }),
  artist_id: varchar('artist_id', { length: 255 })
    .notNull()
    .references(() => artists.id),
  cover: varchar('cover', { length: 255 }).notNull(),
  tracks_count: integer('tracks_count').notNull(),
  created_at: timestamp('created_at', { mode: 'date' }).defaultNow().notNull(),
  updated_at: timestamp('updated_at', { mode: 'date' })
    .notNull()
    .$onUpdate(() => new Date()),
  name: varchar('name', { length: 255 }).notNull(),
  release_date: varchar('release_date', { length: 255 }),
  artists: text('artists').array().notNull(),
  tags: text('tags').array().notNull(),
})

export const tracks = beatwave.table('Tracks', {
  id: text('id').primaryKey(),
  id_spotify: varchar('id_spotify', { length: 255 }),
  id_album: varchar('id_album', { length: 255 })
    .notNull()
    .references(() => albuns.id),
  name: varchar('name', { length: 255 }).notNull(),
  artists: text('artists').array().notNull(),
  duration: integer('duration').notNull(),
  position_original: integer('position_original').notNull(),
  created_at: timestamp('created_at', { mode: 'date' }).defaultNow().notNull(),
  updated_at: timestamp('updated_at', { mode: 'date' })
    .notNull()
    .$onUpdate(() => new Date()),
})

export const reviews = beatwave.table(
  'logs',
  {
    id: uuid('id').primaryKey(),
    id_album: text('id_album').notNull().references(() => albuns.id),
    id_user: text('id_user').notNull().references(() => user.id),
    review: varchar('review', { length: 500 }),
    rating: doublePrecision('rating'),
    listen_at: date('listened_at', { mode: 'date' }).notNull(),
    created_at: timestamp('created_at', { mode: 'date' }).defaultNow().notNull(),
    updated_at: timestamp('updated_at', { mode: 'date' })
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    index('logs_id_album_created_at_idx').on(table.id_album, table.created_at),
    index('logs_id_user_created_at_idx').on(table.id_user, table.created_at),
  ],
)

export const ratings = beatwave.table(
  'ratings',
  {
    id: uuid('id').primaryKey(),
    id_album: text('id_album').notNull().references(() => albuns.id),
    id_user: text('id_user').notNull().references(() => user.id),
    rating: doublePrecision('rating').notNull(),
    created_at: timestamp('created_at', { mode: 'date' }).defaultNow().notNull(),
    updated_at: timestamp('updated_at', { mode: 'date' })
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    uniqueIndex('ratings_id_user_id_album_key').on(table.id_user, table.id_album),
  ],
)

export const tracksOrder = beatwave.table(
  'tracks_order',
  {
    id: uuid('id').primaryKey(),
    id_album: text('id_album').notNull().references(() => albuns.id),
    id_user: text('id_user').notNull().references(() => user.id),
    track_ids: text('track_ids').array().notNull(),
    created_at: timestamp('created_at', { mode: 'date' }).defaultNow().notNull(),
    updated_at: timestamp('updated_at', { mode: 'date' })
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    uniqueIndex('tracks_order_id_user_id_album_key').on(
      table.id_user,
      table.id_album,
    ),
  ],
)

export const favorites = beatwave.table(
  'favorites',
  {
    id: uuid('id').primaryKey(),
    id_user: text('id_user').notNull().references(() => user.id),
    id_album: text('id_album').notNull().references(() => albuns.id),
    position: smallint('position'),
    created_at: timestamp('created_at', { mode: 'date' }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex('favorites_id_user_id_album_key').on(table.id_user, table.id_album),
    uniqueIndex('favorites_id_user_position_key').on(
      table.id_user,
      table.position,
    ),
  ],
)

export const follows = beatwave.table(
  'follows',
  {
    id_following: text('id_following').notNull().references(() => user.id),
    id_follower: text('id_follower').notNull().references(() => user.id),
    created_at: timestamp('created_at', { mode: 'date' }).defaultNow().notNull(),
  },
  (table) => [primaryKey({ columns: [table.id_following, table.id_follower] })],
)
