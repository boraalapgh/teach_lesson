"use client"

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

interface Technique {
  id: string
  name: string
  description: string
  examples: string[]
  color: 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'indigo'
}

interface TechniquesSectionProps {
  section: {
    id: string
    type: string
    title: string
    subtitle?: string
    techniques: Technique[]
  } & Record<string, any>
}

// Color mapping for different technique categories
const colorClasses = {
  blue: {
    bg: 'bg-blue-50 dark:bg-blue-950/20',
    border: 'border-blue-200 dark:border-blue-800',
    text: 'text-blue-900 dark:text-blue-100',
    badge: 'bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200',
    accent: 'text-blue-600 dark:text-blue-400'
  },
  green: {
    bg: 'bg-green-50 dark:bg-green-950/20',
    border: 'border-green-200 dark:border-green-800',
    text: 'text-green-900 dark:text-green-100',
    badge: 'bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200',
    accent: 'text-green-600 dark:text-green-400'
  },
  purple: {
    bg: 'bg-purple-50 dark:bg-purple-950/20',
    border: 'border-purple-200 dark:border-purple-800',
    text: 'text-purple-900 dark:text-purple-100',
    badge: 'bg-purple-100 dark:bg-purple-900/50 text-purple-800 dark:text-purple-200',
    accent: 'text-purple-600 dark:text-purple-400'
  },
  orange: {
    bg: 'bg-orange-50 dark:bg-orange-950/20',
    border: 'border-orange-200 dark:border-orange-800',
    text: 'text-orange-900 dark:text-orange-100',
    badge: 'bg-orange-100 dark:bg-orange-900/50 text-orange-800 dark:text-orange-200',
    accent: 'text-orange-600 dark:text-orange-400'
  },
  red: {
    bg: 'bg-red-50 dark:bg-red-950/20',
    border: 'border-red-200 dark:border-red-800',
    text: 'text-red-900 dark:text-red-100',
    badge: 'bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-200',
    accent: 'text-red-600 dark:text-red-400'
  },
  indigo: {
    bg: 'bg-indigo-50 dark:bg-indigo-950/20',
    border: 'border-indigo-200 dark:border-indigo-800',
    text: 'text-indigo-900 dark:text-indigo-100',
    badge: 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-800 dark:text-indigo-200',
    accent: 'text-indigo-600 dark:text-indigo-400'
  }
}

export function TechniquesSection({ section }: TechniquesSectionProps) {
  return (
    <Card className="border border-border shadow-sm">
      <CardContent className="p-6 sm:p-8">
        <div className="space-y-6">
          {/* Section Header */}
          <div className="text-center sm:text-left">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
              {section.title}
            </h2>
            {section.subtitle && (
              <p className="text-base text-muted-foreground">
                {section.subtitle}
              </p>
            )}
          </div>

          <Separator className="my-6" />

          {/* Techniques Grid */}
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-1">
            {section.techniques.map((technique, index) => {
              const colors = colorClasses[technique.color] || colorClasses.blue
              
              return (
                <div key={technique.id} className="space-y-4">
                  {/* Technique Card */}
                  <div className={`${colors.bg} ${colors.border} border rounded-lg p-6`}>
                    <div className="space-y-4">
                      {/* Technique Header */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Badge className={`${colors.badge} border-none text-xs font-medium`}>
                              {index + 1}
                            </Badge>
                            <h3 className={`text-lg font-semibold ${colors.text}`}>
                              {technique.name}
                            </h3>
                          </div>
                          <p className={`text-sm ${colors.text} opacity-90 leading-relaxed`}>
                            {technique.description}
                          </p>
                        </div>
                      </div>

                      {/* Examples */}
                      {technique.examples && technique.examples.length > 0 && (
                        <div className="space-y-3">
                          <h4 className={`text-sm font-medium ${colors.accent} uppercase tracking-wide`}>
                            Examples
                          </h4>
                          <div className="grid gap-2 sm:grid-cols-2">
                            {technique.examples.map((example, exampleIndex) => (
                              <div 
                                key={`${technique.id}-example-${exampleIndex}`}
                                className="flex items-start gap-2"
                              >
                                <div className={`w-1.5 h-1.5 ${colors.accent.replace('text-', 'bg-')} rounded-full mt-2 flex-shrink-0`} />
                                <p className={`text-sm ${colors.text} opacity-75 leading-relaxed`}>
                                  "{example}"
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Separator between techniques (except last) */}
                  {index < section.techniques.length - 1 && (
                    <div className="flex justify-center">
                      <div className="w-12 h-px bg-border" />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}