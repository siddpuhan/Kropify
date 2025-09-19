"""
Script to extract and save the trained model from your crop yield dataset
This will train a model matching your dashboard's 5 crops and 5 states
"""

import joblib
import pandas as pd
import numpy as np
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
import warnings
warnings.filterwarnings('ignore')

def train_and_save_model():
    """Train the model using your dataset and save it"""
    
    # Load the dataset
    try:
        df = pd.read_csv('crop_yield.csv')
        print("Dataset loaded successfully!")
        print(f"Dataset shape: {df.shape}")
        print(f"Columns: {df.columns.tolist()}")
    except Exception as e:
        print(f"Error loading dataset: {e}")
        return
    
    # Filter for the crops and states used in your dashboard
    target_crops = ['Rice', 'Maize', 'Moong(Green Gram)', 'Urad', 'Groundnut']
    target_states = ['Karnataka', 'Andhra Pradesh', 'West Bengal', 'Chhattisgarh', 'Bihar']
    
    # Clean crop names to match your dataset exactly
    crop_mapping = {
        'Rice': 'Rice',
        'Maize': 'Maize', 
        'Moong (Green Gram)': 'Moong(Green Gram)',  # Note the space difference
        'Urad': 'Urad',
        'Groundnut': 'Groundnut'
    }
    
    # Check what crops are actually in the dataset
    print(f"Available crops: {df['Crop'].unique()[:10]}...")  # Show first 10
    print(f"Available states: {df['State'].unique()[:10]}...")  # Show first 10
    
    # Filter data for target crops and states
    filtered_df = df[
        (df['Crop'].isin(['Rice', 'Maize', 'Moong(Green Gram)', 'Urad', 'Groundnut'])) &
        (df['State'].isin(target_states))
    ].copy()
    
    if filtered_df.empty:
        print("No data found for target crops and states. Using all available data...")
        filtered_df = df.copy()
    
    print(f"Filtered dataset shape: {filtered_df.shape}")
    
    # Create encoders
    le_crop = LabelEncoder()
    le_state = LabelEncoder()
    
    # Encode categorical variables
    filtered_df['crop_encoded'] = le_crop.fit_transform(filtered_df['Crop'])
    filtered_df['state_encoded'] = le_state.fit_transform(filtered_df['State'])
    
    # Create synthetic irrigation data (since not in your dataset)
    np.random.seed(42)
    irrigation_types = ['Rainfed', 'Borewell', 'Canal', 'Drip', 'Sprinkler']
    filtered_df['irrigation_type'] = np.random.choice(irrigation_types, size=len(filtered_df))
    le_irrigation = LabelEncoder()
    filtered_df['irrigation_encoded'] = le_irrigation.fit_transform(filtered_df['irrigation_type'])
    
    # Create synthetic soil and weather data based on realistic ranges
    np.random.seed(42)
    
    # pH values: slightly acidic to neutral for crop growth
    filtered_df['pH'] = np.random.normal(6.5, 0.8, len(filtered_df))
    filtered_df['pH'] = np.clip(filtered_df['pH'], 5.5, 8.0)  # Realistic pH range
    
    # NPK values based on common fertilizer application rates (kg/hectare)
    filtered_df['Nitrogen'] = np.random.normal(150, 40, len(filtered_df))
    filtered_df['Phosphorus'] = np.random.normal(60, 20, len(filtered_df))
    filtered_df['Potassium'] = np.random.normal(40, 15, len(filtered_df))
    
    # Ensure positive values
    filtered_df['Nitrogen'] = np.clip(filtered_df['Nitrogen'], 50, 300)
    filtered_df['Phosphorus'] = np.clip(filtered_df['Phosphorus'], 20, 120)
    filtered_df['Potassium'] = np.clip(filtered_df['Potassium'], 15, 80)
    
    # Temperature: base + rainfall correlation + random variation
    filtered_df['Temperature'] = 25 + (filtered_df['Annual_Rainfall'] / 150) + np.random.normal(0, 2, len(filtered_df))
    filtered_df['Temperature'] = np.clip(filtered_df['Temperature'], 20, 35)  # Realistic temp range
    
    # Humidity: correlated with rainfall
    filtered_df['Humidity'] = 50 + (filtered_df['Annual_Rainfall'] / 30) + np.random.normal(0, 8, len(filtered_df))
    filtered_df['Humidity'] = np.clip(filtered_df['Humidity'], 40, 90)  # Realistic humidity range
    
    # Define features that match your backend
    feature_columns = [
        'crop_encoded', 'irrigation_encoded', 'state_encoded', 
        'Area', 'Nitrogen', 'Phosphorus', 'Potassium',
        'Temperature', 'Annual_Rainfall', 'Humidity', 'pH'
    ]
    
    target_column = 'Yield'
    
    print(f"Feature columns: {feature_columns}")
    
    # Prepare features and target
    X = filtered_df[feature_columns]
    y = filtered_df[target_column]
    
    # Remove any rows with missing values
    mask = ~(X.isnull().any(axis=1) | y.isnull())
    X = X[mask]
    y = y[mask]
    
    print(f"Training data shape: {X.shape}")
    print(f"Target data shape: {y.shape}")
    
    # Split the data
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Train the Gradient Boosting model (improved parameters)
    model = GradientBoostingRegressor(
        n_estimators=200, 
        random_state=42, 
        max_depth=8,
        learning_rate=0.05,
        subsample=0.8,
        max_features='sqrt'
    )
    model.fit(X_train, y_train)
    
    # Evaluate the model
    train_score = model.score(X_train, y_train)
    test_score = model.score(X_test, y_test)
    
    print(f"Training R² Score: {train_score:.4f}")
    print(f"Testing R² Score: {test_score:.4f}")
    
    # Create mappings for encoding
    crop_mapping = dict(zip(le_crop.classes_, le_crop.transform(le_crop.classes_)))
    state_mapping = dict(zip(le_state.classes_, le_state.transform(le_state.classes_)))
    irrigation_mapping = dict(zip(le_irrigation.classes_, le_irrigation.transform(le_irrigation.classes_)))
    
    # Save the model and encoders
    model_data = {
        'model': model,
        'feature_columns': feature_columns,
        'encodings': {
            'crop_mapping': crop_mapping,
            'state_mapping': state_mapping,
            'irrigation_mapping': irrigation_mapping
        },
        'model_info': {
            'train_score': train_score,
            'test_score': test_score,
            'n_features': len(feature_columns),
            'model_type': 'GradientBoostingRegressor',
            'n_samples': len(X)
        }
    }
    
    # Save to backend directory
    joblib.dump(model_data, '../backend/models/crop_yield_model.pkl')
    print("Model saved successfully to '../backend/models/crop_yield_model.pkl'")
    
    return model_data

if __name__ == "__main__":
    print("Training and saving crop yield prediction model...")
    model_data = train_and_save_model()
    
    if model_data:
        print("\n✅ Model training completed!")
        print(f"📊 Features used: {len(model_data['feature_columns'])}")
        print(f"🎯 Test accuracy: {model_data['model_info']['test_score']:.1%}")
        print(f"📈 Training samples: {model_data['model_info']['n_samples']}")
        print(f"💾 Model saved and ready for predictions!")
        
        print(f"\n🔍 Model details:")
        print(f"Features: {model_data['feature_columns']}")
        print(f"Crop encodings: {model_data['encodings']['crop_mapping']}")
        print(f"State encodings: {model_data['encodings']['state_mapping']}")