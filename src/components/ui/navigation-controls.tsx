"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { motion } from "framer-motion"

interface NavigationControlsProps {
  currentStep: number
  totalSteps: number
  onPrevious?: () => void
  onNext?: () => void
  onComplete?: () => void
  isNextDisabled?: boolean
  isPreviousDisabled?: boolean
  showPagination?: boolean
  className?: string
  nextButtonText?: string
  completeButtonText?: string
}

export function NavigationControls({
  currentStep,
  totalSteps,
  onPrevious,
  onNext,
  onComplete,
  isNextDisabled = false,
  isPreviousDisabled = false,
  showPagination = true,
  className = "",
  nextButtonText = "Next",
  completeButtonText = "Complete"
}: NavigationControlsProps) {
  const isLastStep = currentStep === totalSteps
  const isFirstStep = currentStep === 1

  return (
    <motion.div 
      className={`flex items-center justify-between w-full absolute bottom-6 left-0 right-0 px-6 z-20 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Left Arrow */}
      <div className="flex flex-row  items-center justify-start size-16">
        {!isFirstStep && onPrevious && (
          <motion.button
            onClick={onPrevious}
            disabled={isPreviousDisabled}
            className="bg-white flex flex-row items-center justify-center overflow-clip p-xs rounded-full shadow-lg size-16 disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronLeft className="w-10 h-10 text-default" />
          </motion.button>
        )}
      </div>
      
      {/* Pagination */}
      {showPagination && (
        <motion.div 
          className="backdrop-blur-10 bg-black/15 flex flex-col  items-center justify-center px-6 py-2 rounded-full shrink-0"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <motion.p 
            className="text-invert text-center tracking-widest"
            key={currentStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {currentStep}/{totalSteps}
          </motion.p>
        </motion.div>
      )}
      
      {/* Right Arrow/Complete Button */}
      <div className="flex flex-row  items-center justify-start relative shrink-0">
        <motion.button
          onClick={isLastStep ? onComplete : onNext}
          disabled={isNextDisabled}
          className="bg-white flex flex-row  items-center justify-center overflow-clip  rounded-full shadow-lg size-16 disabled:opacity-50 disabled:cursor-not-allowed"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          {isLastStep ? (
            <motion.span 
              className="text-sm font-medium text-default"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {completeButtonText}
            </motion.span>
          ) : (
            <ChevronRight className="w-10 h-10 text-default" />
          )}
        </motion.button>
      </div>
    </motion.div>
  )
} 