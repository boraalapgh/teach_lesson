"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { NavigationControls } from "@/components/ui"

interface ExampleWithNavigationProps {
  className?: string
  onComplete?: () => void
}

export function ExampleWithNavigation({ className, onComplete }: ExampleWithNavigationProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [direction, setDirection] = useState(0)
  const totalSteps = 4

  const handleNext = () => {
    setDirection(1)
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    setDirection(-1)
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleComplete = () => {
    onComplete?.()
  }

  const getStepContent = () => {
    switch (currentStep) {
      case 1:
        return {
          title: "Step 1: Introduction",
          content: "This is the first step of the exercise. Here you'll learn the basics.",
          color: "bg-blue-500"
        }
      case 2:
        return {
          title: "Step 2: Analysis",
          content: "Now we'll analyze the situation and understand the key concepts.",
          color: "bg-green-500"
        }
      case 3:
        return {
          title: "Step 3: Practice",
          content: "Time to practice what you've learned with real examples.",
          color: "bg-purple-500"
        }
      case 4:
        return {
          title: "Step 4: Review",
          content: "Let's review what we've covered and summarize the key takeaways.",
          color: "bg-orange-500"
        }
      default:
        return {
          title: "Unknown Step",
          content: "This step doesn't exist.",
          color: "bg-gray-500"
        }
    }
  }

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0
    })
  }

  const stepContent = getStepContent()

  return (
    <div className={`size-full min-h-[843px] bg-primary-dark flex flex-col flex-1 gap-8 items-start justify-start px-6 py-28 relative ${className}`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-600" />
      </div>

      {/* Content Container */}
      <div className="flex flex-col gap-8 items-start justify-start relative z-10 w-full">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentStep}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            className="backdrop-blur-6 bg-white/95 flex flex-col gap-6 items-start justify-start p-8 rounded-2xl w-full"
          >
            {/* Step Indicator */}
            <div className={`w-12 h-12 ${stepContent.color} rounded-full flex items-center justify-center text-white font-bold text-lg`}>
              {currentStep}
            </div>

            {/* Content */}
            <div className="space-y-4">
              <motion.h2 
                className="text-2xl font-bold text-default"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                {stepContent.title}
              </motion.h2>
              
              <motion.p 
                className="text-default leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
              >
                {stepContent.content}
              </motion.p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <NavigationControls
        currentStep={currentStep}
        totalSteps={totalSteps}
        onPrevious={currentStep > 1 ? handlePrevious : undefined}
        onNext={currentStep < totalSteps ? handleNext : undefined}
        onComplete={currentStep === totalSteps ? handleComplete : undefined}
        isNextDisabled={false}
        isPreviousDisabled={currentStep === 1}
        nextButtonText="Continue"
        completeButtonText="Finish"
      />
    </div>
  )
} 