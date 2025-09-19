from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import joblib
import pandas as pd
import numpy as np
from datetime import datetime
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Kropify ML API",
    description="AI-powered crop yield prediction API",
    version="1.0.0"
)

# CORS middleware for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://your-domain.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for request/response
class PredictionRequest(BaseModel):
    crop_type: str
    farm_size: float
    irrigation_type: str
    nitrogen: float
    phosphorus: float
    potassium: float
    temperature: float
    rainfall: float
    humidity: float
    ph: float
    state: str

class PredictionResponse(BaseModel):
    predicted_yield: float
    confidence_score: float
    model_version: str
    processed_at: datetime

class HealthResponse(BaseModel):
    status: str
    model_loaded: bool
    version: str

# Global variables for model
model = None
feature_columns = None
crop_encodings = None
state_encodings = None
irrigation_encodings = None

def load_model():
    """Load the trained ML model"""
    global model, feature_columns
    try:
        # Load the trained model data
        model_data = joblib.load('models/crop_yield_model.pkl')
        model = model_data['model']
        feature_columns = model_data['feature_columns']
        
        # Store encodings globally for use in predictions
        global crop_encodings, state_encodings, irrigation_encodings
        crop_encodings = model_data['encodings']['crop_mapping']
        state_encodings = model_data['encodings']['state_mapping']
        irrigation_encodings = model_data['encodings']['irrigation_mapping']
        
        logger.info(f"Model loaded successfully with {model_data['model_info']['test_score']:.1%} accuracy")
        logger.info(f"Features: {feature_columns}")
        return True
    except Exception as e:
        logger.error(f"Failed to load model: {e}")
        return False

# Load model on startup
@app.on_event("startup")
async def startup_event():
    success = load_model()
    if not success:
        logger.warning("Model not loaded - using fallback predictions")

def encode_categorical_features(request: PredictionRequest) -> dict:
    """Encode categorical features using the loaded model mappings"""
    
    # Normalize crop type to match training data format
    crop_type_mapping = {
        'rice': 'Rice',
        'maize': 'Maize',
        'moong (green gram)': 'Moong(Green Gram)',
        'urad': 'Urad',
        'groundnut': 'Groundnut'
    }
    
    normalized_crop = crop_type_mapping.get(request.crop_type.lower(), request.crop_type.title())
    
    # Use the loaded encodings from the trained model
    crop_encoded = crop_encodings.get(normalized_crop, 0)  # Default to 0 if not found
    state_encoded = state_encodings.get(request.state.title(), 0)
    irrigation_encoded = irrigation_encodings.get(request.irrigation_type.title(), 0)
    
    logger.info(f"Encoding - Crop: {request.crop_type} -> {normalized_crop} -> {crop_encoded}")
    logger.info(f"Encoding - State: {request.state} -> {state_encoded}")
    logger.info(f"Encoding - Irrigation: {request.irrigation_type} -> {irrigation_encoded}")
    
    return {
        'crop_encoded': crop_encoded,
        'irrigation_encoded': irrigation_encoded,
        'state_encoded': state_encoded,
        'Area': request.farm_size,  # Using farm_size as Area
        'Nitrogen': request.nitrogen,
        'Phosphorus': request.phosphorus,
        'Potassium': request.potassium,
        'Temperature': request.temperature,
        'Annual_Rainfall': request.rainfall,
        'Humidity': request.humidity,
        'pH': request.ph
    }

def fallback_prediction(request: PredictionRequest) -> float:
    """Fallback prediction when model is not available"""
    # Simple rule-based prediction for the 5 specific crops
    base_yields = {
        'rice': 38, 
        'maize': 45, 
        'moong (green gram)': 12, 
        'urad': 10, 
        'groundnut': 25
    }
    
    base_yield = base_yields.get(request.crop_type.lower(), 20)
    
    # Apply simple factors
    weather_factor = 1.0
    if request.rainfall < 600:
        weather_factor *= 0.8
    elif request.rainfall > 1200:
        weather_factor *= 0.9
    
    soil_factor = 1.0
    if request.ph < 6.0 or request.ph > 8.0:
        soil_factor *= 0.85
    
    irrigation_factor = {
        'drip': 1.2, 'sprinkler': 1.15, 'canal': 1.1, 
        'borewell': 1.05, 'rainfed': 0.9
    }.get(request.irrigation_type.lower(), 1.0)
    
    predicted_yield = base_yield * weather_factor * soil_factor * irrigation_factor
    
    # Add some variation
    variation = 1 + (np.random.random() - 0.5) * 0.1
    return max(predicted_yield * variation, 5.0)

@app.get("/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint"""
    return HealthResponse(
        status="healthy",
        model_loaded=model is not None,
        version="1.0.0"
    )

@app.get("/model-info")
async def model_info():
    """Get model information"""
    if model is None:
        return {"message": "Model not loaded", "using_fallback": True}
    
    return {
        "model_type": str(type(model).__name__),
        "feature_count": len(feature_columns) if feature_columns else 0,
        "features": feature_columns,
        "loaded_at": datetime.now().isoformat()
    }

@app.post("/predict", response_model=PredictionResponse)
async def predict_yield(request: PredictionRequest):
    """Get crop yield prediction"""
    try:
        logger.info(f"Prediction request for {request.crop_type} in {request.state}")
        
        if model is None:
            # Use fallback prediction
            predicted_yield = fallback_prediction(request)
            confidence_score = 0.75  # Lower confidence for fallback
            logger.info("Using fallback prediction - model not loaded")
        else:
            # Use trained model
            features = encode_categorical_features(request)
            
            # Ensure we have all required features in the correct order
            feature_values = []
            for col in feature_columns:
                if col in features:
                    feature_values.append(features[col])
                else:
                    logger.warning(f"Missing feature: {col}")
                    feature_values.append(0)  # Default value
            
            feature_array = np.array(feature_values).reshape(1, -1)
            
            # Make prediction
            predicted_yield = float(model.predict(feature_array)[0])
            confidence_score = 0.802  # Based on your improved model's test accuracy (80.2%)
            logger.info(f"Using trained model prediction: {predicted_yield:.2f}")
        
        # Ensure reasonable bounds
        predicted_yield = max(min(predicted_yield, 100.0), 1.0)
        
        return PredictionResponse(
            predicted_yield=round(predicted_yield, 2),
            confidence_score=confidence_score,
            model_version="1.0.0",
            processed_at=datetime.now()
        )
        
    except Exception as e:
        logger.error(f"Prediction error: {e}")
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Kropify ML API",
        "version": "1.0.0",
        "docs": "/docs",
        "health": "/health"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)