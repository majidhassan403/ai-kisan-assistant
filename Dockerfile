FROM python:3.11-slim

RUN apt-get update && apt-get install -y --no-install-recommends \
    nodejs npm curl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Install CPU-only PyTorch
RUN pip install --no-cache-dir \
    torch==2.14.1 \
    --index-url https://download.pytorch.org/whl/cpu

# Install Python dependencies
COPY ml-service/requirements.txt ./ml-service/requirements.txt
RUN pip install --no-cache-dir -r ml-service/requirements.txt

# Install Node dependencies
COPY backend/package.json backend/package-lock.json ./backend/
WORKDIR /app/backend
RUN npm ci --omit=dev

# Copy application files
WORKDIR /app
COPY backend/ ./backend/
COPY ml-service/app/ ./ml-service/app/
COPY ml-service/models/ ./ml-service/models/
COPY start.sh ./start.sh

RUN chmod +x ./start.sh

ENV PORT=5000
ENV ML_SERVICE_URL=http://127.0.0.1:8000
ENV PYTHONPATH=/app/ml-service

EXPOSE 5000

CMD ["./start.sh"]
