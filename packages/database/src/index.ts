import * as relations from './relations'
import * as tables from './schema'

const schema = {
  ...tables,
  ...relations,
}

export {
  and,
  asc,
  count,
  desc,
  eq,
  ilike,
  inArray,
  isNotNull,
  isNull,
  not,
  or,
  sql,
} from 'drizzle-orm'
export { drizzle } from 'drizzle-orm/postgres-js'
export { createPostgresClient } from './client'
export { schema }
export * from './relations'
export * from './schema'
