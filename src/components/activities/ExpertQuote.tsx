"use client"

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Quote } from 'lucide-react'

interface ExpertQuoteProps {
  section: {
    id: string
    type: string
    quote: string
    author: string
    title?: string
    insight?: string
    avatar?: string
  } & Record<string, any>
}

export function ExpertQuote({ section }: ExpertQuoteProps) {
  // Generate initials from author name
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0).toUpperCase())
      .join('')
      .substring(0, 2)
  }

  return (
    <Card className="border-none shadow-none bg-transparent">
      <CardContent className="p-0">
        <div className="bg-purple-50 dark:bg-purple-950/20 rounded-lg p-6 sm:p-8 relative">
          {/* Quote Icon */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
            <Quote className="w-8 h-8 text-purple-300 dark:text-purple-600" />
          </div>

          <div className="space-y-6">
            {/* Quote Text */}
            <div className="pr-12">
              <blockquote className="text-lg sm:text-xl font-medium text-purple-900 dark:text-purple-100 leading-relaxed italic">
                "{section.quote}"
              </blockquote>
            </div>

            {/* Author Info */}
            <div className="flex items-center gap-4">
              <Avatar className="w-12 h-12 border-2 border-purple-200 dark:border-purple-700">
                {section.avatar ? (
                  <AvatarImage 
                    src={section.avatar} 
                    alt={section.author}
                    className="object-cover"
                  />
                ) : null}
                <AvatarFallback className="bg-purple-200 dark:bg-purple-800 text-purple-800 dark:text-purple-200 font-semibold">
                  {getInitials(section.author)}
                </AvatarFallback>
              </Avatar>
              
              <div>
                <p className="font-semibold text-purple-900 dark:text-purple-100">
                  {section.author}
                </p>
                {section.title && (
                  <p className="text-sm text-purple-700 dark:text-purple-300">
                    {section.title}
                  </p>
                )}
              </div>
            </div>

            {/* Additional Insight */}
            {section.insight && (
              <div className="pt-4 border-t border-purple-200 dark:border-purple-800">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
                  </div>
                  <p className="text-sm text-purple-800 dark:text-purple-200 leading-relaxed font-medium">
                    {section.insight}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}