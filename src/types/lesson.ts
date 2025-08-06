// ==========================================
// COMPREHENSIVE JSON STRUCTURE FOR BACKEND
// Updated for Lesson Overview Page Support
// ==========================================

// Enhanced User/Expert Profile for Lesson Overview
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  bio?: string
  role?: string
  yearsExperience?: number
  expertiseAreas?: string[]
  createdAt: string
  updatedAt: string
}

// Detailed Expert Profile for Lesson Overview Page
export interface ExpertProfile {
  id: string
  firstName: string
  lastName: string
  fullName: string
  displayName?: string
  title: string
  company: string
  fullTitle: string
  yearsExperience: number
  experienceText: string
  bio: string
  shortBio?: string
  quote: string
  tagline?: string
  profileImage: ImageAsset
  avatar: ImageAsset
  primaryAreas: string[]
  credentials: string[]
  averageRating?: number
  totalRatings?: number
  lessonsCreated?: number
  totalStudents?: number
}

// Image Asset Structure
export interface ImageAsset {
  url: string
  alt: string
  width: number
  height: number
  format?: string
  size?: number
  blurhash?: string
}

// Enhanced Lesson Overview for Overview Page
export interface LessonOverview {
  id: string
  title: string
  subtitle?: string
  description: string
  thumbnail?: string
  duration: string // e.g., "24 min"
  totalEstimatedTime: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  status: 'draft' | 'published' | 'archived'
  expert: {
    id: string
    name: string
    avatar?: string
  }
  author: string // Display name like "By Zayn"
  publishedAt?: string
  createdAt: string
  updatedAt: string
  viewCount?: number
  completionRate?: number
  tags?: string[]
  category?: string
  targetAudience?: string
  learningObjectives?: string[]
  certificateAvailable?: boolean
  analytics?: {
    viewCount: number
    completionRate: number
    averageRating: number
    totalRatings: number
  }
}

// Lesson Card type for the lessons overview page
export interface LessonCard {
  id: string
  title: string
  subtitle: string
  duration: string
  expert: {
    name: string
    title: string
    avatar: {
      url: string
      alt: string
    }
  }
  progress: {
    completedActivities: number
    totalActivities: number
    percentageComplete: number
  }
  status: 'not_started' | 'in_progress' | 'completed'
}

// Video Preview for Lesson Overview Page
export interface VideoPreview {
  id: string
  title: string
  description: string
  duration: number // in seconds
  durationText: string // e.g., "2:36"
  thumbnail: ImageAsset
  videoUrl: string
  playButton: {
    state: 'ready' | 'loading' | 'playing' | 'paused' | 'error'
    label: string
    icon: string
  }
  transcriptAvailable: boolean
  closedCaptionsAvailable: boolean
}

// Individual Activity Types
export interface ExpertVideoActivity {
  id: string
  type: 'expert_video'
  title: string
  videoUrl: string
  thumbnailUrl?: string
  duration: number // in seconds
  transcript?: string
  completed: boolean
  progress?: number // 0-100 percentage
}

export interface QuickDiveActivity {
  id: string
  type: 'quick_dive'
  title: string
  description: string
  blocks: ContentBlock[]
  completed: boolean
  estimatedTime: number // in minutes
  estimatedTimeText: string // e.g., "8 min read"
  status: ActivityStatus
  progress: number // 0-100
  completedAt?: string
  startedAt?: string
  icon: string
  actionButton: ActivityActionButton
  contentPreview: string
}

export interface DailyDilemmaActivity {
  id: string
  type: 'daily_dilemma'
  title: string
  description: string
  scenario: {
    title: string
    description: string
    context?: string
  }
  choices: DilemmaChoice[]
  completed: boolean
  selectedChoiceId?: string
  estimatedTime: number // in minutes
  estimatedTimeText: string // e.g., "10 min"
  status: ActivityStatus
  progress: number // 0-100
  completedAt?: string
  startedAt?: string
  icon: string
  actionButton: ActivityActionButton
  scenarioPreview: string
}

export interface InPracticeActivity {
  id: string
  type: 'in_practice'
  title: string
  description: string
  tips: PracticalTip[]
  expertTakeaway: string
  illustration?: string
  backgroundColor?: string
  completed: boolean
  estimatedTime: number // in minutes
  estimatedTimeText: string // e.g., "6 min"
  status: ActivityStatus
  progress: number // 0-100
  completedAt?: string
  startedAt?: string
  icon: string
  actionButton: ActivityActionButton
  exercisePreview: string
}

// Supporting Types for Activities
export interface ContentBlock {
  id: string
  type: 'text' | 'quote' | 'highlight' | 'tip' | 'image' | 'video'
  content: string
  style?: {
    backgroundColor?: string
    textColor?: string
    fontSize?: string
    fontWeight?: string
  }
  metadata?: Record<string, any>
}

export interface DilemmaChoice {
  id: string
  text: string
  explanation: string
  isCorrect?: boolean
  feedback: string
}

export interface PracticalTip {
  id: string
  title: string
  description: string
  icon?: string
  order: number
}

// Activity Status and UI States
export type ActivityStatus = 'not_started' | 'current' | 'completed' | 'locked'

export interface ActivityActionButton {
  text: string
  state: 'enabled' | 'disabled' | 'loading' | 'completed' | 'current' | 'locked'
  icon: string
  tooltip?: string
}

// Overall Progress for Lesson Overview Page
export interface LessonOverallProgress {
  completedActivities: number
  totalActivities: number
  percentageComplete: number
  currentActivity: 'quick_dive' | 'daily_dilemma' | 'in_practice' | 'completed'
  nextActivity: 'quick_dive' | 'daily_dilemma' | 'in_practice' | 'completed'
  canAccessRecap: boolean
  estimatedTimeRemaining: number // in minutes
  estimatedTimeRemainingText: string
  startedAt?: string
  lastAccessedAt?: string
  totalTimeSpent: number // in seconds
}

// Navigation for Lesson Overview Page
export interface LessonNavigation {
  backButton: {
    text: string
    url: string
    icon: string
  }
  breadcrumbs: Array<{
    text: string
    url: string
    current?: boolean
  }>
}

// Action Buttons for Lesson Overview Page
export interface LessonActions {
  recapButton: {
    text: string
    state: 'enabled' | 'disabled'
    tooltip?: string
    icon: string
  }
  shareButton: {
    text: string
    state: 'enabled' | 'disabled'
    icon: string
  }
  bookmarkButton: {
    text: string
    state: 'enabled' | 'disabled'
    isBookmarked: boolean
    icon: string
  }
}

// Complete Lesson Structure
export interface Lesson {
  id: string
  title: string
  description: string
  thumbnail?: string
  totalDuration: string
  status: 'draft' | 'published' | 'archived'
  
  // Expert information
  expert: User
  
  // Activities in order
  activities: {
    expertVideo: ExpertVideoActivity
    quickDive: QuickDiveActivity
    dailyDilemma: DailyDilemmaActivity
    inPractice: InPracticeActivity
  }
  
  // Lesson metadata
  learningObjectives: string[]
  tags: string[]
  targetAudience: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  
  // Enhanced progress tracking for overview page
  progress: {
    completedActivities: string[]
    totalProgress: number // 0-100
    startedAt?: string
    completedAt?: string
    timeSpent: number // in seconds
  }
  
  // Lesson overview page specific data
  overviewData?: {
    expert: ExpertProfile
    videoPreview: VideoPreview
    overallProgress: LessonOverallProgress
    navigation: LessonNavigation
    actions: LessonActions
  }
  
  // Recap/Summary
  recap: {
    summary: string
    keyTakeaways: string[]
    nextSteps?: string[]
    relatedLessons?: string[]
  }
  
  // Timestamps
  publishedAt?: string
  createdAt: string
  updatedAt: string
}

// API Response Types
export interface LessonsListResponse {
  lessons: LessonOverview[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
  filters?: {
    status?: string
    tags?: string[]
    expertId?: string
    difficulty?: string
  }
}

export interface LessonDetailResponse {
  lesson: Lesson
  userProgress?: {
    completedActivities: string[]
    totalProgress: number
    lastAccessedAt: string
    timeSpent: number
  }
}

// Enhanced Progress Update Payloads
export interface ActivityProgressUpdate {
  lessonId: string
  activityId: string
  activityType: 'expert_video' | 'quick_dive' | 'daily_dilemma' | 'in_practice'
  completed: boolean
  progress?: number
  timeSpent?: number
  metadata?: Record<string, any> // For storing choice selections, etc.
}

// Progress Update Types for Real-time Tracking
export type ProgressUpdateType = 'activity_start' | 'activity_progress' | 'activity_complete' | 'interaction' | 'session_start' | 'session_end' | 'session_heartbeat'

export interface BaseProgressUpdate {
  type: ProgressUpdateType
  timestamp: string
  data: Record<string, any>
}

export interface ActivityStartUpdate extends BaseProgressUpdate {
  type: 'activity_start'
  data: {
    lessonId: string
    userId: string
    activityId: string
    activityType: 'quick_dive' | 'daily_dilemma' | 'in_practice'
    sessionId: string
    deviceInfo?: DeviceInfo
  }
}

export interface ActivityCompleteUpdate extends BaseProgressUpdate {
  type: 'activity_complete'
  data: {
    lessonId: string
    userId: string
    activityId: string
    activityType: 'quick_dive' | 'daily_dilemma' | 'in_practice'
    totalTimeSpent: number
    completionScore?: number
    responses?: Array<{
      questionId: string
      answer: string
      isCorrect: boolean
      timeToAnswer: number
    }>
  }
}

export interface InteractionUpdate extends BaseProgressUpdate {
  type: 'interaction'
  data: {
    lessonId: string
    userId: string
    interactionType: 'click' | 'scroll' | 'video_play' | 'video_pause' | 'bookmark' | 'share'
    element: string
    metadata?: Record<string, any>
  }
}

export interface DeviceInfo {
  deviceType: 'desktop' | 'mobile' | 'tablet'
  browser: string
  browserVersion: string
  os: string
  screenResolution: string
  viewportSize: string
}

// User Analytics
export interface LessonAnalytics {
  lessonId: string
  totalViews: number
  totalCompletions: number
  averageCompletionTime: number
  completionRate: number
  activityDropOffRates: {
    expertVideo: number
    quickDive: number
    dailyDilemma: number
    inPractice: number
  }
  userFeedback?: {
    averageRating: number
    totalRatings: number
    comments: string[]
  }
}

// Search and Filter Types
export interface LessonSearchQuery {
  query?: string
  tags?: string[]
  expertId?: string
  difficulty?: 'beginner' | 'intermediate' | 'advanced'
  status?: 'draft' | 'published' | 'archived'
  duration?: 'short' | 'medium' | 'long' // 0-10min, 10-30min, 30min+
  sortBy?: 'created' | 'updated' | 'popular' | 'duration' | 'title'
  sortOrder?: 'asc' | 'desc'
  page?: number
  limit?: number
}

// EXAMPLE JSON STRUCTURES FOR BACKEND
// ====================================

export const SAMPLE_LESSON_OVERVIEW: LessonOverview = {
  id: "lesson_active_listening_001",
  title: "Active Listening",
  subtitle: "Raising the bar with everyday hospitality",
  description: "Master the art of active listening to transform customer interactions and build stronger relationships through empathetic communication techniques.",
  thumbnail: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=450&fit=crop",
  duration: "24 min",
  totalEstimatedTime: "24 minutes",
  difficulty: "beginner",
  status: "published",
  expert: {
    id: "expert_zayn_ellis_001",
    name: "Zayn Ellis",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
  },
  author: "By Zayn Ellis",
  publishedAt: "2024-01-15T10:00:00Z",
  createdAt: "2024-01-10T09:00:00Z",
  updatedAt: "2024-01-15T10:00:00Z",
  viewCount: 2847,
  completionRate: 84.2,
  tags: ["customer-service", "communication", "hospitality", "beginner"],
  category: "Customer Experience",
  targetAudience: "Customer service representatives, hospitality staff, and team leaders",
  learningObjectives: [
    "Understand the core principles of active listening",
    "Recognize barriers to effective listening",
    "Practice listening techniques in customer scenarios",
    "Apply active listening to improve customer satisfaction"
  ],
  certificateAvailable: true,
  analytics: {
    viewCount: 2847,
    completionRate: 84.2,
    averageRating: 4.8,
    totalRatings: 156
  }
}

export const SAMPLE_COMPLETE_LESSON: Lesson = {
  id: "lesson_active_listening_001",
  title: "Active Listening",
  description: "Master the art of active listening to transform customer interactions and build stronger relationships through empathetic communication techniques.",
  thumbnail: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=450&fit=crop",
  totalDuration: "24 min",
  status: "published",
  expert: {
    id: "expert_zayn_ellis_001",
    name: "Zayn Ellis",
    email: "zayn.ellis@strivewise.com",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
    bio: "Training Lead with 10+ years of experience in customer service and hospitality training",
    role: "Training Lead",
    yearsExperience: 10,
    expertiseAreas: ["Customer Experience", "Active Listening", "Communication Skills", "Hospitality"],
    createdAt: "2023-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  activities: {
    expertVideo: {
      id: "activity_video_001",
      type: "expert_video",
      title: "Introduction to UX Principles",
      videoUrl: "https://api.example.com/videos/lesson_001_intro.mp4",
      thumbnailUrl: "https://api.example.com/thumbnails/video_001.jpg",
      duration: 138, // 2:18
      transcript: "Hi, I'm Sofia Rossi, and today I want to share...",
      completed: false,
      progress: 0
    },
    quickDive: {
      id: "activity_quick_dive_001",
      type: "quick_dive",
      title: "Quick Dive",
      description: "Essential active listening techniques and principles",
      blocks: [
        {
          id: "block_001",
          type: "text",
          content: "Active listening is more than just hearing words - it's about understanding, empathizing, and responding thoughtfully..."
        },
        {
          id: "block_002", 
          type: "quote",
          content: "The most basic of all human needs is the need to understand and be understood.",
          style: {
            backgroundColor: "#f3ecfd",
            textColor: "#2911a2"
          }
        }
      ],
      completed: true,
      estimatedTime: 8,
      estimatedTimeText: "8 min read",
      status: "completed",
      progress: 100,
      completedAt: "2024-01-15T14:30:00Z",
      icon: "book-open",
      actionButton: {
        text: "Review",
        state: "completed",
        icon: "check"
      },
      contentPreview: "Learn the core principles of active listening that transform ordinary conversations into meaningful connections..."
    },
    dailyDilemma: {
      id: "activity_daily_dilemma_001",
      type: "daily_dilemma",
      title: "Daily Dilemma",
      description: "Practice active listening in challenging customer scenarios",
      scenario: {
        title: "The Frustrated Guest",
        description: "A frustrated customer calls about a billing issue. How do you use active listening to de-escalate and resolve?",
        context: "Hotel customer service scenario"
      },
      choices: [
        {
          id: "choice_001",
          text: "Immediately apologize and offer a discount",
          explanation: "Quick solutions don't always address the underlying need",
          isCorrect: false,
          feedback: "While helpful, this doesn't demonstrate active listening. Try understanding first."
        },
        {
          id: "choice_002",
          text: "Listen fully, paraphrase their concern, then collaborate on solutions",
          explanation: "Active listening involves understanding before responding",
          isCorrect: true,
          feedback: "Perfect! You've shown empathy and understanding before problem-solving."
        }
      ],
      completed: false,
      estimatedTime: 10,
      estimatedTimeText: "10 min",
      status: "current",
      progress: 0,
      startedAt: undefined,
      icon: "message-circle",
      actionButton: {
        text: "Start",
        state: "current",
        icon: "arrow-right"
      },
      scenarioPreview: "A frustrated customer calls about a billing issue. How do you use active listening to de-escalate and resolve?"
    },
    inPractice: {
      id: "activity_in_practice_001",
      type: "in_practice",
      title: "In Practice",
      description: "Apply active listening skills with real-world exercises",
      tips: [
        {
          id: "tip_001",
          title: "Mirror their emotions",
          description: "Reflect the customer's emotional state to show understanding",
          icon: "heart",
          order: 1
        },
        {
          id: "tip_002",
          title: "Ask clarifying questions",
          description: "Use open-ended questions to uncover the real issue",
          icon: "help-circle",
          order: 2
        },
        {
          id: "tip_003",
          title: "Summarize before solving",
          description: "Confirm your understanding before proposing solutions",
          icon: "check-circle",
          order: 3
        }
      ],
      expertTakeaway: "Active listening isn't just a technique - it's a mindset that transforms every customer interaction into an opportunity for connection.",
      illustration: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&h=300&fit=crop",
      backgroundColor: "#f0f9ff",
      completed: false,
      estimatedTime: 6,
      estimatedTimeText: "6 min",
      status: "locked",
      progress: 0,
      startedAt: undefined,
      icon: "target",
      actionButton: {
        text: "Complete Daily Dilemma first",
        state: "locked",
        icon: "lock"
      },
      exercisePreview: "Practice techniques with interactive role-playing scenarios and get personalized feedback"
    }
  },
  learningObjectives: [
    "Understand the core principles of active listening",
    "Recognize barriers to effective listening",
    "Practice listening techniques in customer scenarios",
    "Apply active listening to improve customer satisfaction"
  ],
  tags: ["customer-service", "communication", "hospitality", "beginner"],
  targetAudience: "Customer service representatives, hospitality staff, and team leaders",
  difficulty: "beginner",
  progress: {
    completedActivities: ["activity_quick_dive_001"],
    totalProgress: 33,
    startedAt: "2024-01-15T14:25:00Z",
    timeSpent: 345
  },
  recap: {
    summary: "You've mastered the fundamentals of active listening that will transform your customer interactions.",
    keyTakeaways: [
      "Listen to understand, not just to respond",
      "Empathy creates connection and trust",
      "Clarifying questions reveal the real issue"
    ],
    nextSteps: [
      "Practice these techniques in your daily interactions",
      "Observe how customers respond to active listening",
      "Take the advanced Communication Skills course"
    ],
    relatedLessons: ["lesson_communication_002", "lesson_empathy_003"]
  },
  publishedAt: "2024-01-15T10:00:00Z",
  createdAt: "2024-01-10T09:00:00Z",
  updatedAt: "2024-01-15T10:00:00Z"
}