# Ecom1 Setup Guide

## Requirements
- Node.js 20+
- Docker (recommended)

## Environment
- Copy `apps/api/.env.example` to `apps/api/.env` and update values.

## Run with Docker Compose (dev)
```bash
docker compose up
```

## Run locally (manual)
```bash
npm install
npm run dev
```

## Database
```bash
npm run db:migrate
npm run db:seed
```

## Admin Credentials (seed)
- Email: `admin@ecom.local`
- Password: `Admin123!`

## API Docs
- Swagger UI: `http://localhost:4000/docs`
