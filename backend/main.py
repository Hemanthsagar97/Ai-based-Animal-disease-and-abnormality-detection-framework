from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from inference import extract_features_and_detect
from PIL import Image
import io

app = FastAPI()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from datetime import datetime

# In-memory database (list)
HISTORY_DB = []

@app.get("/")
def home():
    return {"message": "Animal Disease Detection API is running"}

@app.post("/analyze")
async def analyze_image(file: UploadFile = File(...)):
    try:
        contents = await file.read()
        image = Image.open(io.BytesIO(contents)).convert("RGB")
        
        # Run inference
        result = extract_features_and_detect(image)
        
        # Save to history
        record = {
            "id": len(HISTORY_DB) + 1,
            "date": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "disease": result["predictions"][0]["class"],
            "confidence": result["predictions"][0]["confidence"],
            "details": result["predictions"][0]["details"]
        }
        HISTORY_DB.insert(0, record) # Prepend to show newest first
        
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/history")
def get_history():
    return {"history": HISTORY_DB}
