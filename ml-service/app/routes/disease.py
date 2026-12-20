
from fastapi import APIRouter, UploadFile, File, HTTPException
from PIL import Image
from io import BytesIO

from app.services.disease_service import predict_disease

router = APIRouter(
    prefix="/api/disease",
    tags=["Disease Detection"]
)


@router.post("/predict")
async def detect_disease(file: UploadFile = File(...)):

    # Check karo ke uploaded file image hai
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="Please upload a valid image."
        )

    try:
        # Image ko open karke RGB format mein convert karo
        image_data = await file.read()
        image = Image.open(BytesIO(image_data)).convert("RGB")

        # Pretrained model se prediction lo
        result = predict_disease(image)

        return result

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )
