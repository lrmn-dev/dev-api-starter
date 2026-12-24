import express from "express";
import { requestLogger } from "./middleware/logger.js";
import { createRateLimiter } from "./middleware/rateLimit.js";

const app = express();
const PORT = Number(process.env.PORT ?? 3000);

app.use(express.json({ limit: "1mb" }));
app.use(requestLogger);
app.use(createRateLimiter(120, 60_000));

app.get("/health", (_req, res) => {
  res.json({ status: "ok", uptimeSec: Math.round(process.uptime()) });
});

const server = app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
  });
}
