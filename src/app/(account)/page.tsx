"use client"

import { useRouter } from "next/navigation"
import { AppHeader, LessonCard } from "@/components/lesson"
import { lessons } from "@/templates"

export default function LessonsOverviewPage() {
  const router = useRouter()
  
  return (
    <div className=" ">
      {/* Mobile App Header */}
      <AppHeader  />

      {/* Lessons Content */}
      <main className="w-full max-w-4xl mx-auto px-6 py-6 ">
        <div className="gap-6 flex flex-col">
          {lessons && lessons.length > 0 ? (
            lessons.map((lesson) => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
              />
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No lessons available</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}