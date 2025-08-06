"use client"

import { CheckCircle, Circle, Clock } from "lucide-react"

export interface ProgressStep {
  id: string
  title: string
  status: 'completed' | 'current' | 'upcoming' | 'locked'
  estimatedTime?: string
}

interface ProgressIndicatorProps {
  steps: ProgressStep[]
  currentStepId?: string
  className?: string
  showTime?: boolean
}

export function ProgressIndicator({ 
  steps, 
  currentStepId, 
  className = "",
  showTime = true 
}: ProgressIndicatorProps) {
  const getStepIcon = (status: ProgressStep['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'current':
        return <Circle className="w-5 h-5 text-primary-default fill-current" />
      case 'upcoming':
        return <Circle className="w-5 h-5 text-gray-300" />
      case 'locked':
        return <Clock className="w-5 h-5 text-gray-400" />
      default:
        return <Circle className="w-5 h-5 text-gray-300" />
    }
  }

  const getStepStatus = (step: ProgressStep) => {
    if (currentStepId && step.id === currentStepId) {
      return 'current'
    }
    return step.status
  }

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {steps.map((step, index) => {
        const status = getStepStatus(step)
        const isLast = index === steps.length - 1
        
        return (
          <div key={step.id} className="flex items-center gap-3">
            {/* Step Icon */}
            <div className="flex-shrink-0">
              {getStepIcon(status)}
            </div>
            
            {/* Step Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className={`text-sm font-medium truncate ${
                  status === 'completed' ? 'text-green-700' :
                  status === 'current' ? 'text-primary-default' :
                  status === 'locked' ? 'text-gray-500' :
                  'text-gray-600'
                }`}>
                  {step.title}
                </h3>
                
                {showTime && step.estimatedTime && (
                  <span className="text-xs text-gray-500 ml-2">
                    {step.estimatedTime}
                  </span>
                )}
              </div>
            </div>
            
            {/* Connector Line */}
            {!isLast && (
              <div className="absolute left-2.5 top-8 w-px h-6 bg-gray-200" />
            )}
          </div>
        )
      })}
    </div>
  )
} 