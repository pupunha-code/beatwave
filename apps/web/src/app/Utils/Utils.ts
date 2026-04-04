  export function handleCalculateDuration(duration_ms: number, format_clean: boolean = true): string {
    if (!duration_ms) return '0:00'

    const MS_PER_SECOND = 1000
    const SECONDS_PER_MINUTE = 60
    const MINUTES_PER_HOUR = 60

    const totalSeconds = Math.floor(duration_ms / MS_PER_SECOND)
    const hours = Math.floor(totalSeconds / (SECONDS_PER_MINUTE * MINUTES_PER_HOUR))
    const minutes = Math.floor((totalSeconds % (SECONDS_PER_MINUTE * MINUTES_PER_HOUR)) / SECONDS_PER_MINUTE)
    const seconds = totalSeconds % SECONDS_PER_MINUTE

    if (format_clean) {
      if (hours > 0) {
        return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
      }
      return `${minutes}:${seconds.toString().padStart(2, '0')}`
    }

    const parts = []
    if (hours > 0) parts.push(`${hours}h`)
    if (minutes > 0 || hours > 0) parts.push(`${minutes.toString().padStart(2, '0')}min`)
    parts.push(`${seconds.toString().padStart(2, '0')}s`)

    return parts.join(' ')
  }
