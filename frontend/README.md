# Weather App – Frontend

Next.js 14 (App Router), TypeScript, Tailwind CSS. Uses the weather backend API for current, forecast, and historical data.

## Prerequisites

- Node.js 18+
- Backend running at `http://localhost:8080` (or set `NEXT_PUBLIC_WEATHER_API_URL`)

## Setup

```bash
npm install
cp .env.example .env.local   # optional: change API URL
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` – development server
- `npm run build` – production build
- `npm run start` – run production build
- `npm run lint` – ESLint

## Structure

```
frontend/
├── src/
│   ├── app/           # App Router (layout, page, globals.css)
│   ├── components/    # CurrentWeather, HistoricalData
│   ├── api/           # weatherService (calls backend)
│   ├── types/         # weather types
│   └── utils/
├── public/
└── ...
```

## Environment

- `NEXT_PUBLIC_WEATHER_API_URL` – backend base URL (default: `http://localhost:8080`)
