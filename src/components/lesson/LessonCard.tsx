"use client"

import { Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import Link from "next/link"

export interface LessonCardProps {
  lesson: {
    id: string
    title: string
    author: string
    duration: string
    thumbnail?: string
    description?: string
    publishedAt?: string
  }
  className?: string
}

export function LessonCard({ lesson,  className }: LessonCardProps) {


  return (
    <Link href={`/lesson/${lesson.id}`}>
    <Card 
      className={`overflow-hidden border-border shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer hover:scale-[1.02] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${className || ''}`}
      style={{ borderRadius: '16px' }}
      role="button"
      tabIndex={0}
      aria-label={`View lesson: ${lesson.title} by ${lesson.author}`}
      
      
    >
      {/* Video Thumbnail */}
      <AspectRatio ratio={345/194}>
        <div 
          className="w-full h-full bg-gradient-to-br from-muted to-muted/80 bg-cover bg-center rounded-t-[14px]"
          style={{
            backgroundImage: lesson.thumbnail 
              ? `url(${lesson.thumbnail})` 
              : `linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)`
          }}
        >
          {!lesson.thumbnail && (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
                  <div className="w-6 h-6 rounded-full bg-primary/20" />
                </div>
                <p className="text-sm font-medium">Video Preview</p>
              </div>
            </div>
          )}
        </div>
      </AspectRatio>

      {/* Lesson Info */}
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-base leading-6 text-foreground mb-1 truncate">
              {lesson.title}
            </h3>
            <p className="text-xs text-muted-foreground font-medium tracking-wide">
              {lesson.author}
            </p>
          </div>
          
          <Badge 
            variant="secondary" 
            className="ml-3 flex items-center gap-1.5 bg-transparent border-none text-muted-foreground font-medium text-xs tracking-wide"
          >
            <Clock className="w-4 h-4" />
            {lesson.duration}
          </Badge>
        </div>
      </CardContent>
    </Card>
    </Link>
  )
}