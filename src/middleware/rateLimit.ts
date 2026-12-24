import type { Request, Response, NextFunction } from "express";

export function createRateLimiter(maxRequests = 100, windowMs = 60_000) {
  const store = new Map<string, number[]>();

  return (req: Request, res: Response, next: NextFunction): void => {
    const key = req.ip || "unknown";
    const now = Date.now();
    const hits = (store.get(key) ?? []).filter((ts) => ts > now - windowMs);

    if (hits.length >= maxRequests) {
      res.status(429).json({ error: "Too many requests", retryAfterMs: windowMs });
      return;
    }

    hits.push(now);
    store.set(key, hits);
    res.setHeader("X-RateLimit-Remaining", String(maxRequests - hits.length));
    next();
  };
}
