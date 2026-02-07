# Weather Backend (Spring Boot + PostgreSQL)

REST API that fetches weather from OpenWeatherMap, stores snapshots in PostgreSQL, and serves current and historical data to the Next.js frontend.

## Requirements

- Java 17+
- Maven 3.6+
- PostgreSQL 14+ (or run via Docker below)

## Quick start

### 1. Start PostgreSQL

```bash
# From repo root
docker compose up -d postgres
```

Or install PostgreSQL locally and create a database:

```sql
CREATE DATABASE weather_db;
CREATE USER weather WITH PASSWORD 'weather';
GRANT ALL PRIVILEGES ON DATABASE weather_db TO weather;
```

### 2. Configure environment

Create `backend/.env` or export:

- `OPENWEATHER_API_KEY` – Get a free key at [OpenWeatherMap](https://openweathermap.org/api)
- Optional: `POSTGRES_HOST`, `POSTGRES_PORT`, `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD` (defaults in `application.yml`)

### 3. Run the backend

```bash
cd backend
mvn spring-boot:run
```

With env var:

```bash
export OPENWEATHER_API_KEY=your_key
mvn spring-boot:run
```

API runs at **http://localhost:8080**.

### 4. Frontend

Set in the Next.js app (e.g. `.env.local`):

```
NEXT_PUBLIC_WEATHER_API_URL=http://localhost:8080
```

Then run the Next.js app; it will use the backend for current, forecast, and historical weather.

## API

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/weather/current?city=London` | Current weather (from DB or fetch and store) |
| GET | `/api/weather/forecast?city=London` | Forecast (proxied from OpenWeather) |
| GET | `/api/weather/historical?location=London&days=30` | Historical data from DB (aggregated by day) |
| POST | `/api/weather/refresh?city=London` | Fetch current weather and save to DB |

## Data flow

- **Current**: On request, returns latest snapshot from DB for the city; if none, fetches from OpenWeather, saves, and returns.
- **Historical**: Built from stored snapshots. A scheduled job runs every hour (configurable) and fetches current weather for configured cities and saves to DB. Historical endpoint aggregates by day (avg temp/humidity/wind, sum precipitation).
- **Forecast**: Proxied from OpenWeather (not stored).

## Configuration (`application.yml`)

- `weather.cities` – Comma-separated city names to fetch on the schedule.
- `weather.snapshot-interval-cron` – Cron for the hourly job (default: every hour).
- `cors.allowed-origins` – Allowed frontend origin (default: `http://localhost:3000`).
