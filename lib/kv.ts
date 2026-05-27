import { Redis } from "@upstash/redis"

export const redis = new Redis({
  url: process.env.KV_REST_API_URL!,
  token: process.env.KV_REST_API_TOKEN!,
})

// Helper to safely parse JSON from Redis
export async function kvGetJSON<T>(key: string): Promise<T | null> {
  const value = await redis.get<string>(key)
  if (!value) return null
  try {
    if (typeof value === "string") {
      return JSON.parse(value) as T
    }
    // If the client returns parsed JSON already
    return value as unknown as T
  } catch {
    return null
  }
}

export async function kvSetJSON<T>(key: string, value: T, ttlSeconds?: number) {
  const stringValue = JSON.stringify(value)
  if (ttlSeconds) {
    await redis.set(key, stringValue, { ex: ttlSeconds })
  } else {
    await redis.set(key, stringValue)
  }
}
