import postgres from 'postgres'

function getDatabaseUrl() {
  const runtime = globalThis as {
    process?: {
      env?: Record<string, string | undefined>
    }
  }

  return runtime.process?.env?.DATABASE_URL ?? ''
}

function extractSchema(connectionString: string) {
  const match = connectionString.match(/[?&]schema=([^&]+)/)
  return match ? decodeURIComponent(match[1]) : null
}

function removeSchemaParam(connectionString: string) {
  const sanitized = connectionString
    .replace(/([?&])schema=[^&]*&?/g, '$1')
    .replace(/[?&]$/, '')
    .replace('?&', '?')

  return sanitized
}

export function createPostgresClient(connectionString = getDatabaseUrl()) {
  const schema = extractSchema(connectionString)
  const sanitizedConnectionString = removeSchemaParam(connectionString)

  return postgres(sanitizedConnectionString, {
    prepare: false,
    ...(schema
      ? {
          connection: {
            search_path: schema,
          },
        }
      : {}),
  })
}
