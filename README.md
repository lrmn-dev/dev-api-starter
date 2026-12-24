# dev-api-starter

Clean, zero-bloat **Node.js + TypeScript** REST API starter designed for fast backend bootstrapping.

## Features

- Strict TypeScript configuration & clean modular routing
- Zero-dependency in-memory sliding-window rate limiter middleware
- Structured JSON request logger with latency tracking
- Healthcheck endpoint (`/health`) & graceful shutdown handling
- Production multi-stage `Dockerfile`

## Quick Start

```bash
npm install
npm run dev
```

## Structure

```text
src/
├── index.ts              # Server bootstrap & graceful shutdown
├── middleware/
│   ├── logger.ts         # Structured JSON request logging
│   └── rateLimit.ts      # Sliding-window IP rate limiter
└── routes/
    └── health.ts         # Service health & uptime endpoint
```
