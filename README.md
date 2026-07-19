# Social Media Scheduler

Social Media Scheduler is a full-stack MERN-style application for planning, generating, and publishing social media content. It includes user authentication, connected social accounts, scheduled post queues, media upload, AI-assisted post generation, and an activity feed.

## Features

- Email/password authentication with JWT sessions
- Dashboard with scheduled, published, and connected-account stats
- Social account connection flow through Zernio
- Post composer with platform selection, media upload, and scheduled publishing
- AI composer using Gemini for copy and optional Leonardo image generation
- Cloudinary-backed media storage
- Background scheduler that publishes due posts every minute
- Activity log for published posts

## Tech Stack

- Frontend: React, TypeScript, Vite, Tailwind CSS
- Backend: Node.js, Express, TypeScript, MongoDB, Mongoose
- Integrations: Zernio, Gemini, Leonardo AI, Cloudinary

## Local Setup

Install dependencies:

```bash
npm run install:all
```

Create environment files from the examples:

```bash
cp client/.env.example client/.env
cp server/.env.example server/.env
```

Run the API:

```bash
npm run dev:server
```

Run the client:

```bash
npm run dev:client
```

The frontend runs on Vite and the API defaults to port `3000`.

## Deployment

Build both apps:

```bash
npm run build
```

Deploy the `client` folder as a static Vite app and set `VITE_API_BASE_URL` to the deployed API URL. Deploy the `server` folder as a Node service with `npm run build` as the build command and `npm start` as the start command.

Required server variables are listed in [server/.env.example](server/.env.example). Required client variables are listed in [client/.env.example](client/.env.example).

## Security Note

Do not commit real `.env` files. If any real keys were previously stored in local files, rotate them before deploying.
