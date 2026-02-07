#!/bin/bash
# Weather App – Frontend setup (run from repo root)
# Backend: see backend/README.md

set -e

echo "🌤️  Weather App – Frontend setup"
echo "================================="
echo ""

if [ ! -d "frontend" ]; then
    echo "❌ frontend/ not found. Run this script from the weather-app repo root."
    exit 1
fi

if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Install from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js $(node --version) | npm $(npm --version)"
echo ""

echo "📦 Installing dependencies in frontend/..."
(cd frontend && npm install)

if [ ! -f "frontend/.env.local" ]; then
    echo ""
    echo "📝 Creating frontend/.env.local from .env.example..."
    cp frontend/.env.example frontend/.env.local
    echo "   Edit frontend/.env.local if your backend is not at http://localhost:8080"
fi

echo ""
echo "✅ Frontend setup done."
echo ""
echo "Next steps:"
echo "  1. Start PostgreSQL:  docker compose up -d postgres"
echo "  2. Start backend:    cd backend && export OPENWEATHER_API_KEY=your_key && mvn spring-boot:run"
echo "  3. Start frontend:  cd frontend && npm run dev"
echo ""
