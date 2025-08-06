"use client"

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Clock, MessageCircle, Target } from 'lucide-react'

interface NextActivity {
  title: string
  description: string
  estimatedTime: string
}

interface NextStepsProps {
  section: {
    id: string
    type: string
    title: string
    content: string
    nextActivity: NextActivity
  } & Record<string, any>
  lesson: {
    id: string
    title: string
  }
}

// Icon mapping for different activity types
const getActivityIcon = (title: string) => {
  const lowerTitle = title.toLowerCase()
  if (lowerTitle.includes('dilemma')) return MessageCircle
  if (lowerTitle.includes('practice')) return Target
  return ArrowRight
}

export function NextSteps({ section, lesson }: NextStepsProps) {
  const ActivityIcon = getActivityIcon(section.nextActivity.title)

  const handleContinue = () => {
    // This would typically navigate to the next activity
    // For now, we'll just log the action
    console.log(`Continuing to next activity: ${section.nextActivity.title}`)
    
    // In a real implementation, this might be:
    // router.push(`/lesson/${lesson.id}/activity/${nextActivityId}`)
  }

  return (
    <Card className="border border-border shadow-sm bg-gradient-to-br from-blue-50/50 to-indigo-50/50 dark:from-blue-950/20 dark:to-indigo-950/20">
      <CardContent className="p-6 sm:p-8">
        <div className="space-y-6">
          {/* Section Header */}
          <div className="text-center">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-3">
              {section.title}
            </h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              {section.content}
            </p>
          </div>

          {/* Next Activity Card */}
          <div className="bg-white dark:bg-gray-900/50 rounded-lg border border-blue-200 dark:border-blue-800/50 p-6 sm:p-8">
            <div className="space-y-6">
              {/* Activity Header */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center">
                    <ActivityIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge className="bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 border-blue-300 dark:border-blue-700">
                      Next Activity
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      <Clock className="w-3 h-3 mr-1" />
                      {section.nextActivity.estimatedTime}
                    </Badge>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3">
                    {section.nextActivity.title}
                  </h3>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    {section.nextActivity.description}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-4 border-t border-border">
                <div className="text-center sm:text-left">
                  <p className="text-sm text-muted-foreground">
                    Continue your learning journey
                  </p>
                </div>
                <Button 
                  onClick={handleContinue}
                  className="w-full sm:w-auto flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white"
                  size="lg"
                >
                  Continue to {section.nextActivity.title}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Progress Encouragement */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200 rounded-full text-sm font-medium">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              You're making great progress!
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}