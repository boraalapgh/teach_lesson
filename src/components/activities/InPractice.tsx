"use client"

import React, { useState } from 'react'
import { CheckCircle, Clock, User, MessageCircle, ArrowRight } from 'lucide-react'
import { BackButton, NavigationControls } from '@/components/ui'

export interface PracticeStep {
  id: string
  title: string
  description: string
  image?: string
  order: number
}

export interface InPracticeProps {
  data: {
    id: string
    title: string
    description: string
    expert: {
      name: string
      avatar: string
      title: string
    }
    steps: PracticeStep[]
    instructions: string
    estimatedTime: string
  }
  onComplete?: () => void
  href?: string
  className?: string
}

export function InPractice({ data, onComplete, href, className }: InPracticeProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)

  const currentStep = data.steps[currentStepIndex]
  const totalSteps = data.steps.length

  const handleNext = () => {
    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex(currentStepIndex + 1)
    } else {
      setIsCompleted(true)
      onComplete?.()
    }
  }

  const handlePrevious = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1)
    }
  }

  if (isCompleted) {
    return (
      <div className={`size-full bg-surface-default flex flex-col gap-lg items-start justify-start px-md py-28 relative ${className || ''}`}>
        {/* Back Button */}
        <BackButton href={href} />
        
        {/* Completion Screen */}
        <div className="flex flex-col gap-lg items-center justify-center w-full h-full">
          <div className="bg-surface-primary-light rounded-2xl p-lg text-center max-w-md">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-md">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h2 className="font-jakarta font-bold text-heading-4 leading-heading-4 text-default mb-sm">
              Practice Complete!
            </h2>
            <p className="font-jakarta font-medium text-body-3 leading-body-3 text-medium">
              You've successfully completed all {totalSteps} practice steps. 
              Great job applying your active listening skills!
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`size-full bg-[#00a37b] flex flex-col gap-md items-start justify-start px-md py-20 relative ${className || ''}`}>
      {/* Back Button */}
      <BackButton href={href} />
      
      {/* Main Content */}
      <div className="flex flex-col gap-lg items-center justify-start w-full">
        {/* Image */}
        {currentStep.image && (
          <div 
            className="w-[105px] h-[109px] bg-cover bg-center bg-no-repeat shrink-0"
            style={{ backgroundImage: `url('${currentStep.image}')` }}
          />
        )}
        
        {/* Text Content */}
        <div className="flex flex-col gap-md items-start justify-start text-white text-left w-full">
          <h1 className="font-jakarta font-bold text-[22px] leading-[36px] w-full">
            {currentStep.title}
          </h1>
          <p className="font-jakarta font-medium text-[14px] leading-[24px] w-full">
            {currentStep.description}
          </p>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-md left-md w-[327px]">
        <NavigationControls
          currentStep={currentStepIndex + 1}
          totalSteps={totalSteps}
          onPrevious={currentStepIndex > 0 ? handlePrevious : undefined}
          onNext={handleNext}
          onComplete={onComplete}
          isNextDisabled={false}
          isPreviousDisabled={currentStepIndex === 0}
        />
      </div>
    </div>
  )
} 