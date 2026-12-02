# Kollipara Pavan Kumar | Portfolio

Personal portfolio focused on software engineering and applied machine learning. It brings together selected projects, IEEE ICAAIC 2025 research on adaptive learning, and engineering credentials.

[GitHub](https://github.com/Kpavan2023) · [LinkedIn](https://www.linkedin.com/in/pavan-kumar-kollipara-443947268/)

## Selected work

- **Intrusion Detection System** — Real-time network threat detection with explainable alerts.
- **Smart Library Manager** — A Java desktop application for catalog and circulation management backed by MySQL.
- **SmartQGen** — Automated assessment generation using fine-tuned language models, FastAPI, and React.
- **Conversational Meeting Booking Assistant** — A LangGraph assistant that schedules meetings through Google Calendar.

## Run locally

Requires Node.js 22.18 or newer and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If you set a different `PORT`, use the URL printed by the server.

### Enable the contact form

Copy `.env.example` to `.env` and set `EMAIL_USER` to your Gmail address and `EMAIL_PASS` to a Google App Password for the same account. Restart the server after editing `.env`. Messages are sent to `EMAIL_USER`, with the visitor’s address set as the reply address. Keep `.env` private.

## Tech stack

| Area | Technologies | Role |
| --- | --- | --- |
| Frontend | React, TypeScript, Tailwind CSS | Build and style the portfolio interface |
| Build tooling | Vite | Run the frontend in development and build production assets |
| Backend | Node.js, Express | Handle contact form submissions and serve GitHub statistics |
| Email delivery | Nodemailer, Gmail SMTP | Deliver contact form messages to the portfolio inbox |

Portfolio content is maintained in [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Checks and build

```bash
npm run lint
npm run build
```

The build outputs the frontend to `dist/`. To serve the built site with its APIs, set `NODE_ENV=production` and run `npm start`.
