#!/usr/bin/env python3
"""
Test script to verify the retrained model works correctly with form inputs
"""

import requests
import json

# Test data that matches the frontend form
test_cases = [
    {
        "crop_type": "rice",
        "farm_size": 5.0,
        "irrigation_type": "canal",
        "nitrogen": 150.0,
        "phosphorus": 60.0,
        "potassium": 40.0,
        "temperature": 28.0,
        "rainfall": 1200.0,
        "humidity": 75.0,
        "ph": 6.5,
        "state": "Karnataka"
    },
    {
        "crop_type": "maize",
        "farm_size": 3.0,
        "irrigation_type": "drip",
        "nitrogen": 180.0,
        "phosphorus": 80.0,
        "potassium": 50.0,
        "temperature": 30.0,
        "rainfall": 800.0,
        "humidity": 65.0,
        "ph": 7.0,
        "state": "Andhra Pradesh"
    },
    {
        "crop_type": "moong (green gram)",
        "farm_size": 2.0,
        "irrigation_type": "borewell",
        "nitrogen": 120.0,
        "phosphorus": 40.0,
        "potassium": 30.0,
        "temperature": 25.0,
        "rainfall": 600.0,
        "humidity": 60.0,
        "ph": 6.8,
        "state": "West Bengal"
    }
]

def test_prediction_api():
    """Test the prediction API with different inputs"""
    
    base_url = "http://localhost:8000"
    
    # Test health endpoint first
    try:
        health_response = requests.get(f"{base_url}/health")
        if health_response.status_code == 200:
            health_data = health_response.json()
            print("✅ Health Check Passed")
            print(f"   Model Loaded: {health_data['model_loaded']}")
            print(f"   Status: {health_data['status']}")
            print()
        else:
            print("❌ Health check failed")
            return
    except Exception as e:
        print(f"❌ Cannot connect to backend: {e}")
        return
    
    # Test prediction endpoint
    print("🧪 Testing Prediction API...")
    print("=" * 50)
    
    for i, test_case in enumerate(test_cases, 1):
        try:
            response = requests.post(
                f"{base_url}/predict",
                json=test_case,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 200:
                result = response.json()
                print(f"Test Case {i}: ✅ SUCCESS")
                print(f"   Crop: {test_case['crop_type'].title()}")
                print(f"   State: {test_case['state']}")
                print(f"   Farm Size: {test_case['farm_size']} hectares")
                print(f"   Predicted Yield: {result['predicted_yield']:.2f} quintals/hectare")
                print(f"   Confidence: {result['confidence_score']:.1%}")
                print(f"   Model Version: {result['model_version']}")
                print()
            else:
                print(f"Test Case {i}: ❌ FAILED")
                print(f"   Status Code: {response.status_code}")
                print(f"   Error: {response.text}")
                print()
                
        except Exception as e:
            print(f"Test Case {i}: ❌ ERROR")
            print(f"   Exception: {e}")
            print()

if __name__ == "__main__":
    print("🚀 Starting Model API Tests...")
    print("=" * 50)
    test_prediction_api()
    print("🏁 Testing Complete!")