"use client"

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle } from 'lucide-react'

interface IntroSectionProps {
  section: {
    id: string
    type: string
    title: string
    content: string
    highlights?: string[]
  } & Record<string, any>
}

export function IntroSection({ section }: IntroSectionProps) {
  return (
    <Card className="border-none shadow-none bg-transparent">
      <CardContent className="p-0">
        <div className="space-y-6">
          {/* Main Title */}
          <div className="text-center sm:text-left">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4">
              {section.title}
            </h2>
          </div>

          {/* Content */}
          <div className="prose prose-gray max-w-none">
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              {section.content}
            </p>
          </div>

          {/* Highlights */}
          {section.highlights && section.highlights.length > 0 && (
            <div className="mt-6">
              <div className="bg-blue-50 dark:bg-blue-950/20 rounded-lg p-4 sm:p-6">
                <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-3 uppercase tracking-wide">
                  Key Highlights
                </h3>
                <div className="space-y-3">
                  {section.highlights.map((highlight, index) => (
                    <div 
                      key={`highlight-${index}`}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                      <span className="text-sm sm:text-base text-blue-800 dark:text-blue-200 leading-relaxed">
                        {highlight}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}