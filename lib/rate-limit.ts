import "server-only";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { headers } from "next/headers";

const redis = Redis.fromEnv();

// Separate counters for local dev and the deployed site.
const prefix = `portfolio:${process.env.NODE_ENV}`;

const limiters = {
  login: new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, "15 m"),
    prefix: `${prefix}:login`,
    timeout: 2000,
  }),
  contact: new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(3, "10 m"),
    prefix: `${prefix}:contact`,
    timeout: 2000,
  }),
};

export type RateLimitName = keyof typeof limiters;

async function getClientIp() {
  const requestHeaders = await headers();
  return (
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  );
}

export async function isRateLimited(name: RateLimitName): Promise<boolean> {
  try {
    const ip = await getClientIp();
    const { success } = await limiters[name].limit(ip);
    return !success;
  } catch (error) {
    console.error(`isRateLimited(${name}): check failed`, error);
    return false;
  }
}
