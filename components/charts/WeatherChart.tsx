import React from 'react'
import { CloudRain, Thermometer, Droplets, Wind } from 'lucide-react'

interface WeatherMetric {
  label: string
  value: number
  unit: string
  icon: React.ReactNode
  color: string
  optimal?: { min: number; max: number }
}

interface WeatherForecastChartProps {
  temperature: number
  rainfall: number
  humidity: number
  windSpeed: number
  nextRainDays: number
}

export function WeatherForecastChart({ 
  temperature, 
  rainfall, 
  humidity, 
  windSpeed, 
  nextRainDays 
}: WeatherForecastChartProps) {
  const metrics: WeatherMetric[] = [
    {
      label: 'Temperature',
      value: temperature,
      unit: '°C',
      icon: <Thermometer className="w-5 h-5" />,
      color: '#ef4444',
      optimal: { min: 20, max: 35 }
    },
    {
      label: 'Annual Rainfall',
      value: rainfall,
      unit: 'mm',
      icon: <CloudRain className="w-5 h-5" />,
      color: '#3b82f6',
      optimal: { min: 600, max: 1200 }
    },
    {
      label: 'Humidity',
      value: humidity,
      unit: '%',
      icon: <Droplets className="w-5 h-5" />,
      color: '#06b6d4',
      optimal: { min: 60, max: 80 }
    },
    {
      label: 'Wind Speed',
      value: windSpeed,
      unit: 'km/h',
      icon: <Wind className="w-5 h-5" />,
      color: '#6b7280',
      optimal: { min: 5, max: 15 }
    }
  ]

  const getStatusColor = (value: number, optimal?: { min: number; max: number }) => {
    if (!optimal) return '#6b7280'
    
    if (value >= optimal.min && value <= optimal.max) {
      return '#10b981' // Green - optimal
    } else if (value >= optimal.min * 0.8 && value <= optimal.max * 1.2) {
      return '#f59e0b' // Yellow - acceptable
    } else {
      return '#ef4444' // Red - not optimal
    }
  }

  return (
    <div className="space-y-6">
      {/* Weather Metrics Grid */}
      <div className="grid grid-cols-2 gap-4">
        {metrics.map((metric, index) => (
          <div key={metric.label} className="space-y-2">
            <div className="flex items-center gap-2">
              <div style={{ color: metric.color }}>
                {metric.icon}
              </div>
              <span className="text-sm font-medium text-gray-700">
                {metric.label}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span 
                className="text-lg font-bold"
                style={{ color: getStatusColor(metric.value, metric.optimal) }}
              >
                {metric.value.toFixed(1)}{metric.unit}
              </span>
              
              {/* Status indicator */}
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: getStatusColor(metric.value, metric.optimal) }}
                title={
                  metric.optimal 
                    ? `Optimal range: ${metric.optimal.min}-${metric.optimal.max}${metric.unit}`
                    : 'Current value'
                }
              />
            </div>
            
            {/* Mini progress bar */}
            {metric.optimal && (
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="h-2 rounded-full transition-all duration-500"
                  style={{ 
                    backgroundColor: getStatusColor(metric.value, metric.optimal),
                    width: `${Math.min((metric.value / (metric.optimal.max * 1.2)) * 100, 100)}%`
                  }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Rain Forecast */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex items-center gap-3">
          <CloudRain className="w-6 h-6 text-blue-600" />
          <div>
            <div className="font-medium text-blue-900">
              Next Rain Expected
            </div>
            <div className="text-sm text-blue-700">
              {nextRainDays === 0 ? 'Today' : 
               nextRainDays === 1 ? 'Tomorrow' : 
               `In ${nextRainDays} days`}
            </div>
          </div>
        </div>
      </div>

      {/* Weather Summary */}
      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <div className="text-sm text-gray-600">
          <strong>Weather Summary:</strong> {getWeatherSummary(temperature, rainfall, humidity)}
        </div>
      </div>
    </div>
  )
}

function getWeatherSummary(temperature: number, rainfall: number, humidity: number): string {
  const conditions = []

  if (temperature >= 20 && temperature <= 35) {
    conditions.push("optimal temperature")
  } else if (temperature < 20) {
    conditions.push("cooler than ideal")
  } else {
    conditions.push("warmer than ideal")
  }

  if (rainfall >= 600 && rainfall <= 1200) {
    conditions.push("adequate rainfall")
  } else if (rainfall < 600) {
    conditions.push("low rainfall")
  } else {
    conditions.push("high rainfall")
  }

  if (humidity >= 60 && humidity <= 80) {
    conditions.push("good humidity levels")
  } else if (humidity < 60) {
    conditions.push("low humidity")
  } else {
    conditions.push("high humidity")
  }

  return conditions.join(", ") + "."
}