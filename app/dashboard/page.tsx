"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { 
  Calendar, 
  Droplets, 
  Sprout, 
  TrendingUp, 
  CloudRain, 
  Thermometer,
  Activity,
  BarChart3,
  Lightbulb,
  Loader2,
  CheckCircle,
  AlertCircle,
  Info
} from "lucide-react"
import { predictionApiService, type FarmerInput, type PredictionResults } from "@/lib/services/predictionApi"
import { SoilHealthMeter, ComparisonChart } from "@/components/charts/SoilHealthChart"
import { WeatherForecastChart } from "@/components/charts/WeatherChart"

export default function DashboardPage() {
  const [farmerData, setFarmerData] = useState<FarmerInput>({
    cropType: "",
    farmSize: "",
    sowingDate: "",
    irrigationType: "",
    nitrogenUsage: "",
    phosphorusUsage: "",
    potassiumUsage: "",
    state: ""
  })

  const [results, setResults] = useState<PredictionResults | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const cropTypes = [
    "Rice", 
    "Maize", 
    "Moong (Green Gram)", 
    "Urad", 
    "Groundnut"
  ]

  const irrigationTypes = [
    "Rainfed", "Borewell", "Canal", "Drip", "Sprinkler"
  ]

  const states = [
    "Karnataka", 
    "Andhra Pradesh", 
    "West Bengal", 
    "Chhattisgarh", 
    "Bihar"
  ]

  const handleInputChange = (field: keyof FarmerInput, value: string) => {
    setFarmerData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      // Use the API service to get predictions
      const predictionResults = await predictionApiService.getCropPrediction(farmerData)
      setResults(predictionResults)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const getSoilHealthColor = (value: number, type: 'ph' | 'nutrient') => {
    if (type === 'ph') {
      if (value >= 6.0 && value <= 7.5) return "bg-green-500"
      if (value >= 5.5 && value <= 8.0) return "bg-yellow-500"
      return "bg-red-500"
    } else {
      if (value >= 200) return "bg-green-500"
      if (value >= 100) return "bg-yellow-500"
      return "bg-red-500"
    }
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f5f5dc" }}>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: "#0c5649" }}>
            Smart Farming Dashboard
          </h1>
          <p className="text-gray-600">
            Enter your farm details to get AI-powered yield predictions based on state-level agricultural data
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="space-y-6">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ color: "#0c5649" }}>
                  <Sprout className="w-5 h-5" />
                  Farm Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Crop Type */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      Crop Type <span className="text-red-500">*</span>
                    </label>
                    <Select value={farmerData.cropType} onValueChange={(value) => handleInputChange('cropType', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select crop type" />
                      </SelectTrigger>
                      <SelectContent>
                        {cropTypes.map((crop) => (
                          <SelectItem key={crop} value={crop.toLowerCase()}>
                            {crop}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* State */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      State <span className="text-red-500">*</span>
                    </label>
                    <Select value={farmerData.state} onValueChange={(value) => handleInputChange('state', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select state" />
                      </SelectTrigger>
                      <SelectContent>
                        {states.map((state) => (
                          <SelectItem key={state} value={state.toLowerCase()}>
                            {state}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Farm Size */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      Farm Size <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Input
                        placeholder="e.g., 5.5 acres or 2.2 hectares"
                        value={farmerData.farmSize}
                        onChange={(e) => handleInputChange('farmSize', e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Sowing Date */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Sowing Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                      <Input
                        type="date"
                        value={farmerData.sowingDate}
                        onChange={(e) => handleInputChange('sowingDate', e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  {/* Irrigation Type */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Irrigation Type</label>
                    <Select value={farmerData.irrigationType} onValueChange={(value) => handleInputChange('irrigationType', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select irrigation type" />
                      </SelectTrigger>
                      <SelectContent>
                        {irrigationTypes.map((type) => (
                          <SelectItem key={type} value={type.toLowerCase()}>
                            <div className="flex items-center gap-2">
                              <Droplets className="w-4 h-4" />
                              {type}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Fertilizer Usage */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium">Fertilizer Usage (kg/ha)</label>
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="text-xs text-gray-500">Nitrogen (N)</label>
                        <Input
                          placeholder="150"
                          value={farmerData.nitrogenUsage}
                          onChange={(e) => handleInputChange('nitrogenUsage', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-500">Phosphorus (P)</label>
                        <Input
                          placeholder="60"
                          value={farmerData.phosphorusUsage}
                          onChange={(e) => handleInputChange('phosphorusUsage', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-500">Potassium (K)</label>
                        <Input
                          placeholder="40"
                          value={farmerData.potassiumUsage}
                          onChange={(e) => handleInputChange('potassiumUsage', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button 
                    type="submit" 
                    className="w-full mt-6" 
                    disabled={isLoading}
                    style={{ backgroundColor: "#0c5649" }}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <TrendingUp className="w-4 h-4 mr-2" />
                        Get Prediction
                      </>
                    )}
                  </Button>
                </form>

                {error && (
                  <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
                    <div className="flex items-center gap-2 text-red-700">
                      <AlertCircle className="w-4 h-4" />
                      {error}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {!results && !isLoading && (
              <Card className="shadow-lg">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Activity className="w-16 h-16 text-gray-300 mb-4" />
                  <h3 className="text-lg font-medium text-gray-500 mb-2">
                    Ready for Analysis
                  </h3>
                  <p className="text-gray-400 text-center">
                    Fill in your farm details to get AI-powered predictions and recommendations
                  </p>
                </CardContent>
              </Card>
            )}

            {isLoading && (
              <Card className="shadow-lg">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Loader2 className="w-16 h-16 text-green-500 animate-spin mb-4" />
                  <h3 className="text-lg font-medium text-gray-700 mb-2">
                    Processing Your Data
                  </h3>
                  <p className="text-gray-500 text-center">
                    Our AI model is analyzing your farm conditions...
                  </p>
                </CardContent>
              </Card>
            )}

            {results && (
              <div className="space-y-4">
                {/* Yield Prediction Card */}
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2" style={{ color: "#0c5649" }}>
                      <TrendingUp className="w-5 h-5" />
                      Predicted Yield
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-3xl font-bold" style={{ color: "#0c5649" }}>
                          {results.predictedYield.toFixed(1)}
                        </div>
                        <div className="text-sm text-gray-500">quintals per hectare</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-500">vs Regional Avg</div>
                        <div className={`text-lg font-semibold ${
                          results.predictedYield > results.regionalAverage ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {results.predictedYield > results.regionalAverage ? '+' : ''}
                          {(results.predictedYield - results.regionalAverage).toFixed(1)}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Soil Health Card */}
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2" style={{ color: "#0c5649" }}>
                      <Activity className="w-5 h-5" />
                      Soil Health Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <SoilHealthMeter 
                      ph={results.soilData.ph}
                      nitrogen={results.soilData.nitrogen}
                      phosphorus={results.soilData.phosphorus}
                      potassium={results.soilData.potassium}
                    />
                    <div className="mt-4 grid grid-cols-2 gap-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">pH Level</span>
                        <Badge className={`${getSoilHealthColor(results.soilData.ph, 'ph')} text-white`}>
                          {results.soilData.ph.toFixed(1)}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Nitrogen</span>
                        <Badge className={`${getSoilHealthColor(results.soilData.nitrogen, 'nutrient')} text-white`}>
                          {results.soilData.nitrogen.toFixed(0)} kg/ha
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Phosphorus</span>
                        <Badge className={`${getSoilHealthColor(results.soilData.phosphorus, 'nutrient')} text-white`}>
                          {results.soilData.phosphorus.toFixed(0)} kg/ha
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Potassium</span>
                        <Badge className={`${getSoilHealthColor(results.soilData.potassium, 'nutrient')} text-white`}>
                          {results.soilData.potassium.toFixed(0)} kg/ha
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Weather Card */}
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2" style={{ color: "#0c5649" }}>
                      <CloudRain className="w-5 h-5" />
                      Weather Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <WeatherForecastChart 
                      temperature={results.weatherData.temperature}
                      rainfall={results.weatherData.rainfall}
                      humidity={results.weatherData.humidity}
                      windSpeed={results.weatherData.windSpeed}
                      nextRainDays={results.weatherData.nextRainDays}
                    />
                  </CardContent>
                </Card>

                {/* Recommendations Card */}
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2" style={{ color: "#0c5649" }}>
                      <Lightbulb className="w-5 h-5" />
                      AI Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {results.recommendations.map((recommendation, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-green-50 rounded-md">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-green-800">{recommendation}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Regional Comparison */}
                <Card className="shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2" style={{ color: "#0c5649" }}>
                      <BarChart3 className="w-5 h-5" />
                      Regional Comparison
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ComparisonChart 
                      userValue={results.predictedYield}
                      regionalValue={results.regionalAverage}
                      label="Crop Yield Comparison"
                      unit=" q/ha"
                    />
                  </CardContent>
                </Card>

                {/* Future Features Placeholder */}
                <Card className="shadow-lg border-dashed border-2 border-gray-300">
                  <CardContent className="flex flex-col items-center justify-center py-8">
                    <Info className="w-12 h-12 text-gray-400 mb-3" />
                    <h3 className="text-lg font-medium text-gray-500 mb-2">
                      Coming Soon
                    </h3>
                    <p className="text-gray-400 text-center text-sm">
                      Interactive crop monitoring tools, satellite imagery analysis, and market price predictions
                    </p>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}