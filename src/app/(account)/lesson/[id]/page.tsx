"use client"

import { notFound, useParams, useRouter } from 'next/navigation'
import { useState } from 'react'
import { lessonOverviewData, getLessonById, createLessonOverview } from '@/templates'
import { LessonHeader, VideoPreview, ExpertProfile, ActivityList } from '@/components/lesson'
import { Button, BackButton } from '@/components/ui'
import { RecapSheet } from '@/components/lesson'

export default function LessonOverviewPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const [isRecapOpen, setIsRecapOpen] = useState(false)
  
  // Get the detailed lesson data using the actual lesson ID
  const lessonData = getLessonById(id)
  if (!lessonData) {
    notFound()
  }
  
  // Create lesson overview data for this specific lesson
  const lessonOverview = createLessonOverview(id)
  if (!lessonOverview) {
    notFound()
  }
  
  const {
    expert,
    videoPreview,
    activities,
    progress,
    recap
  } = lessonOverview

  const handleWhatsInItForMe = () => {
    console.log('What\'s in it for me clicked')
  }

  const handleVideoPlay = () => {
    console.log('Play video')
  }

  const handleActivityClick = (activityId: string, status: string) => {
    if (status === 'locked') return
    console.log(`Navigate to activity: ${activityId}`)
  }

  const handleRecapClick = () => {
    console.log('Open recap')
    setIsRecapOpen(true)
  }

  return (
    <div className="bg-primary-dark flex flex-col gap-4 items-center justify-start pb-20 pt-40 px-0 relative size-full">
      {/* Back Button */}
      <BackButton 
        href='/' 
        className="absolute top-8 left-6 z-20"
      />
      
      {/* Activity overview */}
      <div className="bg-background flex flex-col gap-10 items-center justify-start pb-6 pt-24 px-0 relative rounded-3xl shrink-0 w-full">
        {/* Profile Image - positioned to overlap */}
        <div className="absolute left-1/2 -top-20 -translate-x-1/2 size-40 rounded-full border-8 border-invert shadow-lg overflow-hidden">
          <img 
            src={typeof expert?.media.avatar === 'string' ? expert.media.avatar : expert?.media.avatar?.url || ''} 
            alt={expert?.personalInfo.fullName || 'Expert'}
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Header */}
        <LessonHeader
          title={lessonData.title}
          subtitle={lessonData.subtitle || ''}
          duration={lessonData.duration}
          author={expert?.personalInfo.fullName || 'Unknown'}
          onWhatsInItForMe={handleWhatsInItForMe}
        />
        
        {/* Video Preview */}
        <VideoPreview
          thumbnail={videoPreview.thumbnail}
          title={videoPreview.title}
          duration={videoPreview.durationText}
          onPlay={handleVideoPlay}
        />
        
        {/* Expert Profile Content */}
        <ExpertProfile
          name={expert?.personalInfo.fullName || 'Unknown'}
          title={expert?.professionalInfo.fullTitle || ''}
          bio={expert?.content.bio || ''}
          quote={expert?.content.quote || ''}
          experienceText={expert?.professionalInfo.experienceText || ''}
          avatar={expert?.media.avatar?.url || expert?.media.avatar || ''}
        />
        
        {/* Activities List */}
        <ActivityList
          activities={[
            activities.quickDive,
            activities.dailyDilemma,
            activities.inPractice
          ]}
          overallProgress={progress}
          lessonId={id}
          onActivityClick={handleActivityClick}
        />
      </div>
      
      {/* Recap Button */}
      <div className="bg-border flex flex-row items-center justify-center px-6 py-3 relative rounded-lg">
        <Button
          variant="outline"
          // disabled={!progress.canAccessRecap}
          onClick={handleRecapClick}
          className="w-full h-auto bg-transparent border-none hover:bg-transparent text-[#666666] font-jakarta text-button leading-button font-regular"
        >
          Recap
        </Button>
      </div>
      
      {/* Recap Sheet */}
      <RecapSheet 
        isOpen={isRecapOpen} 
        onClose={() => setIsRecapOpen(false)}
        title={recap?.title}
        content={recap?.content}
      />
    </div>
  )
}