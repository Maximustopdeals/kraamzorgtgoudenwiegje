import "server-only";

import { createHash } from "node:crypto";
import { Ratelimit } from "@upstash/ratelimit";
import { redis } from "@/lib/redis";

const contactRateLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, "10 m"),
  analytics: false,
  prefix: "kraamzorg-t-gouden-wiegje:contact",
});

function hashIdentifier(identifier: string): string {
  return createHash("sha256")
    .update(identifier)
    .digest("hex");
}

export async function checkContactRateLimit(ipAddress: string) {
  const identifier = hashIdentifier(ipAddress);

  return contactRateLimiter.limit(identifier);
}
