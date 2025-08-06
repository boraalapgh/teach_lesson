"use client"

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { AlertTriangle, X, CheckCircle } from 'lucide-react'

interface Barrier {
  id: string
  title: string
  description: string
  solution: string
}

interface WarningSectionProps {
  section: {
    id: string
    type: string
    title: string
    subtitle?: string
    barriers: Barrier[]
  } & Record<string, any>
}

export function WarningSection({ section }: WarningSectionProps) {
  return (
    <Card className="border border-orange-200 dark:border-orange-800 shadow-sm">
      <CardContent className="p-6 sm:p-8">
        <div className="space-y-6">
          {/* Section Header */}
          <div className="text-center sm:text-left">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/50 rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                </div>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                {section.title}
              </h2>
            </div>
            {section.subtitle && (
              <p className="text-base text-muted-foreground ml-13">
                {section.subtitle}
              </p>
            )}
          </div>

          <Separator className="my-6" />

          {/* Barriers List */}
          <div className="space-y-6">
            {section.barriers.map((barrier, index) => (
              <div key={barrier.id} className="space-y-4">
                {/* Barrier Card */}
                <div className="bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800 rounded-lg p-6">
                  <div className="space-y-4">
                    {/* Barrier Header */}
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-1">
                        <X className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge variant="outline" className="border-orange-300 dark:border-orange-700 text-orange-800 dark:text-orange-200 text-xs">
                            Barrier {index + 1}
                          </Badge>
                          <h3 className="text-lg font-semibold text-orange-900 dark:text-orange-100">
                            {barrier.title}
                          </h3>
                        </div>
                        <p className="text-base text-orange-800 dark:text-orange-200 leading-relaxed">
                          {barrier.description}
                        </p>
                      </div>
                    </div>

                    {/* Solution */}
                    <div className="ml-9 pt-4 border-t border-orange-200 dark:border-orange-800">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-green-800 dark:text-green-200 mb-1">
                            Solution
                          </p>
                          <p className="text-sm text-green-700 dark:text-green-300 leading-relaxed">
                            {barrier.solution}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Separator between barriers (except last) */}
                {index < section.barriers.length - 1 && (
                  <div className="flex justify-center">
                    <div className="w-12 h-px bg-orange-200 dark:bg-orange-800" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bottom Notice */}
          <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-800">
            <p className="text-sm text-gray-700 dark:text-gray-300 text-center">
              <strong>Remember:</strong> Awareness is the first step to improvement. Recognizing these barriers helps you avoid them.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}