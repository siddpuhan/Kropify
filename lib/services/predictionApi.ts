export interface FarmerInput {
  cropType: string
  farmSize: string
  sowingDate: string
  irrigationType: string
  nitrogenUsage: string
  phosphorusUsage: string
  potassiumUsage: string
  state: string
}

export interface PredictionResults {
  predictedYield: number
  confidence: number
  soilData: {
    ph: number
    nitrogen: number
    phosphorus: number
    potassium: number
  }
  weatherData: {
    temperature: number
    rainfall: number
    humidity: number
    windSpeed: number
    nextRainDays: number
  }
  recommendations: string[]
  regionalAverage: number
  processedAt: string
}

// Backend API interface for our ML model
interface BackendPredictionRequest {
  crop_type: string
  farm_size: number
  irrigation_type: string
  nitrogen: number
  phosphorus: number
  potassium: number
  temperature: number
  rainfall: number
  humidity: number
  ph: number
  state: string
}

interface BackendPredictionResponse {
  predicted_yield: number
  confidence_score: number
  model_version: string
  processed_at: string
}

interface WeatherApiResponse {
  temperature: number
  rainfall: number
  humidity: number
  windSpeed: number
  nextRainDays: number
}

interface SoilApiResponse {
  ph: number
  nitrogen: number
  phosphorus: number
  potassium: number
}

class PredictionApiService {
  private baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
  private weatherApiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY
  private soilApiKey = process.env.NEXT_PUBLIC_SOIL_API_KEY

  async getCropPrediction(farmerData: FarmerInput): Promise<PredictionResults> {
    try {
      // Validate required fields
      this.validateFarmerData(farmerData)

      // Get enhanced data
      const weatherData = await this.getWeatherData(farmerData.state)
      const soilData = await this.getSoilData(farmerData)
      
      // Call our ML backend for prediction
      const backendRequest: BackendPredictionRequest = {
        crop_type: farmerData.cropType.toLowerCase(),
        farm_size: parseFloat(farmerData.farmSize) || 1.0,
        irrigation_type: farmerData.irrigationType.toLowerCase(),
        nitrogen: parseFloat(farmerData.nitrogenUsage) || soilData.nitrogen,
        phosphorus: parseFloat(farmerData.phosphorusUsage) || soilData.phosphorus,
        potassium: parseFloat(farmerData.potassiumUsage) || soilData.potassium,
        temperature: weatherData.temperature,
        rainfall: weatherData.rainfall,
        humidity: weatherData.humidity,
        ph: soilData.ph,
        state: farmerData.state
      }

      const mlPrediction = await this.getMlPrediction(backendRequest)
      
      // Get regional average for comparison
      const regionalAverage = await this.getRegionalAverage(farmerData.cropType, farmerData.state)
      
      // Generate AI recommendations
      const recommendations = this.generateRecommendations(farmerData, weatherData, soilData, mlPrediction.predicted_yield)

      return {
        predictedYield: mlPrediction.predicted_yield,
        confidence: mlPrediction.confidence_score,
        soilData,
        weatherData,
        recommendations,
        regionalAverage,
        processedAt: mlPrediction.processed_at
      }
    } catch (error) {
      console.error('Prediction API Error:', error)
      throw new Error(error instanceof Error ? error.message : 'Failed to get prediction')
    }
  }

  private validateFarmerData(data: FarmerInput): void {
    const requiredFields = ['cropType', 'farmSize', 'state']
    const missingFields = requiredFields.filter(field => !data[field as keyof FarmerInput])
    
    if (missingFields.length > 0) {
      throw new Error(`Missing required fields: ${missingFields.join(', ')}`)
    }
  }

  private async getWeatherData(state: string): Promise<WeatherApiResponse> {
    try {
      // In production, replace with actual weather API (OpenWeatherMap, WeatherAPI, etc.)
      // Example: `https://api.openweathermap.org/data/2.5/weather?q=${state}&appid=${this.weatherApiKey}`
      
      // For now, return mock data based on typical Indian agricultural conditions
      const mockWeatherData = this.getMockWeatherData(state)
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500))
      
      return mockWeatherData
    } catch (error) {
      console.error('Weather API Error:', error)
      // Return fallback weather data
      return {
        temperature: 28,
        rainfall: 850,
        humidity: 70,
        windSpeed: 10,
        nextRainDays: 3
      }
    }
  }

  private async getSoilData(farmerData: FarmerInput): Promise<SoilApiResponse> {
    try {
      // In production, replace with actual soil API (ISRIC, SoilGrids, etc.)
      // For state-level data, you could use regional soil databases
      
      // For now, return mock data based on typical soil conditions by state
      const mockSoilData = this.getMockSoilData(farmerData.state)
      
      // If farmer provided nutrient values, use those instead
      if (farmerData.nitrogenUsage || farmerData.phosphorusUsage || farmerData.potassiumUsage) {
        return {
          ph: mockSoilData.ph,
          nitrogen: parseFloat(farmerData.nitrogenUsage) || mockSoilData.nitrogen,
          phosphorus: parseFloat(farmerData.phosphorusUsage) || mockSoilData.phosphorus,
          potassium: parseFloat(farmerData.potassiumUsage) || mockSoilData.potassium
        }
      }
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300))
      
      return mockSoilData
    } catch (error) {
      console.error('Soil API Error:', error)
      // Return fallback soil data
      return {
        ph: 6.8,
        nitrogen: 220,
        phosphorus: 35,
        potassium: 190
      }
    }
  }

  private async getMlPrediction(
    request: BackendPredictionRequest
  ): Promise<BackendPredictionResponse> {
    try {
      // Call our FastAPI backend for ML prediction
      const response = await fetch(`${this.baseUrl}/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request)
      })

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Backend service not available. Please ensure the ML model server is running.')
        }
        throw new Error(`Prediction failed: ${response.status} ${response.statusText}`)
      }

      const result: BackendPredictionResponse = await response.json()
      return result
    } catch (error) {
      console.error('ML Prediction Error:', error)
      
      // If backend is not available, provide a fallback prediction
      if (error instanceof TypeError && error.message.includes('fetch')) {
        console.warn('Backend not available, using fallback prediction')
        return {
          predicted_yield: this.getFallbackPrediction(request),
          confidence_score: 0.65, // Lower confidence for fallback
          model_version: 'fallback-1.0.0',
          processed_at: new Date().toISOString()
        }
      }
      
      throw error
    }
  }

  private getFallbackPrediction(request: BackendPredictionRequest): number {
    // Simple fallback prediction logic based on crop and conditions
    const baseYields: Record<string, number> = {
      'rice': 38.5,
      'maize': 45.2,
      'moong(green gram)': 8.5,
      'moong (green gram)': 8.5,
      'groundnut': 15.3,
      'urad': 7.8,
      'default': 25.0
    }

    const baseYield = baseYields[request.crop_type.toLowerCase()] || baseYields['default']
    
    // Apply basic factors
    let adjustedYield = baseYield
    
    // Irrigation factor
    if (request.irrigation_type === 'drip') adjustedYield *= 1.15
    else if (request.irrigation_type === 'sprinkler') adjustedYield *= 1.1
    else if (request.irrigation_type === 'canal') adjustedYield *= 1.05
    
    // Temperature factor (optimal range 20-30°C)
    if (request.temperature >= 20 && request.temperature <= 30) adjustedYield *= 1.1
    else if (request.temperature < 15 || request.temperature > 35) adjustedYield *= 0.9
    
    // Rainfall factor (optimal range 600-1200mm)
    if (request.rainfall >= 600 && request.rainfall <= 1200) adjustedYield *= 1.1
    else if (request.rainfall < 400 || request.rainfall > 1500) adjustedYield *= 0.85
    
    // Nutrient factor (basic logic)
    const avgNutrient = (request.nitrogen + request.phosphorus + request.potassium) / 3
    if (avgNutrient > 150) adjustedYield *= 1.05
    else if (avgNutrient < 100) adjustedYield *= 0.95
    
    return Math.max(adjustedYield, 5) // Minimum 5 quintals/ha
  }

  private async getRegionalAverage(cropType: string, state: string): Promise<number> {
    try {
      // Regional averages for the 5 specific crops and 5 specific states (quintals per hectare)
      const regionalAverages: Record<string, Record<string, number>> = {
        rice: {
          'west bengal': 42.3, bihar: 25.2, 'andhra pradesh': 36.8, 
          karnataka: 32.1, chhattisgarh: 28.5, default: 33.0
        },
        maize: {
          karnataka: 52.1, 'andhra pradesh': 48.9, bihar: 28.5, 
          'west bengal': 30.4, chhattisgarh: 35.2, default: 39.0
        },
        'moong (green gram)': {
          'andhra pradesh': 9.1, karnataka: 8.8, bihar: 7.2,
          'west bengal': 8.0, chhattisgarh: 7.8, default: 8.2
        },
        urad: {
          'andhra pradesh': 8.9, karnataka: 8.2, bihar: 6.5,
          'west bengal': 7.1, chhattisgarh: 7.5, default: 7.6
        },
        groundnut: {
          'andhra pradesh': 18.9, karnataka: 16.2, 'west bengal': 15.6,
          bihar: 12.8, chhattisgarh: 14.1, default: 15.5
        },
        default: { default: 20.0 }
      }

      const cropAverages = regionalAverages[cropType.toLowerCase()] || regionalAverages.default
      return cropAverages[state.toLowerCase()] || cropAverages.default || 20.0
    } catch (error) {
      console.error('Regional Average Error:', error)
      return 20.0
    }
  }

  private generateRecommendations(
    farmerData: FarmerInput,
    weatherData: WeatherApiResponse,
    soilData: SoilApiResponse,
    predictedYield: number
  ): string[] {
    const recommendations: string[] = []

    // Soil-based recommendations
    if (soilData.ph < 6.0) {
      recommendations.push("Apply lime to increase soil pH for better nutrient uptake")
    } else if (soilData.ph > 8.0) {
      recommendations.push("Apply organic matter to reduce soil alkalinity")
    }

    if (soilData.nitrogen < 150) {
      recommendations.push("Increase nitrogen application by 25% for better crop growth")
    }

    if (soilData.phosphorus < 25) {
      recommendations.push("Apply phosphorus fertilizer to boost root development")
    }

    // Weather-based recommendations
    if (weatherData.rainfall < 600) {
      recommendations.push("Consider supplemental irrigation due to low rainfall forecast")
    } else if (weatherData.rainfall > 1200) {
      recommendations.push("Ensure proper drainage to prevent waterlogging")
    }

    if (weatherData.nextRainDays <= 2) {
      recommendations.push("Postpone fertilizer application until after expected rainfall")
    }

    // Crop-specific recommendations
    const cropRecommendations = this.getCropSpecificRecommendations(farmerData.cropType)
    recommendations.push(...cropRecommendations)

    // Yield-based recommendations
    if (predictedYield > 50) {
      recommendations.push("Excellent conditions - consider premium seed varieties for next season")
    } else if (predictedYield < 25) {
      recommendations.push("Monitor crop health closely and consider pest management")
    }

    return recommendations.slice(0, 5) // Return top 5 recommendations
  }

  // Helper methods for mock data generation
  private getMockWeatherData(state: string): WeatherApiResponse {
    const stateWeatherProfiles: Record<string, Partial<WeatherApiResponse>> = {
      karnataka: { temperature: 27, rainfall: 900, humidity: 70 },
      'andhra pradesh': { temperature: 29, rainfall: 950, humidity: 75 },
      'west bengal': { temperature: 30, rainfall: 1500, humidity: 85 },
      chhattisgarh: { temperature: 28, rainfall: 1200, humidity: 72 },
      bihar: { temperature: 31, rainfall: 1100, humidity: 78 }
    }

    const profile = stateWeatherProfiles[state.toLowerCase()] || {}
    return {
      temperature: profile.temperature || 28,
      rainfall: profile.rainfall || 850,
      humidity: profile.humidity || 70,
      windSpeed: 8 + Math.random() * 5,
      nextRainDays: Math.floor(Math.random() * 7)
    }
  }

  private getMockSoilData(state: string): SoilApiResponse {
    const stateSoilProfiles: Record<string, Partial<SoilApiResponse>> = {
      karnataka: { ph: 6.5, nitrogen: 200, phosphorus: 32 },
      'andhra pradesh': { ph: 6.8, nitrogen: 220, phosphorus: 35 },
      'west bengal': { ph: 6.2, nitrogen: 240, phosphorus: 38 },
      chhattisgarh: { ph: 6.4, nitrogen: 210, phosphorus: 30 },
      bihar: { ph: 6.6, nitrogen: 195, phosphorus: 28 }
    }

    const profile = stateSoilProfiles[state.toLowerCase()] || {}
    return {
      ph: profile.ph || 6.8,
      nitrogen: profile.nitrogen || 220,
      phosphorus: profile.phosphorus || 32,
      potassium: 180 + Math.random() * 40
    }
  }

  private getBaseYieldByCrop(cropType: string): number {
    const baseYields: Record<string, number> = {
      rice: 38,
      maize: 45,
      'moong (green gram)': 12,
      urad: 10,
      groundnut: 25
    }
    return baseYields[cropType.toLowerCase()] || 25
  }

  private calculateWeatherFactor(weather: WeatherApiResponse): number {
    let factor = 1.0
    
    // Temperature factor (optimal range: 20-35°C)
    if (weather.temperature < 15 || weather.temperature > 40) {
      factor *= 0.8
    } else if (weather.temperature >= 25 && weather.temperature <= 30) {
      factor *= 1.1
    }

    // Rainfall factor (optimal range: 600-1200mm)
    if (weather.rainfall < 400) {
      factor *= 0.7
    } else if (weather.rainfall > 1500) {
      factor *= 0.85
    } else if (weather.rainfall >= 700 && weather.rainfall <= 1000) {
      factor *= 1.15
    }

    return Math.max(factor, 0.5) // Minimum 50% of base yield
  }

  private calculateSoilFactor(soil: SoilApiResponse): number {
    let factor = 1.0

    // pH factor (optimal range: 6.0-7.5)
    if (soil.ph < 5.5 || soil.ph > 8.5) {
      factor *= 0.75
    } else if (soil.ph >= 6.0 && soil.ph <= 7.5) {
      factor *= 1.1
    }

    // Nutrient factors
    if (soil.nitrogen > 200) factor *= 1.05
    if (soil.phosphorus > 30) factor *= 1.03
    if (soil.potassium > 180) factor *= 1.02

    return Math.max(factor, 0.6)
  }

  private calculateInputFactor(farmerData: FarmerInput): number {
    let factor = 1.0

    // Irrigation factor
    const irrigationFactors: Record<string, number> = {
      drip: 1.2,
      sprinkler: 1.15,
      canal: 1.1,
      borewell: 1.05,
      rainfed: 0.9
    }
    factor *= irrigationFactors[farmerData.irrigationType?.toLowerCase()] || 1.0

    // Fertilizer application factor
    const nUsage = parseFloat(farmerData.nitrogenUsage) || 0
    if (nUsage > 100) factor *= 1.1
    if (nUsage > 200) factor *= 1.05

    return Math.max(factor, 0.7)
  }

  private getCropSpecificRecommendations(cropType: string): string[] {
    const cropRecommendations: Record<string, string[]> = {
      rice: [
        "Maintain 2-5cm water level during vegetative growth",
        "Apply silicon fertilizer for better disease resistance"
      ],
      maize: [
        "Side-dress with nitrogen during knee-high stage",
        "Monitor for corn borer and apply IPM practices"
      ],
      'moong (green gram)': [
        "Avoid waterlogging as it's sensitive to excess moisture",
        "Apply rhizobium inoculation for better nitrogen fixation"
      ],
      urad: [
        "Ensure good drainage during flowering stage",
        "Apply phosphorus for better pod formation"
      ],
      groundnut: [
        "Apply gypsum during pegging stage for calcium supply",
        "Monitor for leaf spot diseases and apply fungicides if needed"
      ]
    }

    return cropRecommendations[cropType.toLowerCase()] || [
      "Follow recommended package of practices for your region",
      "Regular soil testing is recommended for optimal nutrition"
    ]
  }
}

export const predictionApiService = new PredictionApiService()