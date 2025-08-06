"use client"

import { Check, ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation"

interface Activity {
  id: string
  type: string
  title: string
  description: string
  estimatedTimeText: string
  status: string
  actionButton: {
    text: string
    state: string
    icon: string
  }
}

interface OverallProgress {
  completedActivities: number
  totalActivities: number
  percentageComplete: number
  estimatedTimeRemainingText: string
}

interface ActivityListProps {
  activities: [Activity, Activity, Activity]
  overallProgress: OverallProgress
  lessonId: string
  onActivityClick?: (activityId: string, status: string) => void
}

export function ActivityList({ activities, overallProgress, lessonId, onActivityClick }: ActivityListProps) {
  const router = useRouter()
  const [quickDive, dailyDilemma, inPractice] = activities

  const handleActivityClick = (activityId: string, activityType: string, status: string) => {
    if (status === 'locked') return
    
    const activityRoutes = {
      'quick_dive': 'quick-dive',
      'daily_dilemma': 'daily-dilemma', 
      'in_practice': 'in-practice'
    }
    
    const route = activityRoutes[activityType as keyof typeof activityRoutes]
    if (route) {
      // Use new structure: /lesson/[id]/activity/[activityType]/[activityId]
      router.push(`/lesson/${lessonId}/activity/${route}/${activityId}`)
    }
    
    onActivityClick?.(activityType, status)
  }
  
  const activityItems = [
    {
      id: quickDive.id,
      type: quickDive.type,
      title: "Quick Dive",
      description: "The essence through the eyes of the expert",
      status: quickDive.status,
      icon: quickDive.status === "completed" ? Check : ArrowRight,
      bgColor: quickDive.status === "completed" ? "bg-[#00d6a1]" : "bg-[#5a14bd]"
    },
    {
      id: dailyDilemma.id,
      type: dailyDilemma.type,
      title: "Daily Dilemma",
      description: "The expert explains. Will you make the right choices?",
      status: dailyDilemma.status,
      icon: dailyDilemma.status === "completed" ? Check : ArrowRight,
      bgColor: dailyDilemma.status === "completed" ? "bg-[#00d6a1]" : "bg-[#5a14bd]"
    },
    {
      id: inPractice.id,
      type: inPractice.type,
      title: "In Practice",
      description: "Ready for practice? Test your approach",
      status: inPractice.status,
      icon: inPractice.status === "completed" ? Check : ArrowRight,
      bgColor: inPractice.status === "completed" ? "bg-[#00d6a1]" : "bg-[#5a14bd]"
    }
  ]

  return (
    <div className="flex flex-col gap-2 items-start justify-start px-6 py-0 relative w-full">
      {activityItems.map((activity, index) => {
        const IconComponent = activity.icon
        
        return (
          <div
            key={activity.id}
            className="flex flex-row items-center justify-start pl-0 pr-5 py-0 relative w-full cursor-pointer"
            onClick={() => handleActivityClick(activity.id, activity.type, activity.status)}
          >
            {/* Container */}
            <div className="basis-0 bg-[#f3ecfd] flex flex-col gap-1 grow items-start justify-start leading-[0] min-h-px min-w-px mr-[-20px] px-4 py-3 relative rounded-xl text-[#1a1a1a] text-left">
              <div className="flex flex-col font-extrabold justify-center relative text-[18px] w-full">
                <p className="block leading-[24px]">{activity.title}</p>
              </div>
              <div className="flex flex-col font-medium justify-center relative text-[12px] tracking-[0.24px] w-full">
                <p className="block leading-[18px]">{activity.description}</p>
              </div>
            </div>
            
            {/* Icon Container */}
            <div className={`${activity.bgColor} flex flex-row gap-2 items-center justify-center mr-[-20px] p-[10px] relative rounded-[9999px] shrink-0 size-10`}>
              <div className="relative shrink-0 size-5">
                <IconComponent className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}