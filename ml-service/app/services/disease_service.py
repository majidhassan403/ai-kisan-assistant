
import torch
from pathlib import Path
from transformers import pipeline

# Local model folder ka path
MODEL_PATH = (
    Path(__file__).resolve().parents[2]
    / "models"
    / "plant-disease-model"
)

print("Loading Plant Disease Detection Model...")

if not MODEL_PATH.exists():
    raise FileNotFoundError(
        f"Model folder not found: {MODEL_PATH}"
    )

disease_model = pipeline(
    "image-classification",
    model=str(MODEL_PATH),
    device=0 if torch.cuda.is_available() else -1
)

print("Disease Detection Model Ready!")


def predict_disease(image):
    predictions = disease_model(image, top_k=3)

    results = []

    for item in predictions:
        results.append({
            "disease": item["label"].replace("_", " "),
            "confidence": round(item["score"] * 100, 2)
        })

    return {
        "success": True,
        "predictions": results
    }
