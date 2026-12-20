#!/bin/sh

set -e

echo "Starting AI Kisan ML Service..."

cd /app/ml-service
uvicorn app.main:app --host 127.0.0.1 --port 8000 &
ML_PID=$!

cleanup() {
    echo "Stopping AI Kisan services..."
    kill "$ML_PID" "$BACKEND_PID" 2>/dev/null || true
}

trap cleanup INT TERM EXIT

echo "Waiting for AI model to load..."

ATTEMPTS=0

until curl -fsS http://127.0.0.1:8000/ >/dev/null; do
    if ! kill -0 "$ML_PID" 2>/dev/null; then
        echo "ERROR: ML service stopped unexpectedly."
        exit 1
    fi

    ATTEMPTS=$((ATTEMPTS + 1))

    if [ "$ATTEMPTS" -ge 90 ]; then
        echo "ERROR: ML service startup timed out."
        exit 1
    fi

    sleep 2
done

echo "AI model is ready!"

echo "Starting AI Kisan Backend..."

cd /app/backend
npm start &
BACKEND_PID=$!

wait "$BACKEND_PID"
