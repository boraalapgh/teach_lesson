"use client"

import { Clock, User } from "lucide-react"

interface ExerciseHeaderProps {
  title: string
  subtitle?: string
  expert?: {
    name: string
    title?: string
    avatar?: string
  }
  estimatedTime?: string
  currentStep?: number
  totalSteps?: number
  className?: string
}

export function ExerciseHeader({
  title,
  subtitle,
  expert,
  estimatedTime,
  currentStep,
  totalSteps,
  className = ""
}: ExerciseHeaderProps) {
  return (
    <div className={`space-y-4 ${className}`}>
      {/* Progress Indicator */}
      {currentStep && totalSteps && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">
              Step {currentStep} of {totalSteps}
            </span>
          </div>
          {estimatedTime && (
            <span className="text-sm text-gray-500">
              {estimatedTime}
            </span>
          )}
        </div>
      )}
      
      {/* Title Section */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900 leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg text-gray-600 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      
      {/* Expert Info */}
      {expert && (
        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
          {expert.avatar && (
            <img
              src={expert.avatar}
              alt={expert.name}
              className="w-10 h-10 rounded-full object-cover"
            />
          )}
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-gray-500" />
              <span className="font-medium text-gray-900">
                {expert.name}
              </span>
            </div>
            {expert.title && (
              <p className="text-sm text-gray-600">
                {expert.title}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
} 