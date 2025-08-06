"use client"

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Eye, Heart, MessageCircle, Target, Users, Zap, Lightbulb } from 'lucide-react'

// Icon mapping for different principle types
const iconMap = {
  'eye': Eye,
  'heart': Heart,
  'message-circle': MessageCircle,
  'target': Target,
  'users': Users,
  'zap': Zap,
  'lightbulb': Lightbulb,
}

interface PrincipleBlock {
  id: string
  type: 'principle'
  title: string
  description: string
  icon: string
  tip?: string
}

interface ContentBlockProps {
  section: {
    id: string
    type: string
    title: string
    content: string
    blocks: PrincipleBlock[]
  } & Record<string, any>
}

export function ContentBlock({ section }: ContentBlockProps) {
  return (
    <Card className="border border-border shadow-sm">
      <CardContent className="p-6 sm:p-8">
        <div className="space-y-6">
          {/* Section Header */}
          <div className="text-center sm:text-left">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-3">
              {section.title}
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              {section.content}
            </p>
          </div>

          <Separator className="my-6" />

          {/* Principle Blocks */}
          <div className="grid gap-6 sm:gap-8">
            {section.blocks.map((block, index) => {
              const IconComponent = iconMap[block.icon as keyof typeof iconMap] || Target
              
              return (
                <div key={block.id} className="space-y-4">
                  {/* Principle Header */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant="outline" className="text-xs font-medium">
                          {index + 1}
                        </Badge>
                        <h3 className="text-lg font-semibold text-foreground">
                          {block.title}
                        </h3>
                      </div>
                      <p className="text-base text-muted-foreground leading-relaxed">
                        {block.description}
                      </p>
                    </div>
                  </div>

                  {/* Pro Tip */}
                  {block.tip && (
                    <div className="ml-16 mt-4">
                      <div className="bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800/30 rounded-lg p-4">
                        <div className="flex items-start gap-3">
                          <Lightbulb className="w-4 h-4 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200 mb-1">
                              Pro Tip
                            </p>
                            <p className="text-sm text-yellow-700 dark:text-yellow-300 leading-relaxed">
                              {block.tip}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Separator between blocks (except last) */}
                  {index < section.blocks.length - 1 && (
                    <Separator className="mt-6" />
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