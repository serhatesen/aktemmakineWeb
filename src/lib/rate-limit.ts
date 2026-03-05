import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || '',
  token: process.env.UPSTASH_REDIS_REST_TOKEN || '',
});

export const rateLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, '1 m'),
  analytics: true,
});

export async function checkRateLimit(ip: string): Promise<boolean> {
  try {
    const result = await rateLimit.limit(ip);
    return result.success;
  } catch {
    return true; // Allow if rate limiting fails
  }
}
