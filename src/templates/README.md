# Lesson Overview Page JSON Templates

This directory contains comprehensive JSON templates, schemas, and sample data for the Teach Studio lesson overview page. All templates are based on the Figma design specifications and include complete data structures for lesson management, progress tracking, and user interactions.

## 📁 Files Overview

### Core Templates
- **`lesson-overview.json`** - Complete lesson overview page data matching Figma design
- **`expert-profile-sample.json`** - Expert profile data for Zayn Ellis example
- **`activity-progress-sample.json`** - Sample user progress through lesson activities

### JSON Schemas  
- **`activity-progress-schema.json`** - Schema for activity progress tracking
- **`expert-profile-schema.json`** - Schema for expert profile information
- **`progress-update-schema.json`** - Schema for real-time progress updates

### API & Integration
- **`lesson-overview-api.json`** - Complete API specification for lesson overview
- **`progress-update-samples.json`** - Sample payloads for progress tracking
- **`index.ts`** - TypeScript module with utilities and type exports

## 🎯 Key Features

### Lesson Overview Page Data
The main template includes:
- **Lesson Information**: Title, subtitle, description, duration, difficulty
- **Expert Profile**: Comprehensive expert data with credentials and social proof
- **Video Preview**: Thumbnail, playback controls, accessibility features
- **Activity Progress**: Status tracking for Quick Dive, Daily Dilemma, In Practice
- **Navigation**: Breadcrumbs, back buttons, page actions
- **User Actions**: Recap, share, bookmark functionality

### Progress Tracking System
- **Real-time Updates**: Activity start, progress, and completion events
- **User Interactions**: Click, scroll, video playback, bookmark actions
- **Session Management**: Device info, performance metrics, session lifecycle
- **Analytics**: Engagement scoring, completion quality metrics

### Expert Profile Management
- **Personal Information**: Names, titles, company details
- **Professional Credentials**: Education, certifications, achievements  
- **Media Assets**: Profile images, avatars, background images
- **Social Proof**: Ratings, testimonials, lesson statistics
- **Expertise Areas**: Primary and secondary skill categorization

## 🛠️ Usage Examples

### Loading Lesson Overview Data
```typescript
import { LESSON_OVERVIEW_TEMPLATE } from './templates'

// Use template as base for API response
const lessonData = {
  ...LESSON_OVERVIEW_TEMPLATE,
  // Override with actual data
  lessonOverview: {
    ...LESSON_OVERVIEW_TEMPLATE.lessonOverview,
    id: actualLessonId
  }
}
```

### Tracking Progress Updates
```typescript
import { createProgressUpdate } from './templates'

// Track activity start
const startUpdate = createProgressUpdate(
  'lesson_active_listening_001',
  'user_12345', 
  'activity_daily_dilemma_001',
  'daily_dilemma',
  'start'
)

// Send to analytics endpoint
await fetch('/api/lessons/progress', {
  method: 'POST',
  body: JSON.stringify(startUpdate)
})
```

### Validating Data Structures
```typescript
import { validateLessonOverview } from './templates'

const apiResponse = await fetch('/api/lessons/123/overview')
const data = await apiResponse.json()

if (validateLessonOverview(data)) {
  // Data is valid, safe to use
  renderLessonOverview(data)
} else {
  // Handle invalid data
  showErrorMessage()
}
```

## 📊 Data Structure Overview

### Activity Status Flow
```
not_started → current → completed
     ↓
   locked (for dependent activities)
```

### Progress Calculation
- **Overall Progress**: `(completedActivities / totalActivities) * 100`
- **Time Estimation**: Based on activity duration and current progress
- **Completion Gating**: Sequential unlocking of activities

### User Interaction Events
- **Navigation**: Page enter/exit, scroll position tracking
- **Video**: Play, pause, seek, completion events  
- **Activities**: Start, progress updates, completion with scores
- **Social**: Bookmark, share, rating actions

## 🔄 Real-time Features

### WebSocket Events
- `lesson.progress.updated` - Activity progress changes
- `lesson.activity.completed` - Activity completion events
- `lesson.bookmark.changed` - Bookmark status updates

### Caching Strategy
- **Lesson Overview**: 5-minute TTL, invalidate on lesson updates
- **User Progress**: 1-minute TTL, invalidate on progress updates  
- **Expert Profile**: 1-hour TTL, invalidate on expert data changes

## 🎨 Figma Design Alignment

The templates precisely match the Figma design specifications:

### Layout Elements
- **Header**: Lesson title, subtitle, expert attribution
- **Video Section**: Thumbnail with play button, duration display
- **Activities Grid**: Three cards with status indicators and action buttons
- **Progress Bar**: Visual completion indicator with percentage
- **Expert Profile**: Photo, credentials, quote, experience details

### Status Indicators
- ✅ **Completed**: Green checkmark, "Review" button
- ➡️ **Current**: Blue arrow, "Start" or "Continue" button  
- 🔒 **Locked**: Gray lock icon, disabled state with tooltip

### Responsive Design
- **Desktop**: Full layout with side-by-side content
- **Mobile**: Stacked layout with touch-optimized controls
- **Tablet**: Hybrid layout adapting to screen orientation

## 🧪 Testing & Validation

### JSON Schema Validation
All templates include comprehensive JSON schemas for validation:
```bash
# Validate template data
ajv validate -s activity-progress-schema.json -d activity-progress-sample.json
```

### TypeScript Type Checking
Types are exported and can be used for compile-time validation:
```typescript
import type { LessonOverview } from './templates'

function processLesson(lesson: LessonOverview) {
  // TypeScript ensures data structure compliance
}
```

### Sample Data Testing
Each template includes realistic sample data that can be used for:
- **Component Development**: Storybook stories with real data
- **API Testing**: Mock responses for integration tests
- **User Acceptance Testing**: Realistic scenarios for QA validation

## 🚀 Integration Patterns

### API Response Format
```json
{
  "success": true,
  "data": {
    "lesson": { /* LessonOverview */ },
    "expert": { /* ExpertProfile */ },
    "progress": { /* UserProgress */ },
    "interactions": { /* InteractionHistory */ }
  },
  "meta": {
    "cached": true,
    "lastUpdated": "2024-01-15T14:35:00Z"
  }
}
```

### Error Handling
```json
{
  "success": false,
  "error": {
    "code": "LESSON_NOT_FOUND",
    "message": "Lesson not found",
    "action": "redirect_to_lessons"
  }
}
```

### Progress Update Batching
```json
{
  "updates": [
    { "type": "activity_progress", /* ... */ },
    { "type": "interaction", /* ... */ },
    { "type": "session_heartbeat", /* ... */ }
  ]
}
```

This comprehensive template system ensures consistent data structures, robust progress tracking, and seamless integration with the lesson overview page functionality.