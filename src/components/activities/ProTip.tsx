"use client"

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Lightbulb, Star } from 'lucide-react'

interface ProTipProps {
  section: {
    id: string
    type: string
    title: string
    content: string
    highlight?: string
    author?: string
  } & Record<string, any>
}

export function ProTip({ section }: ProTipProps) {
  return (
    <Card className="border-none shadow-none bg-transparent">
      <CardContent className="p-0">
        <div className="bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-950/20 dark:to-amber-950/20 rounded-lg p-6 sm:p-8 border border-yellow-200 dark:border-yellow-800 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
            <div className="w-full h-full bg-gradient-to-br from-yellow-300 to-amber-300 rounded-full transform translate-x-16 -translate-y-16" />
          </div>

          <div className="relative space-y-4">
            {/* Header */}
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/50 rounded-full flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge className="bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-200 border-yellow-300 dark:border-yellow-700">
                  <Star className="w-3 h-3 mr-1" />
                  Pro Tip
                </Badge>
                <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100">
                  {section.title}
                </h3>
              </div>
            </div>

            {/* Content */}
            <div className="ml-13 space-y-4">
              <p className="text-base text-yellow-800 dark:text-yellow-200 leading-relaxed">
                {section.content}
              </p>

              {/* Highlight */}
              {section.highlight && (
                <div className="bg-yellow-100 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-700 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                    </div>
                    <p className="text-sm font-medium text-yellow-900 dark:text-yellow-100 leading-relaxed">
                      {section.highlight}
                    </p>
                  </div>
                </div>
              )}

              {/* Author Attribution */}
              {section.author && (
                <div className="pt-3 border-t border-yellow-200 dark:border-yellow-800">
                  <p className="text-xs text-yellow-700 dark:text-yellow-300 font-medium uppercase tracking-wide">
                    — {section.author}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}