
import express from 'express';
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// ======================================================
// 1. Environment Configuration
// ======================================================

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ENV_PATH = path.resolve(__dirname, '.env');

// Load the latest local .env credentials.
// In production, preserve hosting environment variables.
const envResult = dotenv.config({
  path: ENV_PATH,
  override: process.env.NODE_ENV !== 'production',
  quiet: true
});

if (envResult.error) {
  console.warn('[ENV] Local .env file not loaded.');
} else {
  console.log('[ENV] Configuration loaded successfully.');
}

const PORT = Number(process.env.PORT) || 3000;

const IS_PRODUCTION =
  process.env.NODE_ENV === 'production';

const { createApiApp, GITHUB_USERNAME, SMTP_CONFIGURED, verifyEmailConfiguration } = await import('./backend/app.ts');

async function startServer(): Promise<void> {
  const app = createApiApp();

  // ====================================================
  // 14. Vite and Production Frontend
  // ====================================================

  if (!IS_PRODUCTION) {

    const {
      createServer: createViteServer
    } = await import('vite');

    const vite = await createViteServer({

      server: {
        middlewareMode: true
      },

      appType: 'spa'
    });

    app.use(vite.middlewares);

    console.log(
      '[Vite] Development middleware enabled.'
    );

  } else {

    const distDir = path.resolve(
      __dirname,
      'dist'
    );

    // Serve the compiled frontend.
    app.use(express.static(distDir));

    // SPA fallback compatible with Express 4 and 5.
    app.get(/.*/, (_req, res) => {

      res.sendFile(
        path.join(distDir, 'index.html')
      );
    });

    console.log(
      '[Server] Production mode enabled.'
    );
  }

  // ====================================================
  // 16. Start HTTP Server
  // ====================================================

  const server = app.listen(
    PORT,
    '0.0.0.0',
    () => {

      console.log('');
      console.log('==========================================');
      console.log('      Portfolio Server Started');
      console.log('==========================================');

      console.log(
        `Environment : ${
          IS_PRODUCTION
            ? 'Production'
            : 'Development'
        }`
      );

      console.log(
        `Local URL   : http://localhost:${PORT}`
      );

      console.log(
        `GitHub User : ${GITHUB_USERNAME}`
      );

      console.log(
        `SMTP Config : ${
          SMTP_CONFIGURED
            ? 'Configured'
            : 'Missing or invalid'
        }`
      );

      console.log('==========================================');
      console.log('');

      // Verify SMTP credentials asynchronously.
      void verifyEmailConfiguration();
    }
  );

  server.on('error', (error) => {

    console.error(
      '[Server] HTTP server error:',
      error.message
    );

    process.exit(1);
  });
}

// ======================================================
// 17. Application Entry Point
// ======================================================

startServer().catch((error: unknown) => {

  console.error(
    '[Server] Failed to start:',

    error instanceof Error
      ? error.message
      : 'Unknown error'
  );

  process.exit(1);
});
