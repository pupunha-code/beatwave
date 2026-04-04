import 'dotenv/config'
import { defineConfig } from 'drizzle-kit'

function extractSchema(connectionString: string) {
  const match = connectionString.match(/[?&]schema=([^&]+)/)
  return match ? decodeURIComponent(match[1]) : 'public'
}

const databaseUrl = process.env.DATABASE_URL ?? ''
const schema = extractSchema(databaseUrl)

export default defineConfig({
  schema: './src/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: databaseUrl,
  },
  schemaFilter: [schema],
})
