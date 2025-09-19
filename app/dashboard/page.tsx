"use client"

import { useState, useEffect } from "react"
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
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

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

  // Prevent hydration mismatch by not rendering until mounted
  if (!isMounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#d2ddc7] via-[#e8f2e8] to-[#f0f9f0] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-[#0c5649]" />
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#d2ddc7] via-[#e8f2e8] to-[#f0f9f0]">
      {/* Hero Header Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#0c5649] to-[#2d7a6e] text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative container mx-auto px-4 py-12 md:py-16">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-4 md:mb-6">
              <div className="p-3 md:p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
                <Sprout className="w-10 h-10 md:w-12 md:h-12 text-white" />
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
              Smart Farming
              <span className="block bg-gradient-to-r from-green-200 to-blue-200 bg-clip-text text-transparent">
                Dashboard
              </span>
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-green-100 mb-6 md:mb-8 max-w-3xl mx-auto leading-relaxed px-4">
              Harness the power of AI to optimize your crop yields with data-driven insights 
              tailored to your farm's unique conditions
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                <TrendingUp className="w-4 h-4" />
                <span>80.2% Accuracy</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                <Activity className="w-4 h-4" />
                <span>Real-time Analysis</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                <CheckCircle className="w-4 h-4" />
                <span>5 Crops • 5 States</span>
              </div>
            </div>
          </div>
        </div>
        {/* Decorative wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-8 fill-current text-[#d2ddc7]" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
          </svg>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-12">

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 md:gap-8">
          {/* Form Section */}
          <div className="xl:col-span-2 space-y-4 md:space-y-6">
            {/* Farm Details Card */}
            <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-xl overflow-hidden ring-1 ring-white/20">
              <CardHeader className="bg-gradient-to-br from-[#0c5649] via-[#1a6b5c] to-[#2d7a6e] text-white relative overflow-hidden min-h-[120px]">
                {/* Background Effects */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-white/5"></div>
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20 blur-xl"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-300/20 rounded-full translate-y-16 -translate-x-16 blur-lg"></div>
                
                {/* Decorative Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 left-4 w-2 h-2 bg-white rounded-full"></div>
                  <div className="absolute top-8 right-8 w-1 h-1 bg-white/60 rounded-full"></div>
                  <div className="absolute bottom-6 left-12 w-1.5 h-1.5 bg-white/80 rounded-full"></div>
                  <div className="absolute bottom-4 right-6 w-1 h-1 bg-white/40 rounded-full"></div>
                </div>
                
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm border border-white/30 shadow-lg">
                        <Sprout className="w-7 h-7 text-white drop-shadow-sm" />
                      </div>
                      <div>
                        <CardTitle className="text-white text-2xl font-bold tracking-tight mb-1">
                          Farm Information
                        </CardTitle>
                        <p className="text-emerald-100 text-sm leading-relaxed font-medium">
                          Tell us about your farming setup to get personalized AI insights
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Status Badge */}
                  <div className="hidden md:flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-white text-xs font-medium">Ready</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 md:p-8 bg-gradient-to-b from-white to-gray-50/50">
                {error && (
                  <div className="mb-8 p-5 bg-gradient-to-r from-red-50 via-pink-50 to-red-50 border border-red-200 rounded-2xl flex items-start gap-4 shadow-sm">
                    <div className="p-2 bg-red-100 rounded-xl">
                      <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    </div>
                    <div>
                      <h4 className="font-bold text-red-800 text-base mb-1">Prediction Error</h4>
                      <p className="text-sm text-red-600 leading-relaxed">{error}</p>
                    </div>
                  </div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-10">
                  {/* Basic Farm Info Section */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 pb-4 border-b-2 border-gradient-to-r from-green-200 via-emerald-200 to-green-200 relative">
                      <div className="p-3 bg-gradient-to-br from-green-100 via-emerald-100 to-green-100 rounded-2xl shadow-sm border border-green-200">
                        <Sprout className="w-6 h-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 text-xl tracking-tight">Basic Information</h3>
                        <p className="text-sm text-gray-600 mt-1 leading-relaxed">Essential details about your crop and farm setup</p>
                      </div>
                      <div className="hidden sm:block w-12 h-12 bg-green-50 rounded-2xl border-2 border-green-200 flex items-center justify-center">
                        <span className="text-green-600 font-bold text-lg">1</span>
                      </div>
                    </div>
                    
                    {/* Crop Type */}
                    <div className="space-y-3">
                      <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                        <div className="w-2 h-2 bg-[#0c5649] rounded-full"></div>
                        Crop Type <span className="text-red-500">*</span>
                      </label>
                      <Select value={farmerData.cropType} onValueChange={(value) => handleInputChange('cropType', value)}>
                        <SelectTrigger className="h-12 border-2 border-gray-200 hover:border-[#0c5649] focus:border-[#0c5649] transition-colors rounded-xl">
                          <SelectValue placeholder="Select your crop type" />
                        </SelectTrigger>
                        <SelectContent>
                          {cropTypes.map((crop) => (
                            <SelectItem key={crop} value={crop.toLowerCase()}>
                              <div className="flex items-center gap-3 py-1">
                                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                                  <Sprout className="w-4 h-4 text-green-600" />
                                </div>
                                {crop}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* State */}
                    <div className="space-y-3">
                      <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                        <div className="w-2 h-2 bg-[#0c5649] rounded-full"></div>
                        State <span className="text-red-500">*</span>
                      </label>
                      <Select value={farmerData.state} onValueChange={(value) => handleInputChange('state', value)}>
                        <SelectTrigger className="h-12 border-2 border-gray-200 hover:border-[#0c5649] focus:border-[#0c5649] transition-colors rounded-xl">
                        <SelectValue placeholder="Select your state" />
                      </SelectTrigger>
                      <SelectContent>
                        {states.map((state) => (
                          <SelectItem key={state} value={state.toLowerCase()}>
                            <div className="flex items-center gap-3 py-1">
                              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                <Activity className="w-4 h-4 text-blue-600" />
                              </div>
                              {state}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Farm Size */}
                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#0c5649] rounded-full"></div>
                      Farm Size <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                        <Sprout className="w-5 h-5 text-gray-400" />
                      </div>
                      <Input
                        placeholder="e.g., 5.5 acres or 2.2 hectares"
                        value={farmerData.farmSize}
                        className="h-12 pl-12 border-2 border-gray-200 hover:border-[#0c5649] focus:border-[#0c5649] transition-colors rounded-xl"
                        onChange={(e) => handleInputChange('farmSize', e.target.value)}
                      />
                    </div>
                  </div>
                  </div>

                  {/* Farm Operations Section */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 pb-4 border-b-2 border-gradient-to-r from-blue-200 via-cyan-200 to-blue-200 relative">
                      <div className="p-3 bg-gradient-to-br from-blue-100 via-cyan-100 to-blue-100 rounded-2xl shadow-sm border border-blue-200">
                        <Calendar className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 text-xl tracking-tight">Farm Operations</h3>
                        <p className="text-sm text-gray-600 mt-1 leading-relaxed">Timing and irrigation details for optimal crop management</p>
                      </div>
                      <div className="hidden sm:block w-12 h-12 bg-blue-50 rounded-2xl border-2 border-blue-200 flex items-center justify-center">
                        <span className="text-blue-600 font-bold text-lg">2</span>
                      </div>
                    </div>
                    
                    {/* Sowing Date */}
                    <div className="space-y-3">
                      <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        Sowing Date
                      </label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                          <Calendar className="w-5 h-5 text-gray-400" />
                        </div>
                        <Input
                          type="date"
                          value={farmerData.sowingDate}
                          className="h-12 pl-12 border-2 border-gray-200 hover:border-blue-500 focus:border-blue-500 transition-colors rounded-xl"
                          onChange={(e) => handleInputChange('sowingDate', e.target.value)}
                        />
                      </div>
                    </div>

                    {/* Irrigation Type */}
                    <div className="space-y-3">
                      <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        Irrigation Type
                      </label>
                      <Select value={farmerData.irrigationType} onValueChange={(value) => handleInputChange('irrigationType', value)}>
                        <SelectTrigger className="h-12 border-2 border-gray-200 hover:border-blue-500 focus:border-blue-500 transition-colors rounded-xl">
                          <SelectValue placeholder="Select irrigation method" />
                        </SelectTrigger>
                        <SelectContent>
                          {irrigationTypes.map((type) => (
                            <SelectItem key={type} value={type.toLowerCase()}>
                              <div className="flex items-center gap-3 py-1">
                                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                                  <Droplets className="w-4 h-4 text-blue-600" />
                                </div>
                                {type}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Fertilizer Usage Section */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 pb-4 border-b-2 border-gradient-to-r from-orange-200 via-amber-200 to-orange-200 relative">
                      <div className="p-3 bg-gradient-to-br from-orange-100 via-amber-100 to-orange-100 rounded-2xl shadow-sm border border-orange-200">
                        <Activity className="w-6 h-6 text-orange-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 text-xl tracking-tight">Fertilizer Application</h3>
                        <p className="text-sm text-gray-600 mt-1 leading-relaxed">Nutrient levels applied to your crop for optimal growth</p>
                      </div>
                      <div className="hidden sm:block w-12 h-12 bg-orange-50 rounded-2xl border-2 border-orange-200 flex items-center justify-center">
                        <span className="text-orange-600 font-bold text-lg">3</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-4 bg-gradient-to-br from-green-50 to-emerald-50 p-5 rounded-2xl border border-green-100">
                        <label className="text-sm font-bold text-gray-700 flex items-center gap-3">
                          <div className="w-4 h-4 bg-green-500 rounded-full shadow-md"></div>
                          <span>Nitrogen (N)</span>
                          <span className="text-xs text-gray-500 ml-auto">kg/hectare</span>
                        </label>
                        <div className="relative">
                          <Input
                            placeholder="150"
                            value={farmerData.nitrogenUsage}
                            className="h-12 border-2 border-green-200 hover:border-green-400 focus:border-green-500 transition-colors rounded-xl pr-16 bg-white/80 backdrop-blur-sm"
                            onChange={(e) => handleInputChange('nitrogenUsage', e.target.value)}
                          />
                          <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-sm font-medium text-green-600 bg-green-100 px-3 py-1 rounded-lg">N</span>
                        </div>
                      </div>
                      <div className="space-y-4 bg-gradient-to-br from-blue-50 to-cyan-50 p-5 rounded-2xl border border-blue-100">
                        <label className="text-sm font-bold text-gray-700 flex items-center gap-3">
                          <div className="w-4 h-4 bg-blue-500 rounded-full shadow-md"></div>
                          <span>Phosphorus (P)</span>
                          <span className="text-xs text-gray-500 ml-auto">kg/hectare</span>
                        </label>
                        <div className="relative">
                          <Input
                            placeholder="60"
                            value={farmerData.phosphorusUsage}
                            className="h-12 border-2 border-blue-200 hover:border-blue-400 focus:border-blue-500 transition-colors rounded-xl pr-16 bg-white/80 backdrop-blur-sm"
                            onChange={(e) => handleInputChange('phosphorusUsage', e.target.value)}
                          />
                          <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-sm font-medium text-blue-600 bg-blue-100 px-3 py-1 rounded-lg">P</span>
                        </div>
                      </div>
                      <div className="space-y-4 bg-gradient-to-br from-purple-50 to-violet-50 p-5 rounded-2xl border border-purple-100">
                        <label className="text-sm font-bold text-gray-700 flex items-center gap-3">
                          <div className="w-4 h-4 bg-purple-500 rounded-full shadow-md"></div>
                          <span>Potassium (K)</span>
                          <span className="text-xs text-gray-500 ml-auto">kg/hectare</span>
                        </label>
                        <div className="relative">
                          <Input
                            placeholder="40"
                            value={farmerData.potassiumUsage}
                            className="h-12 border-2 border-purple-200 hover:border-purple-400 focus:border-purple-500 transition-colors rounded-xl pr-16 bg-white/80 backdrop-blur-sm"
                            onChange={(e) => handleInputChange('potassiumUsage', e.target.value)}
                          />
                          <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-sm font-medium text-purple-600 bg-purple-100 px-3 py-1 rounded-lg">K</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-10 md:pt-12">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#0c5649] to-[#2d7a6e] rounded-2xl blur-lg opacity-25"></div>
                      <Button 
                        type="submit" 
                        className="relative w-full h-14 md:h-16 bg-gradient-to-r from-[#0c5649] via-[#1a6b5c] to-[#2d7a6e] hover:from-[#0a4d42] hover:via-[#155e4f] hover:to-[#256a5d] text-white font-bold text-base md:text-lg rounded-2xl shadow-2xl hover:shadow-3xl transform hover:scale-[1.02] transition-all duration-300 border-0 group" 
                        disabled={isLoading}
                      >
                        <div className="absolute inset-0 bg-white/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        {isLoading ? (
                          <>
                            <Loader2 className="w-5 h-5 md:w-6 md:h-6 mr-3 animate-spin relative z-10" />
                            <span className="text-sm md:text-base relative z-10">Analyzing Your Farm Data...</span>
                          </>
                        ) : (
                          <>
                            <TrendingUp className="w-5 h-5 md:w-6 md:h-6 mr-3 relative z-10" />
                            <span className="text-sm md:text-base relative z-10">Get AI Prediction</span>
                          </>
                        )}
                      </Button>
                    </div>
                    <div className="text-center mt-4">
                      <p className="text-xs text-gray-500 flex items-center justify-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        Powered by advanced machine learning algorithms
                      </p>
                    </div>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Results Section */}
          <div className="xl:col-span-3 space-y-4 md:space-y-6">
            {!results && !isLoading && (
              <Card className="shadow-2xl border-0 bg-gradient-to-br from-gray-50 to-white backdrop-blur-md">
                <CardContent className="flex flex-col items-center justify-center py-16">
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-500 rounded-full blur-xl opacity-30"></div>
                    <div className="relative p-6 bg-white rounded-full shadow-lg">
                      <Activity className="w-16 h-16 text-gray-400" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-700 mb-3">
                    Ready for Analysis
                  </h3>
                  <p className="text-gray-500 text-center max-w-md leading-relaxed">
                    Fill in your farm details to get AI-powered predictions and personalized recommendations for optimal yields
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-sm text-gray-400">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span>Waiting for farm data...</span>
                  </div>
                </CardContent>
              </Card>
            )}

            {isLoading && (
              <Card className="shadow-2xl border-0 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 backdrop-blur-md overflow-hidden">
                <CardContent className="flex flex-col items-center justify-center py-16 relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 via-blue-500 to-purple-600">
                    <div className="h-full bg-white/50 animate-pulse"></div>
                  </div>
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 rounded-full blur-xl opacity-40 animate-pulse"></div>
                    <div className="relative p-6 bg-white rounded-full shadow-xl">
                      <Loader2 className="w-16 h-16 text-green-600 animate-spin" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-700 mb-3">
                    Processing Your Data
                  </h3>
                  <p className="text-gray-600 text-center max-w-md leading-relaxed mb-4">
                    Our advanced AI model is analyzing your farm conditions and generating personalized insights...
                  </p>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2 text-green-600">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></div>
                      <span>Weather Analysis</span>
                    </div>
                    <div className="flex items-center gap-2 text-blue-600">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <span>Soil Assessment</span>
                    </div>
                    <div className="flex items-center gap-2 text-purple-600">
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                      <span>ML Prediction</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {results && (
              <div className="space-y-8">
                {/* Main Prediction Card */}
                <Card className="shadow-2xl border-0 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 backdrop-blur-md overflow-hidden">
                  <CardHeader className="bg-gradient-to-r from-[#0c5649] via-[#1a6b5c] to-[#2d7a6e] text-white relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/10"></div>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
                    <div className="relative">
                      <CardTitle className="flex items-center gap-3 text-white text-2xl mb-2">
                        <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                          <TrendingUp className="w-8 h-8" />
                        </div>
                        Prediction Results
                      </CardTitle>
                      <p className="text-green-100 text-lg">AI-powered yield forecast for your farm</p>
                    </div>
                  </CardHeader>
                  <CardContent className="p-8">
                    <div className="text-center mb-8">
                      <div className="mb-6">
                        <div className="inline-flex items-baseline gap-2">
                          <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-[#0c5649] via-green-600 to-emerald-600 bg-clip-text text-transparent">
                            {results.predictedYield.toFixed(1)}
                          </span>
                          <span className="text-lg md:text-2xl text-gray-600 font-medium">quintals/hectare</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <p className="text-lg md:text-xl text-gray-700 font-medium">
                          Expected yield for your {farmerData.cropType} crop in {farmerData.state}
                        </p>
                        <div className="flex flex-wrap justify-center gap-2 md:gap-3">
                          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                            <CheckCircle className="w-4 h-4 mr-2" />
                            AI Confidence: {(results.confidence * 100).toFixed(1)}%
                          </div>
                          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                            <Activity className="w-4 h-4 mr-2" />
                            Gradient Boosting Model
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Analytics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
                  {/* Soil Health Card */}
                  <Card className="shadow-xl border-0 bg-white/95 backdrop-blur-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                    <CardHeader className="bg-gradient-to-r from-orange-500 via-orange-600 to-red-500 text-white rounded-t-lg relative overflow-hidden">
                      <div className="absolute inset-0 bg-black/10"></div>
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                      <CardTitle className="flex items-center gap-3 text-white relative z-10">
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                          <Activity className="w-5 h-5" />
                        </div>
                        Soil Health Analysis
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      {isMounted && (
                        <SoilHealthMeter 
                          ph={results.soilData.ph}
                          nitrogen={results.soilData.nitrogen}
                          phosphorus={results.soilData.phosphorus}
                          potassium={results.soilData.potassium}
                        />
                      )}
                      <div className="mt-6 space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-sm font-medium text-gray-700">pH Level</span>
                          <Badge className={`${getSoilHealthColor(results.soilData.ph, 'ph')} text-white`}>
                            {results.soilData.ph.toFixed(1)}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-sm font-medium text-gray-700">Nitrogen</span>
                          <Badge className={`${getSoilHealthColor(results.soilData.nitrogen, 'nutrient')} text-white`}>
                            {results.soilData.nitrogen.toFixed(0)} kg/ha
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-sm font-medium text-gray-700">Phosphorus</span>
                          <Badge className={`${getSoilHealthColor(results.soilData.phosphorus, 'nutrient')} text-white`}>
                            {results.soilData.phosphorus.toFixed(0)} kg/ha
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-sm font-medium text-gray-700">Potassium</span>
                          <Badge className={`${getSoilHealthColor(results.soilData.potassium, 'nutrient')} text-white`}>
                            {results.soilData.potassium.toFixed(0)} kg/ha
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Weather Card */}
                  <Card className="shadow-xl border-0 bg-white/95 backdrop-blur-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                    <CardHeader className="bg-gradient-to-r from-blue-500 via-blue-600 to-cyan-500 text-white rounded-t-lg relative overflow-hidden">
                      <div className="absolute inset-0 bg-black/10"></div>
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                      <CardTitle className="flex items-center gap-3 text-white relative z-10">
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                          <CloudRain className="w-5 h-5" />
                        </div>
                        Weather Analysis
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      {isMounted && (
                        <WeatherForecastChart 
                          temperature={results.weatherData.temperature}
                          rainfall={results.weatherData.rainfall}
                          humidity={results.weatherData.humidity}
                          windSpeed={results.weatherData.windSpeed}
                          nextRainDays={results.weatherData.nextRainDays}
                        />
                      )}
                    </CardContent>
                  </Card>

                  {/* Regional Comparison */}
                  <Card className="shadow-xl border-0 bg-white/95 backdrop-blur-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                    <CardHeader className="bg-gradient-to-r from-purple-500 via-purple-600 to-pink-500 text-white rounded-t-lg relative overflow-hidden">
                      <div className="absolute inset-0 bg-black/10"></div>
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                      <CardTitle className="flex items-center gap-3 text-white relative z-10">
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                          <BarChart3 className="w-5 h-5" />
                        </div>
                        Regional Comparison
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="mb-6 grid grid-cols-1 gap-4">
                        <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-700">Your Prediction</span>
                            <span className="text-lg font-bold text-purple-600">{results.predictedYield.toFixed(1)} q/ha</span>
                          </div>
                        </div>
                        <div className="p-4 bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg border border-gray-100">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-700">Regional Average</span>
                            <span className="text-lg font-bold text-gray-600">{results.regionalAverage.toFixed(1)} q/ha</span>
                          </div>
                        </div>
                      </div>
                      {isMounted && (
                        <ComparisonChart 
                          userValue={results.predictedYield}
                          regionalValue={results.regionalAverage}
                          label="Crop Yield Comparison"
                          unit=" q/ha"
                        />
                      )}
                    </CardContent>
                  </Card>

                  {/* AI Recommendations */}
                  <Card className="shadow-xl border-0 bg-white/95 backdrop-blur-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 md:col-span-2 xl:col-span-1">
                    <CardHeader className="bg-gradient-to-r from-green-500 via-green-600 to-teal-500 text-white rounded-t-lg relative overflow-hidden">
                      <div className="absolute inset-0 bg-black/10"></div>
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                      <CardTitle className="flex items-center gap-3 text-white relative z-10">
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                          <Lightbulb className="w-5 h-5" />
                        </div>
                        AI Recommendations
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="space-y-3">
                        {results.recommendations.map((recommendation, index) => (
                          <div key={index} className="flex items-start gap-3 p-4 bg-green-50 rounded-xl border border-green-100">
                            <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-green-800 leading-relaxed">{recommendation}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Future Features */}
                <Card className="shadow-xl border-2 border-dashed border-gray-300 bg-gray-50/50">
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <div className="p-4 bg-gray-100 rounded-full mb-4">
                      <Info className="w-12 h-12 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-600 mb-3">
                      Coming Soon
                    </h3>
                    <p className="text-gray-500 text-center max-w-md leading-relaxed">
                      Interactive crop monitoring tools, satellite imagery analysis, market price predictions, and real-time weather alerts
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