from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import json
from datetime import datetime

app = FastAPI(title="NeuroSign AI Engine", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SignPrediction(BaseModel):
    sign: str
    confidence: float
    timestamp: str

class ModelMetrics(BaseModel):
    accuracy: float
    latency_ms: float
    fps: int
    model_version: str

class DetectionRequest(BaseModel):
    frame_data: List[List[List[int]]]
    sequence_length: int = 30


SIGN_CLASSES = [
    "Hello", "Thank You", "Please", "Help", "Yes", "No", 
    "Water", "Food", "Doctor", "Emergency"
]

@app.get("/")
async def root():
    return {
        "name": "NeuroSign AI Engine",
        "version": "1.0.0",
        "status": "demo_only",
        "description": "Demonstration API; no validated sign-language recognition model"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

@app.get("/metrics")
async def get_metrics() -> ModelMetrics:
    raise HTTPException(status_code=503, detail='No validated recognition metrics are available')

@app.post("/predict")
async def predict_sign(request: DetectionRequest) -> SignPrediction:
    raise HTTPException(status_code=503, detail='No validated recognition model is available; do not use for real interpretation')

@app.post("/upload-frame")
async def upload_frame(file: UploadFile = File(...)):
    raise HTTPException(status_code=503, detail='Camera-based detection is unavailable in this demonstration')

@app.get("/signs")
async def get_supported_signs():
    return {
        "supported_signs": SIGN_CLASSES,
        "total_count": len(SIGN_CLASSES),
        "categories": ["Greetings", "Essentials", "Medical"]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
