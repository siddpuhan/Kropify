# FastAPI Backend for ML Crop Yield Prediction

This directory contains the FastAPI backend server that integrates with your Jupyter notebook ML model.

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Prepare Your ML Model

Copy your trained model from the Jupyter notebook:

```python
# In your Jupyter notebook, save the trained model
import joblib
joblib.dump(model, 'crop_yield_model.pkl')
```

### 3. Run the Server

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 4. API Endpoints

- `POST /predict` - Get crop yield prediction
- `GET /health` - Health check
- `GET /model-info` - Model information

## Project Structure

```
backend/
├── main.py              # FastAPI application
├── models/
│   ├── __init__.py
│   ├── prediction.py    # Prediction models
│   └── crop_yield_model.pkl  # Trained ML model
├── services/
│   ├── __init__.py
│   ├── weather_service.py    # Weather API integration
│   └── soil_service.py       # Soil data API integration
├── requirements.txt      # Python dependencies
└── README.md            # This file
```

## API Usage Example

```python
import requests

# Prediction request
data = {
    "crop_type": "wheat",
    "variety": "hybrid",
    "farm_size": 5.5,
    "irrigation_type": "drip",
    "nitrogen": 150,
    "phosphorus": 60,
    "potassium": 40,
    "temperature": 28,
    "rainfall": 850,
    "humidity": 70,
    "ph": 6.8,
    "state": "punjab"
}

response = requests.post("http://localhost:8000/predict", json=data)
prediction = response.json()
```

## Next Steps

1. Create the files in this structure
2. Integrate your trained model from the Jupyter notebook
3. Add proper error handling and validation
4. Implement caching for better performance
5. Add authentication if needed
6. Deploy to cloud platform (AWS, GCP, Azure)