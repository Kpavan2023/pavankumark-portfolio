
import express from 'express';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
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

const GITHUB_USERNAME = 'Kpavan2023';

const GITHUB_CACHE_TTL_MS = 5 * 60 * 1000;

// ======================================================
// 2. Utility Functions
// ======================================================

function cleanEnvValue(raw: string | undefined): string {
  if (!raw) return '';

  return raw
    .trim()
    .replace(/^(['"])(.*)\1$/, '$2')
    .trim();
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function isValidEmail(email: string): boolean {
  if (email.length < 5 || email.length > 200) {
    return false;
  }

  return /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(
    email
  );
}

// ======================================================
// 3. Gmail SMTP Configuration
// ======================================================

// Read credentials exclusively from environment variables.
const EMAIL_USER = cleanEnvValue(
  process.env.EMAIL_USER
);

// Google displays App Passwords in groups of four.
// Remove all formatting spaces automatically.
const EMAIL_PASS = cleanEnvValue(
  process.env.EMAIL_PASS
).replace(/\s+/g, '');

const SMTP_CONFIGURED =
  isValidEmail(EMAIL_USER) &&
  EMAIL_PASS.length === 16;

// Create one reusable SMTP transporter.
const transporter = SMTP_CONFIGURED
  ? nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,

      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS
      },

      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 30000,

      // Do not enable raw SMTP debugging in production.
      logger: false,
      debug: false
    })
  : null;

// ======================================================
// 4. SMTP Error Logging
// ======================================================

interface SmtpError {
  message?: string;
  code?: string;
  responseCode?: number;
  response?: string;
  command?: string;
}

function redactSecret(
  value: string | undefined
): string | undefined {
  if (!value || !EMAIL_PASS) {
    return value;
  }

  return value
    .split(EMAIL_PASS)
    .join('[REDACTED]');
}

function logSmtpError(
  label: string,
  error: unknown
): void {

  const smtpError = error as SmtpError | null;

  console.error(`[SMTP] ${label}:`, {
    message: redactSecret(smtpError?.message),
    code: smtpError?.code ?? 'UNKNOWN',
    responseCode: smtpError?.responseCode,
    response: redactSecret(smtpError?.response),
    command: smtpError?.command
  });

  if (
    smtpError?.code === 'EAUTH' ||
    smtpError?.responseCode === 535
  ) {
    console.error(
      '[SMTP] Gmail rejected authentication.'
    );

    console.error(
      '[SMTP] Verify that EMAIL_USER and EMAIL_PASS belong to the same Google account.'
    );

    console.error(
      '[SMTP] Use a valid Google App Password, not your normal Gmail password.'
    );
  }
}

// ======================================================
// 5. Verify SMTP Configuration
// ======================================================

async function verifyEmailConfiguration(): Promise<void> {

  console.log('[SMTP] Configuration:', {
    emailConfigured: Boolean(EMAIL_USER),
    emailValid: isValidEmail(EMAIL_USER),
    passwordConfigured: Boolean(EMAIL_PASS),
    passwordLength: EMAIL_PASS.length,
    expectedPasswordLength: 16
  });

  if (!transporter) {
    console.warn(
      '[SMTP] Email configuration is invalid.'
    );

    console.warn(
      '[SMTP] Check EMAIL_USER and EMAIL_PASS in your .env file.'
    );

    return;
  }

  try {
    console.log(
      '[SMTP] Verifying Gmail authentication...'
    );

    // Verify connection and credentials without sending mail.
    await transporter.verify();

    console.log(
      '[SMTP] Gmail SMTP connection verified successfully.'
    );

    console.log(
      '[SMTP] Contact form is ready to send messages.'
    );

  } catch (error) {
    logSmtpError(
      'Connection verification failed',
      error
    );
  }
}

// ======================================================
// 6. GitHub Interfaces
// ======================================================

interface GitHubRepoSummary {
  name: string;
  stars: number;
  forks: number;
  language: string | null;
  updatedAt: string;
  description: string | null;
}

interface GitHubCachePayload {
  fetchedAt: number;

  profile: {
    publicRepos: number;
    followers: number;
    htmlUrl: string;
  };

  repos: Record<string, GitHubRepoSummary>;
}

interface GitHubUserResponse {
  public_repos?: number;
  followers?: number;
  html_url?: string;
}

interface GitHubRepoResponse {
  name: string;
  stargazers_count?: number;
  forks_count?: number;
  language?: string | null;
  updated_at?: string;
  description?: string | null;
}

// ======================================================
// 7. GitHub Cache
// ======================================================

let githubCache: GitHubCachePayload | null = null;

let githubRequest:
  Promise<GitHubCachePayload | null> | null = null;

// ======================================================
// 8. Fetch GitHub Statistics
// ======================================================

async function fetchGitHubSummary():
  Promise<GitHubCachePayload | null> {

  const now = Date.now();

  // Return cached statistics for five minutes.
  if (
    githubCache &&
    now - githubCache.fetchedAt < GITHUB_CACHE_TTL_MS
  ) {
    return githubCache;
  }

  // Prevent duplicate concurrent GitHub API requests.
  if (githubRequest) {
    return githubRequest;
  }

  githubRequest = (async () => {
    try {
      const headers: Record<string, string> = {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'kpavan-portfolio-server'
      };

      const [userRes, reposRes] = await Promise.all([
        fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}`,
          {
            headers,
            signal: AbortSignal.timeout(10000)
          }
        ),

        fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
          {
            headers,
            signal: AbortSignal.timeout(10000)
          }
        )
      ]);

      if (!userRes.ok || !reposRes.ok) {
        console.warn('[GitHub] API request failed:', {
          profileStatus: userRes.status,
          reposStatus: reposRes.status
        });

        return githubCache;
      }

      const userData =
        (await userRes.json()) as GitHubUserResponse;

      const reposList =
        (await reposRes.json()) as GitHubRepoResponse[];

      const reposMap: Record<
        string,
        GitHubRepoSummary
      > = Object.create(null);

      for (const repo of reposList) {
        reposMap[repo.name] = {
          name: repo.name,
          stars: repo.stargazers_count ?? 0,
          forks: repo.forks_count ?? 0,
          language: repo.language ?? null,
          updatedAt: repo.updated_at ?? '',
          description: repo.description ?? null
        };
      }

      githubCache = {
        fetchedAt: Date.now(),

        profile: {
          publicRepos: userData.public_repos ?? 8,
          followers: userData.followers ?? 0,

          htmlUrl:
            userData.html_url ??
            `https://github.com/${GITHUB_USERNAME}`
        },

        repos: reposMap
      };

      console.log(
        '[GitHub] Statistics refreshed successfully.'
      );

      return githubCache;

    } catch {
      console.warn(
        '[GitHub] Unable to fetch live statistics. Using cached data.'
      );

      return githubCache;
    }
  })();

  try {
    return await githubRequest;

  } finally {
    githubRequest = null;
  }
}

// ======================================================
// 9. Initialize Express Server
// ======================================================

async function startServer(): Promise<void> {

  const app = express();

  app.disable('x-powered-by');

  // Limit incoming JSON request size.
  app.use(express.json({
    limit: '16kb'
  }));

  // ====================================================
  // 10. Health Check API
  // ====================================================

  app.get('/api/health', (_req, res) => {
    res.status(200).json({
      ok: true
    });
  });

  // ====================================================
  // 11. GitHub Statistics API
  // ====================================================

  app.get('/api/github', async (_req, res) => {

    const data = await fetchGitHubSummary();

    if (!data) {
      res.status(200).json({
        available: false,

        profile: {
          publicRepos: 8,
          followers: null,

          htmlUrl:
            `https://github.com/${GITHUB_USERNAME}`
        },

        repos: {}
      });

      return;
    }

    res.status(200).json({
      available: true,
      profile: data.profile,
      repos: data.repos
    });
  });

  // ====================================================
  // 12. Contact Form API
  // ====================================================

  app.post('/api/contact', async (req, res) => {

    // Extract request body safely.
    const body =
      req.body &&
      typeof req.body === 'object'
        ? req.body
        : {};

    const rawName =
      typeof body.name === 'string'
        ? body.name
        : '';

    const rawEmail =
      typeof body.email === 'string'
        ? body.email
        : '';

    const rawMessage =
      typeof body.message === 'string'
        ? body.message
        : '';

    // Sanitize user-provided values.
    const name = sanitizeHeaderValue(rawName)
      .slice(0, 100);

    const email = rawEmail.trim();

    const message = rawMessage
      .trim()
      .slice(0, 3000);

    // Validate incoming contact information.
    if (!name || !isValidEmail(email) || !message) {

      res.status(400).json({
        status: 'error',

        error:
          'Please enter your name, a valid email address, and a message.'
      });

      return;
    }

    // Reject requests if SMTP credentials are missing.
    if (!transporter) {

      console.error(
        '[SMTP] Contact request rejected: invalid email configuration.'
      );

      res.status(503).json({
        status: 'error',

        error:
          'The contact service is temporarily unavailable. Please contact me directly via email.'
      });

      return;
    }

    try {
      console.log(
        '[SMTP] Processing portfolio contact request...'
      );

      const info = await transporter.sendMail({

        // Authenticated Gmail account.
        from: {
          name: 'Portfolio Contact',
          address: EMAIL_USER
        },

        // Messages are delivered to your own Gmail.
        to: EMAIL_USER,

        // Clicking Reply will reply to the visitor.
        replyTo: {
          name,
          address: email
        },

        subject: `Portfolio inquiry from ${name}`,

        text: [
          'NEW PORTFOLIO INQUIRY',
          '========================================',
          '',
          `Name: ${name}`,
          `Email: ${email}`,
          '',
          'Message:',
          message,
          '',
          '========================================',
          'Sent from your personal portfolio website.'
        ].join('\n'),

        disableFileAccess: true,
        disableUrlAccess: true
      });

      // Ensure Gmail accepted the recipient.
      if (!info.accepted?.length) {
        throw new Error(
          'SMTP server did not accept the recipient.'
        );
      }

      console.log('[SMTP] Email accepted successfully:', {
        messageId: info.messageId,
        response: info.response
      });

      res.status(200).json({
        status: 'sent',

        message:
          'Message sent successfully. Thank you for reaching out!'
      });

    } catch (error) {

      // Detailed error available only in backend logs.
      logSmtpError(
        'Email delivery failed',
        error
      );

      // Keep internal SMTP information hidden from visitors.
      res.status(503).json({
        status: 'error',

        error:
          'Unable to send your message right now. Please try again or contact me directly via email.'
      });
    }
  });

  // ====================================================
  // 13. Unknown API Routes
  // ====================================================

  app.use('/api', (_req, res) => {

    res.status(404).json({
      status: 'error',

      error: 'API endpoint not found.'
    });
  });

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
  // 15. Global Error Handler
  // ====================================================

  const errorHandler: express.ErrorRequestHandler = (
    error,
    _req,
    res,
    next
  ) => {

    if (res.headersSent) {
      next(error);
      return;
    }

    const requestError = error as {
      type?: string;
    };

    if (requestError.type === 'entity.too.large') {
      res.status(413).json({
        status: 'error',
        error: 'Request size exceeds the allowed limit.'
      });
      return;
    }

    if (requestError.type === 'entity.parse.failed') {
      res.status(400).json({
        status: 'error',
        error: 'Invalid JSON request.'
      });
      return;
    }

    console.error('[Server] Unexpected request error.');

    res.status(500).json({
      status: 'error',
      error: 'An unexpected server error occurred.'
    });
  };

  app.use(errorHandler);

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
