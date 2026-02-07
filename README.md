# Weather App

Full-stack weather application: **Next.js** frontend and **Spring Boot** backend with **PostgreSQL**. The backend fetches data from OpenWeatherMap, stores snapshots in the database, and serves current weather, forecast, and historical data to the frontend.

## Repository layout

| Directory    | Stack                          | Description |
|-------------|----------------------------------|-------------|
| **frontend/** | Next.js 14, TypeScript, Tailwind | Web UI: current weather, forecast, historical charts |
| **backend/**  | Spring Boot 3, Java 17, PostgreSQL | REST API: OpenWeatherMap client, stores snapshots, serves current & historical |

## Prerequisites

- **Node.js** 18+ (for frontend)
- **Docker** (for PostgreSQL), or a local PostgreSQL 14+ instance
- **Java 17+** and **Maven** (or use the included `./mvnw` in `backend/`)

## Quick start

### 1. Start the database

```bash
docker compose up -d postgres
```

(If you use local PostgreSQL instead, create database `weather_db` and user `weather` — see [backend/README.md](backend/README.md).)

### 2. Start the backend

```bash
cd backend
export OPENWEATHER_API_KEY=your_key   # get one at https://openweathermap.org/api
mvn spring-boot:run
```

Backend runs at **http://localhost:8080**.

### 3. Start the frontend

In a new terminal:

```bash
cd frontend
npm install
cp .env.example .env.local   # optional: edit if backend URL is different
npm run dev
```

Frontend runs at **http://localhost:3000**.

## Setup scripts (frontend only)

From the **repo root** you can run:

- **Linux/macOS:** `./setup.sh` — installs frontend dependencies and creates `.env.local` if missing.
- **Windows:** `setup.bat` — same for Windows.

After that, start the backend (step 2 above), then run `npm run dev` from the `frontend/` directory.

## Environment

| Where     | Variable                        | Required | Description |
|-----------|----------------------------------|----------|-------------|
| Backend   | `OPENWEATHER_API_KEY`           | Yes      | OpenWeatherMap API key |
| Backend   | `POSTGRES_HOST`, `POSTGRES_DB`, etc. | No   | Defaults in [backend/application.yml](backend/src/main/resources/application.yml) |
| Frontend  | `NEXT_PUBLIC_WEATHER_API_URL`   | No       | Backend URL (default: `http://localhost:8080`) |

See **backend/.env.example** and **frontend/.env.example** for templates.

## Docs

- [backend/README.md](backend/README.md) — API, configuration, running without Docker
- [frontend/README.md](frontend/README.md) — Frontend scripts and structure

## License

MIT
