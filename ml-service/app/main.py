
from fastapi import FastAPI
from app.routes.disease import router as disease_router

app = FastAPI(
    title="AI Kisan Assistant",
    description="AI-powered plant disease detection"
)

app.include_router(disease_router)


@app.get("/")
def home():
    return {
        "success": True,
        "message": "AI Kisan Assistant ML Service is running!"
    }
