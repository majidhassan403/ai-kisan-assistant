# AI Kisan Assistant - ML Service

AI-powered plant disease detection using a pretrained MobileNetV2 model.

## Features

- Plant image upload
- Disease classification
- Top 3 predictions
- Confidence scores
- FastAPI REST API

## Model

neghani/plantvillage-mobilenetv2

## API Endpoint

POST /api/disease/predict

## Run Locally

pip install -r requirements.txt

uvicorn main:app --host 0.0.0.0 --port 8000

## API Documentation

http://localhost:8000/docs