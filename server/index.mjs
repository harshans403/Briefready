import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { AnalyzeInputSchema, BriefInputSchema } from './schema.mjs';
import {
  BriefReadyAIError,
  analyzeClientRequest,
  generateProjectBrief,
  getGeminiModelName,
  isGeminiConfigured,
} from './gemini.mjs';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '..', 'dist');

const app = express();
const PORT = Number(process.env.PORT) || 3001;

// Basic security headers without external dependency overhead
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(
  cors({
    origin: process.env.ALLOWED_ORIGIN ? process.env.ALLOWED_ORIGIN.split(',') : true,
    methods: ['GET', 'POST', 'OPTIONS'],
  })
);

app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    aiConfigured: isGeminiConfigured(),
    model: getGeminiModelName(),
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/analyze', async (req, res, next) => {
  try {
    const parsed = AnalyzeInputSchema.safeParse(req.body);
    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || 'Invalid project request input.';
      return res.status(400).json({
        error: {
          code: 'INVALID_INPUT',
          message: firstError,
        },
      });
    }

    const result = await analyzeClientRequest(parsed.data.requestText);
    return res.json(result);
  } catch (err) {
    next(err);
  }
});

app.post('/api/brief', async (req, res, next) => {
  try {
    const parsed = BriefInputSchema.safeParse(req.body);
    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || 'Invalid analysis payload for brief generation.';
      return res.status(400).json({
        error: {
          code: 'INVALID_INPUT',
          message: firstError,
        },
      });
    }

    const result = await generateProjectBrief(parsed.data.originalRequest, parsed.data.analysis);
    return res.json(result);
  } catch (err) {
    next(err);
  }
});

// Unknown API routes return structured JSON 404
app.use('/api', (_req, res) => {
  res.status(404).json({
    error: {
      code: 'NOT_FOUND',
      message: 'API endpoint not found.',
    },
  });
});

// Serve production frontend build when present
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api')) {
      return res.sendFile(path.join(distDir, 'index.html'));
    }
    next();
  });
}

// Centralized error handler — never leak stack traces or secrets
app.use((err, _req, res, _next) => {
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: {
        code: 'INVALID_INPUT',
        message: 'Malformed JSON request body.',
      },
    });
  }

  if (err?.type === 'entity.too.large') {
    return res.status(413).json({
      error: {
        code: 'INVALID_INPUT',
        message: 'Request payload is too large.',
      },
    });
  }

  if (err instanceof BriefReadyAIError) {
    return res.status(err.status).json({
      error: {
        code: err.code,
        message: err.message,
      },
    });
  }

  console.error('[BriefReady API Error]', err?.message || err);
  return res.status(500).json({
    error: {
      code: 'SERVER_ERROR',
      message: 'An unexpected server error occurred. Please try again.',
    },
  });
});

app.listen(PORT, () => {
  const status = isGeminiConfigured()
    ? `Gemini configured (model: ${getGeminiModelName()})`
    : 'Gemini API key NOT configured — set GEMINI_API_KEY in .env for real AI analysis';
  console.log(`BriefReady API server running on http://localhost:${PORT} — ${status}`);
});
