import React from 'react'

interface ChartBarProps {
  label: string
  value: number
  maxValue: number
  color: string
  unit?: string
}

export function ChartBar({ label, value, maxValue, color, unit = '' }: ChartBarProps) {
  const percentage = Math.min((value / maxValue) * 100, 100)
  
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-sm font-bold px-3 py-1 rounded-full text-white" style={{ backgroundColor: color }}>
          {value.toFixed(1)}{unit}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-4 shadow-inner">
        <div 
          className="h-4 rounded-full transition-all duration-1000 ease-out shadow-sm" 
          style={{ 
            backgroundColor: color,
            width: `${percentage}%`,
            background: `linear-gradient(90deg, ${color} 0%, ${color}cc 100%)`
          }}
        />
      </div>
      <div className="flex justify-between text-xs text-gray-500">
        <span>0{unit}</span>
        <span>{maxValue.toFixed(1)}{unit}</span>
      </div>
    </div>
  )
}

interface ComparisonChartProps {
  userValue: number
  regionalValue: number
  label: string
  unit: string
  maxValue?: number
}

export function ComparisonChart({ 
  userValue, 
  regionalValue, 
  label, 
  unit, 
  maxValue = Math.max(userValue, regionalValue) * 1.2 
}: ComparisonChartProps) {
  const isUserBetter = userValue > regionalValue
  const difference = Math.abs(userValue - regionalValue)
  const percentageDiff = ((difference / regionalValue) * 100).toFixed(1)
  
  return (
    <div className="space-y-6">
      <div className="text-center mb-4">
        <h4 className="font-semibold text-gray-800 text-lg">{label}</h4>
        <p className="text-sm text-gray-600 mt-1">
          Your prediction is{' '}
          <span className={`font-semibold ${isUserBetter ? 'text-green-600' : 'text-red-600'}`}>
            {percentageDiff}% {isUserBetter ? 'higher' : 'lower'}
          </span>{' '}
          than regional average
        </p>
      </div>
      
      <div className="space-y-4">
        <ChartBar
          label="Your Prediction"
          value={userValue}
          maxValue={maxValue}
          color="#0c5649"
          unit={unit}
        />
        <ChartBar
          label="Regional Average"
          value={regionalValue}
          maxValue={maxValue}
          color="#94a3b8"
          unit={unit}
        />
      </div>
      
      <div className="bg-gray-50 rounded-lg p-4 mt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Performance vs Region:</span>
          <span className={`font-semibold ${isUserBetter ? 'text-green-600' : 'text-red-600'}`}>
            {isUserBetter ? '+' : '-'}{difference.toFixed(1)}{unit}
          </span>
        </div>
      </div>
    </div>
  )
}

interface SoilHealthMeterProps {
  ph: number
  nitrogen: number
  phosphorus: number
  potassium: number
}

export function SoilHealthMeter({ ph, nitrogen, phosphorus, potassium }: SoilHealthMeterProps) {
  const getHealthScore = () => {
    let score = 0
    
    // pH score (optimal: 6.0-7.5)
    if (ph >= 6.0 && ph <= 7.5) score += 25
    else if (ph >= 5.5 && ph <= 8.0) score += 15
    else score += 5
    
    // Nitrogen score (optimal: >200)
    if (nitrogen >= 200) score += 25
    else if (nitrogen >= 150) score += 15
    else score += 5
    
    // Phosphorus score (optimal: >30)
    if (phosphorus >= 30) score += 25
    else if (phosphorus >= 20) score += 15
    else score += 5
    
    // Potassium score (optimal: >180)
    if (potassium >= 180) score += 25
    else if (potassium >= 120) score += 15
    else score += 5
    
    return score
  }
  
  const healthScore = getHealthScore()
  const getHealthColor = () => {
    if (healthScore >= 80) return "#10b981" // Green
    if (healthScore >= 60) return "#f59e0b" // Yellow
    return "#ef4444" // Red
  }
  
  const getHealthLabel = () => {
    if (healthScore >= 80) return "Excellent"
    if (healthScore >= 60) return "Good"
    return "Needs Attention"
  }
  
  return (
    <div className="space-y-4">
      <div className="text-center">
        <div className="text-3xl font-bold mb-2" style={{ color: getHealthColor() }}>
          {healthScore}%
        </div>
        <div className="text-sm text-gray-600">{getHealthLabel()}</div>
      </div>
      
      <div className="w-full bg-gray-200 rounded-full h-4">
        <div 
          className="h-4 rounded-full transition-all duration-1000 ease-out" 
          style={{ 
            backgroundColor: getHealthColor(),
            width: `${healthScore}%`
          }}
        />
      </div>
      
      <div className="text-xs text-center text-gray-500">
        Overall Soil Health Score
      </div>
    </div>
  )
}