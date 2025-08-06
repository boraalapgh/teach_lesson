"use client"

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { CheckCircle, BookOpen } from 'lucide-react'

interface SummarySectionProps {
  section: {
    id: string
    type: string
    title: string
    takeaways: string[]
  } & Record<string, any>
}

export function SummarySection({ section }: SummarySectionProps) {
  return (
    <Card className="border border-border shadow-sm bg-gradient-to-br from-green-50/50 to-emerald-50/50 dark:from-green-950/20 dark:to-emerald-950/20">
      <CardContent className="p-6 sm:p-8">
        <div className="space-y-6">
          {/* Section Header */}
          <div className="text-center sm:text-left">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  {section.title}
                </h2>
                <Badge className="bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200 border-green-300 dark:border-green-700">
                  Summary
                </Badge>
              </div>
            </div>
            <p className="text-base text-muted-foreground ml-13">
              Here are the essential points to remember from this lesson
            </p>
          </div>

          <Separator className="my-6" />

          {/* Takeaways List */}
          <div className="ml-13 space-y-4">
            {section.takeaways.map((takeaway, index) => (
              <div 
                key={`takeaway-${index}`}
                className="flex items-start gap-4 p-4 bg-white dark:bg-gray-900/50 rounded-lg border border-green-200 dark:border-green-800/50 hover:shadow-sm transition-shadow"
              >
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge variant="outline" className="text-xs font-medium text-green-700 dark:text-green-300">
                      {index + 1}
                    </Badge>
                  </div>
                  <p className="text-base text-foreground leading-relaxed">
                    {takeaway}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Message */}
          <div className="mt-8 p-6 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-lg border border-green-200 dark:border-green-800">
            <div className="text-center">
              <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400 mx-auto mb-3" />
              <p className="text-base font-medium text-green-900 dark:text-green-100 mb-2">
                Great work! You've completed the core concepts.
              </p>
              <p className="text-sm text-green-700 dark:text-green-300">
                Ready to put these skills into practice? Let's move to the next activity.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}