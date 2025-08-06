"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { BackButton, NavigationControls } from "@/components/ui"

export interface DilemmaStoryProps {
  data: {
    id: string
    title: string
    expert: {
      name: string
      avatar: string
      title: string
      experienceText: string
      quote: string
    }
    anecdote: {
      content: string
      illustration: string
    }
    dilemma: {
      content: string
      situation: string
      illustration: string
    }
    choices: {
      optionA: {
        title: string
        description: string
        consequence: string
      }
      optionB: {
        title: string
        description: string
        consequence: string
      }
    }
    outcome: string
  }
  onComplete?: (selectedChoice: 'A' | 'B') => void
  onBack?: string
  className?: string
}

type Screen = 'anecdote' | 'dilemma' | 'choices' | 'outcome'

export function DilemmaStory({ data, onComplete, onBack, className }: DilemmaStoryProps) {
  const [currentScreen, setCurrentScreen] = useState<Screen>('anecdote')
  const [selectedChoice, setSelectedChoice] = useState<'A' | 'B' | null>(null)
  const [isCompleted, setIsCompleted] = useState(false)
  const [direction, setDirection] = useState(0)

  const screens: Screen[] = ['anecdote', 'dilemma', 'choices', 'outcome']
  const currentIndex = screens.indexOf(currentScreen)
  const currentStep = currentIndex + 1
  const totalSteps = screens.length

  const handleNext = () => {
    setDirection(1)
    const nextIndex = currentIndex + 1
    if (nextIndex < screens.length) {
      setCurrentScreen(screens[nextIndex])
    }
  }

  const handlePrevious = () => {
    setDirection(-1)
    const prevIndex = currentIndex - 1
    if (prevIndex >= 0) {
      setCurrentScreen(screens[prevIndex])
    }
  }

  const handleChoiceSelect = (choice: 'A' | 'B') => {
    setSelectedChoice(choice)
    setDirection(1)
    setTimeout(() => {
      setCurrentScreen('outcome')
      setIsCompleted(true)
      onComplete?.(choice)
    }, 500)
  }

  const getCurrentContent = () => {
    switch (currentScreen) {
      case 'anecdote':
        return data.anecdote.content
      case 'dilemma':
        return data.dilemma.content
      case 'choices':
        return "What would you do in this situation?"
      case 'outcome':
        return selectedChoice === 'A' ? data.choices.optionA.consequence : data.choices.optionB.consequence
      default:
        return ""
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

  return (
    <div className={`size-full min-h-[843px] bg-primary-dark flex flex-col flex-1 gap-8 items-start justify-start px-6 py-28  `}>
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage: `url('${data.anecdote.illustration}')`,
          backgroundSize: '378.93% 100%',
          backgroundPosition: '0.57% 0%',
          backgroundRepeat: 'no-repeat'
        }}
      />

      {/* Back Button */}
      <BackButton href={onBack} />
      
      {/* Avatar Container */}
      <div className="flex flex-col gap-8 items-start justify-start relative z-10">
        {/* Avatar */}
        <motion.div 
          className="size-20 rounded-full relative shrink-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${data.expert.avatar}')` }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="absolute inset-0 border-6 border-border-invert rounded-full pointer-events-none" />
        </motion.div>
        
        {/* Content Container with Glassmorphism */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentScreen}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            className="backdrop-blur-6 bg-white/95 flex flex-col gap-4 items-center justify-center p-6 rounded-2xl shrink-0 relative"
          >
            {/* Speech Bubble Arrow */}
            <div className="absolute size-6 left-8 -top-3 bg-white/95 transform rotate-45" />
            
            {/* Content */}
            <div className="min-w-full relative shrink-0 text-default text-left">
              <motion.p 
                className="block"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                {getCurrentContent()}
              </motion.p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      
      {/* Bottom Navigation */}
      <NavigationControls
        currentStep={currentStep}
        totalSteps={totalSteps}
        onPrevious={currentIndex > 0 ? handlePrevious : undefined}
        onNext={handleNext}
        onComplete={onComplete ? () => onComplete(selectedChoice || 'A') : undefined}
        isNextDisabled={currentIndex === screens.length - 1 || (currentScreen === 'choices' && !selectedChoice)}
        isPreviousDisabled={currentIndex === 0}
      />
    </div>
  )
}