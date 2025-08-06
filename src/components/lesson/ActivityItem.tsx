"use client"

import { Button, Badge } from '@/components/ui'
import { Check, ArrowRight, Lock, BookOpen, MessageCircle, Target, LucideIcon } from 'lucide-react'
interface ActivityItemProps {
  title: string
  description: string
  estimatedTimeText: string
  status: string
  actionButton: {
    text: string
    state: string
    icon: string
  }
  onClick?: () => void
  type: string
}

const iconMap = {
  'book-open': BookOpen,
  'message-circle': MessageCircle,
  'target': Target,
  'check': Check,
  'arrow-right': ArrowRight,
  'lock': Lock
}

const typeConfig: Record<string, { icon: LucideIcon; color: string; bg: string }> = {
  quick_dive: {
    icon: BookOpen,
    color: 'text-blue-600',
    bg: 'bg-blue-50'
  },
  daily_dilemma: {
    icon: MessageCircle,
    color: 'text-orange-600',
    bg: 'bg-orange-50'
  },
  in_practice: {
    icon: Target,
    color: 'text-green-600',
    bg: 'bg-green-50'
  }
}

export function ActivityItem({
  title,
  description,
  estimatedTimeText,
  status,
  actionButton,
  onClick,
  type
}: ActivityItemProps) {
  const config = typeConfig[type] || typeConfig.quick_dive
  const TypeIcon = config.icon
  const ActionIcon = iconMap[actionButton.icon as keyof typeof iconMap] || ArrowRight
  
  const isCompleted = status === 'completed'
  const isCurrent = status === 'current'
  const isLocked = status === 'locked'
  
  return (
    <div 
      className={`
        group relative p-6 rounded-xl border-2 transition-all duration-200
        ${isCompleted ? 'border-green-200 bg-green-50/50' : ''}
        ${isCurrent ? 'border-purple-200 bg-purple-50/50 ring-2 ring-purple-100' : ''}
        ${isLocked ? 'border-gray-200 bg-gray-50/50' : ''}
        ${!isCompleted && !isCurrent && !isLocked ? 'border-gray-200 bg-white hover:border-gray-300' : ''}
        ${onClick && !isLocked ? 'cursor-pointer' : ''}
      `}
      onClick={onClick && !isLocked ? onClick : undefined}
    >
      {/* Status Indicator */}
      <div className="absolute -top-3 -right-3">
        {isCompleted && (
          <div className="h-6 w-6 rounded-full bg-green-500 flex items-center justify-center">
            <Check className="w-4 h-4 text-white" />
          </div>
        )}
        {isCurrent && (
          <div className="h-6 w-6 rounded-full bg-purple-500 flex items-center justify-center">
            <ArrowRight className="w-4 h-4 text-white" />
          </div>
        )}
        {isLocked && (
          <div className="h-6 w-6 rounded-full bg-gray-400 flex items-center justify-center">
            <Lock className="w-3 h-3 text-white" />
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className={`
          flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center
          ${isCompleted ? 'bg-green-100' : config.bg}
        `}>
          <TypeIcon className={`
            w-6 h-6 
            ${isCompleted ? 'text-green-600' : config.color}
            ${isLocked ? 'text-gray-400' : ''}
          `} />
        </div>
        
        {/* Text Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h3 className={`
              font-semibold text-lg
              ${isLocked ? 'text-gray-500' : 'text-gray-900'}
            `}>
              {title}
            </h3>
            <Badge 
              variant="secondary"
              className={`
                ml-2 flex-shrink-0
                ${isLocked ? 'bg-gray-100 text-gray-500' : 'bg-gray-100 text-gray-600'}
              `}
            >
              {estimatedTimeText}
            </Badge>
          </div>
          
          <p className={`
            text-sm leading-relaxed mb-4
            ${isLocked ? 'text-gray-400' : 'text-gray-600'}
          `}>
            {description}
          </p>
          
          {/* Action Button */}
          <Button
            variant={isCompleted ? "outline" : isCurrent ? "default" : "outline"}
            size="sm"
            className={`
              min-h-[44px] px-4 font-medium
              ${isCompleted ? 'border-green-200 text-green-700 hover:bg-green-50' : ''}
              ${isCurrent ? 'bg-purple-600 hover:bg-purple-700 text-white' : ''}
              ${isLocked ? 'border-gray-200 text-gray-500 cursor-not-allowed hover:bg-gray-50' : ''}
            `}
            disabled={isLocked}
            onClick={onClick && !isLocked ? onClick : undefined}
          >
            <ActionIcon className="w-4 h-4 mr-2" />
            {actionButton.text}
          </Button>
        </div>
      </div>
    </div>
  )
}