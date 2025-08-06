"use client"

import { notFound, useParams, useRouter } from 'next/navigation'
import { getLessonById, lessonOverviewData } from '@/templates'
import { QuickDiveReader, DilemmaStory, InPractice } from '@/components/activities'

export default function ActivityPage() {
  const params = useParams()
  const router = useRouter()
  const lessonId = params.id as string
  const activityType = params.activityType as string
  const activityId = params.activityId as string
  
  // Get the lesson data
  const lessonData = getLessonById(lessonId)
  if (!lessonData) {
    notFound()
  }

  // Check if lessonOverviewData exists
  if (!lessonOverviewData) {
    console.log('No lesson overview data available')
    notFound()
  }

  // Handle different activity types
  switch (activityType) {
    case 'quick-dive':
      // Use lessonOverviewData for now since it has the content structure
      const quickDiveData = lessonOverviewData.activities.quickDive
      console.log('QuickDive data:', quickDiveData)
      
      if (!quickDiveData || !quickDiveData.content) {
        console.log('No content found in quickDiveData')
        notFound()
      }
      return (
        <QuickDiveReader 
          content={quickDiveData.content}
          lesson={lessonData as any}
          activity={quickDiveData as any}
          href={`/lesson/${lessonId}`}
        />
      )
    
    case 'daily-dilemma':
      // Get dilemma data directly from JSON
      const dailyDilemmaActivity = lessonOverviewData.activities.dailyDilemma
      if (!dailyDilemmaActivity || !dailyDilemmaActivity.dilemmaStoryData) {
        console.log('No dilemma story data found:', dailyDilemmaActivity)
        notFound()
      }
      
      return (
        <DilemmaStory
          data={dailyDilemmaActivity.dilemmaStoryData}
          onComplete={(choice) => {
            console.log(`Daily Dilemma ${activityId} completed with choice:`, choice)
            // TODO: Track progress for specific activity instance
          }}
          onBack={`/lesson/${lessonId}`}
        />
      )
    
    case 'in-practice':
      // Get in practice data directly from JSON
      const inPracticeActivity = lessonOverviewData.activities.inPractice
      if (!inPracticeActivity || !inPracticeActivity.content) {
        console.log('No in practice data found:', inPracticeActivity)
        notFound()
      }
      
      return (
        <InPractice
          data={inPracticeActivity.content}
          onComplete={() => {
            console.log(`In Practice ${activityId} completed`)
            // TODO: Track progress for specific activity instance
          }}
          href={`/lesson/${lessonId}`}
        />
      )
    
    default:
      notFound()
  }
}