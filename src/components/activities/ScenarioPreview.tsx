"use client"

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { PlayCircle, X, Check, AlertCircle } from 'lucide-react'

interface ScenarioPreviewProps {
  section: {
    id: string
    type: string
    title: string
    scenario: {
      situation: string
      poor_response: string
      good_response: string
    }
    callout?: string
  } & Record<string, any>
}

export function ScenarioPreview({ section }: ScenarioPreviewProps) {
  return (
    <Card className="border border-border shadow-sm">
      <CardContent className="p-6 sm:p-8">
        <div className="space-y-6">
          {/* Section Header */}
          <div className="text-center sm:text-left">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center">
                  <PlayCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                {section.title}
              </h2>
            </div>
          </div>

          <Separator className="my-6" />

          {/* Scenario Situation */}
          <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-6 border border-gray-200 dark:border-gray-800">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-gray-600 dark:text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <Badge variant="outline" className="mb-3 text-xs">
                  Scenario
                </Badge>
                <p className="text-base text-gray-800 dark:text-gray-200 leading-relaxed">
                  {section.scenario.situation}
                </p>
              </div>
            </div>
          </div>

          {/* Response Comparison */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Poor Response */}
            <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <X className="w-5 h-5 text-red-600 dark:text-red-400" />
                  <Badge className="bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-200 border-red-300 dark:border-red-700 text-xs">
                    Poor Approach
                  </Badge>
                </div>
                <p className="text-sm text-red-800 dark:text-red-200 leading-relaxed">
                  {section.scenario.poor_response}
                </p>
              </div>
            </div>

            {/* Good Response */}
            <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-600 dark:text-green-400" />
                  <Badge className="bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200 border-green-300 dark:border-green-700 text-xs">
                    Better Approach
                  </Badge>
                </div>
                <p className="text-sm text-green-800 dark:text-green-200 leading-relaxed">
                  {section.scenario.good_response}
                </p>
              </div>
            </div>
          </div>

          {/* Key Callout */}
          {section.callout && (
            <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-blue-600 dark:bg-blue-400 rounded-full flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
                <p className="text-base font-medium text-blue-900 dark:text-blue-100">
                  {section.callout}
                </p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}