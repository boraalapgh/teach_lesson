/**
 * Improved JSON Templates and Data Management for Teach Studio
 * 
 * This module provides a normalized data structure with proper ID relationships
 * and separation between master data and transactional data for better maintainability.
 */

// Schema Imports
import lessonSchema from './schemas/lesson-schema.json'
import activitySchema from './schemas/activity-schema.json'
import userProgressSchema from './schemas/user-progress-schema.json'
import expertProfileSchema from './schemas/expert-profile-schema.json'
import activityProgressSchema from './schemas/activity-progress-schema.json'

// Master Data Imports
import expertsData from './data/experts.json'
import lessonsData from './data/lessons.json'
import activitiesData from './data/activities.json'
import categoriesData from './data/lesson-categories.json'

// Transactional Data Imports
import userProgressData from './data/user-progress.json'
import userSessionsData from './data/user-sessions.json'

// Legacy support imports
import lessonOverviewAPI from './lesson-overview-api.json'

// Type Imports for TypeScript validation
import type {
  LessonOverview,
  ExpertProfile,
  VideoPreview,
  ActivityStatus,
  LessonOverallProgress,
  LessonNavigation,
  LessonActions,
  ActivityProgressUpdate,
  InteractionUpdate,
  DeviceInfo,
  LessonCard
} from '../types/lesson'

/**
 * JSON Schemas for validation
 */
export const SCHEMAS = {
  lesson: lessonSchema,
  activity: activitySchema,
  userProgress: userProgressSchema,
  expertProfile: expertProfileSchema,
  activityProgress: activityProgressSchema,
  
}

/**
 * Master Data - Static reference data
 */
export const MASTER_DATA = {
  experts: expertsData.experts,
  lessons: lessonsData.lessons,
  activities: activitiesData.activities,
  categories: categoriesData.categories
}

/**
 * Transactional Data - Dynamic user data
 */
export const TRANSACTIONAL_DATA = {
  userProgress: userProgressData.userProgress,
  userSessions: userSessionsData.userSessions
}

/**
 * Data Access Layer - Functions to retrieve and combine data with proper relationships
 */

/**
 * Get expert by ID
 */
export function getExpertById(expertId: string) {
  return MASTER_DATA.experts.find(expert => expert.id === expertId)
}

/**
 * Get lesson by ID with related data
 */
export function getLessonById(lessonId: string) {
  const lesson = MASTER_DATA.lessons.find(l => l.id === lessonId)
  if (!lesson) return null

  const expert = getExpertById(lesson.expertId)
  const activities = getActivitiesByLessonId(lessonId)
  const category = getCategoryById(lesson.categoryId)

  return {
    ...lesson,
    expert,
    activities,
    category
  }
}

/**
 * Get activities for a specific lesson
 */
export function getActivitiesByLessonId(lessonId: string) {
  return MASTER_DATA.activities
    .filter(activity => activity.lessonId === lessonId)
    .sort((a, b) => a.order - b.order)
}

/**
 * Transform activity data for component compatibility
 */
export function transformActivityForComponent(activity: any, expert?: any) {
  if (activity.type === 'daily_dilemma' && activity.content) {
    return {
      ...activity,
      dilemmaStoryData: {
        id: activity.id,
        title: activity.title,
        expert: expert ? {
          name: expert.personalInfo.fullName,
          avatar: expert.media.avatar.url,
          title: expert.professionalInfo.fullTitle,
          experienceText: expert.professionalInfo.experienceText,
          quote: expert.content.quote
        } : {
          name: "Expert",
          avatar: "",
          title: "",
          experienceText: "",
          quote: ""
        },
        anecdote: activity.content.anecdote,
        dilemma: activity.content.dilemma,
        choices: activity.content.choices,
        outcome: activity.content.outcome
      }
    }
  }
  return activity
}

/**
 * Get activity by ID
 */
export function getActivityById(activityId: string) {
  return MASTER_DATA.activities.find(activity => activity.id === activityId)
}

/**
 * Get category by ID
 */
export function getCategoryById(categoryId: string) {
  return MASTER_DATA.categories.find(category => category.id === categoryId)
}

/**
 * Get user progress for a specific lesson
 */
export function getUserProgress(userId: string, lessonId: string) {
  return TRANSACTIONAL_DATA.userProgress.find(
    progress => progress.userId === userId && progress.lessonId === lessonId
  )
}

/**
 * Get user sessions for a specific lesson
 */
export function getUserSessions(userId: string, lessonId?: string) {
  return TRANSACTIONAL_DATA.userSessions.filter(session => {
    if (lessonId) {
      return session.userId === userId && session.lessonId === lessonId
    }
    return session.userId === userId
  })
}

/**
 * Create lesson overview data structure (backward compatibility)
 */
export function createLessonOverview(lessonId: string, userId?: string) {
  const lesson = getLessonById(lessonId)
  if (!lesson) return null

  const progress = userId ? getUserProgress(userId, lessonId) : null
  const activities = getActivitiesByLessonId(lessonId)

  // Transform activities with progress information
  const activitiesWithProgress = activities.reduce((acc, activity) => {
    const activityProgress = progress?.activityProgress.find(
      ap => ap.activityId === activity.id
    )

    const activityWithProgress = {
      ...activity,
      status: activityProgress?.status || 'not_started',
      progress: activityProgress?.progress || 0,
      startedAt: activityProgress?.startedAt,
      completedAt: activityProgress?.completedAt,
      actionButton: {
        text: getActionButtonText(activityProgress?.status || 'not_started'),
        state: activityProgress?.status || 'not_started',
        icon: getActionButtonIcon(activityProgress?.status || 'not_started')
      }
    }

    // Transform for component compatibility
    const transformedActivity = transformActivityForComponent(activityWithProgress, lesson.expert)

    // Map by activity type for backward compatibility
    if (activity.type === 'quick_dive') {
      acc.quickDive = transformedActivity
    } else if (activity.type === 'daily_dilemma') {
      acc.dailyDilemma = transformedActivity
    } else if (activity.type === 'in_practice') {
      acc.inPractice = transformedActivity
    }

    return acc
  }, {} as any)

  return {
    id: lesson.id,
    title: lesson.title,
    subtitle: lesson.subtitle,
    description: lesson.description,
    duration: lesson.duration,
    totalEstimatedTime: lesson.totalEstimatedTime,
    difficulty: lesson.difficulty,
    status: lesson.status,
    expert: lesson.expert,
    videoPreview: lesson.videoPreview,
    activities: activitiesWithProgress,
    recap: lesson.recap || {
      title: "Recap",
      content: "Review what you've learned in this lesson."
    },
    progress: progress?.overallProgress || {
      completedActivities: 0,
      totalActivities: activities.length,
      percentageComplete: 0,
      currentActivityId: activities[0]?.id,
      nextActivityId: activities[0]?.id,
      canAccessRecap: false,
      estimatedTimeRemaining: activities.reduce((sum, a) => sum + a.estimatedTime, 0),
      estimatedTimeRemainingText: `${activities.reduce((sum, a) => sum + a.estimatedTime, 0)} min left`
    },
    navigation: {
      backButton: {
        text: "Back to Lessons",
        url: "/lessons",
        icon: "arrow-left"
      },
      breadcrumbs: [
        {
          text: "Lessons",
          url: "/lessons"
        },
        {
          text: lesson.title,
          url: `/lessons/${lessonId}`,
          current: true
        }
      ]
    },
    actions: {
      recapButton: {
        text: "Recap",
        state: progress?.overallProgress.canAccessRecap ? "enabled" : "disabled",
        tooltip: progress?.overallProgress.canAccessRecap ? "Review your completed lesson" : "Complete all activities to access recap",
        icon: "refresh-cw"
      },
      shareButton: {
        text: "Share",
        state: "enabled",
        icon: "share"
      },
      bookmarkButton: {
        text: "Bookmark",
        state: "enabled",
        isBookmarked: false, // This would come from user preferences
        icon: "bookmark"
      }
    },
    metadata: {
      tags: lesson.tags,
      learningObjectives: lesson.learningObjectives,
      targetAudience: lesson.targetAudience,
      prerequisites: lesson.prerequisites,
      certificateAvailable: lesson.certificateAvailable
    }
  }
}

/**
 * Get lessons list with basic info (for lesson overview page)
 */
export function getLessonsList() {
  return MASTER_DATA.lessons.map(lesson => {
    const expert = getExpertById(lesson.expertId)
    return {
      id: lesson.id,
      title: lesson.title,
      author: expert?.personalInfo.fullName || 'Unknown',
      duration: lesson.duration,
      thumbnail: typeof lesson.thumbnail === 'string' ? lesson.thumbnail : lesson.thumbnail?.url,
      description: lesson.description,
      publishedAt: lesson.publishedAt
    }
  })
}

/**
 * Get lessons by category
 */
export function getLessonsByCategory(categoryId: string) {
  return MASTER_DATA.lessons.filter(lesson => lesson.categoryId === categoryId)
}

/**
 * Get lessons by expert
 */
export function getLessonsByExpert(expertId: string) {
  return MASTER_DATA.lessons.filter(lesson => lesson.expertId === expertId)
}

/**
 * Search lessons by text
 */
export function searchLessons(searchText: string) {
  const searchLower = searchText.toLowerCase()
  return MASTER_DATA.lessons.filter(lesson => 
    lesson.title.toLowerCase().includes(searchLower) ||
    lesson.description.toLowerCase().includes(searchLower) ||
    lesson.tags.some(tag => tag.toLowerCase().includes(searchLower))
  )
}

/**
 * Helper functions
 */
function getActionButtonText(status: string): string {
  switch (status) {
    case 'not_started':
      return 'Start'
    case 'in_progress':
      return 'Continue'
    case 'completed':
      return 'Review'
    case 'locked':
      return 'Complete previous activity'
    default:
      return 'Start'
  }
}

function getActionButtonIcon(status: string): string {
  switch (status) {
    case 'not_started':
    case 'in_progress':
      return 'arrow-right'
    case 'completed':
      return 'check'
    case 'locked':
      return 'lock'
    default:
      return 'arrow-right'
  }
}

/**
 * Validation functions
 */
export function validateLessonOverview(data: any): data is LessonOverview {
  try {
    return (
      typeof data === 'object' &&
      typeof data.id === 'string' &&
      typeof data.title === 'string' &&
      typeof data.description === 'string' &&
      typeof data.duration === 'string' &&
      typeof data.expert === 'object' &&
      typeof data.expert.personalInfo?.fullName === 'string'
    )
  } catch {
    return false
  }
}

/**
 * Legacy support exports for backward compatibility
 */
export const LESSON_OVERVIEW_TEMPLATE = {
  // This would be populated by createLessonOverview() for specific lesson
  lesson: null,
  expert: null,
  activities: null,
  progress: null
}

export const ACTIVITY_PROGRESS_SCHEMA = activityProgressSchema
export const EXPERT_PROFILE_SCHEMA = expertProfileSchema
export const LESSON_OVERVIEW_API = lessonOverviewAPI

// Maintain backward compatibility
export const lessons = getLessonsList()

// Create lesson overview data for backward compatibility
export const lessonOverviewData = createLessonOverview('lesson_active_listening_001')

/**
 * Main export with all functionality
 */
export default {
  // New normalized structure
  schemas: SCHEMAS,
  masterData: MASTER_DATA,
  transactionalData: TRANSACTIONAL_DATA,
  
  // Data access functions
  getExpertById,
  getLessonById,
  getActivitiesByLessonId,
  getActivityById,
  getCategoryById,
  getUserProgress,
  getUserSessions,
  createLessonOverview,
  getLessonsList,
  getLessonsByCategory,
  getLessonsByExpert,
  searchLessons,
  
  // Legacy support
  templates: {
    lessonOverview: LESSON_OVERVIEW_TEMPLATE,
    activityProgress: TRANSACTIONAL_DATA.userProgress[0], // Sample
    expertProfile: MASTER_DATA.experts[0], // Sample
  },
  
  // Validation
  utils: {
    validateLessonOverview
  },
  
  // Backward compatibility
  api: LESSON_OVERVIEW_API
}

/**
 * Type exports for external use
 */
export type {
  LessonOverview,
  ExpertProfile,
  VideoPreview,
  ActivityStatus,
  LessonOverallProgress,
  LessonNavigation,
  LessonActions,
  ActivityProgressUpdate,
  InteractionUpdate,
  DeviceInfo,
  LessonCard
}