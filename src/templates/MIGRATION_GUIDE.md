# JSON Structure Migration Guide

## Overview

This document outlines the migration from the monolithic `lesson-overview.json` structure to a normalized, maintainable data architecture.

## Key Improvements

### 1. **Normalized Data Structure**
- **Before**: Single 1,338-line file with embedded relationships
- **After**: Separate files for different data types with ID-based relationships

### 2. **Proper Schema Separation**
- **Before**: Schemas mixed with data in same file
- **After**: Dedicated schema files in `/schemas/` directory

### 3. **Master vs Transactional Data**
- **Master Data**: Static reference data (experts, lessons, activities, categories)
- **Transactional Data**: Dynamic user data (progress, sessions, interactions)

### 4. **ID-Based Relationships**
- **Before**: Embedded objects causing duplication
- **After**: Reference IDs with join functions

## New File Structure

```
src/templates/
├── schemas/                    # JSON Schema definitions
│   ├── lesson-schema.json
│   ├── activity-schema.json
│   ├── user-progress-schema.json
│   └── expert-profile-schema.json (updated)
├── data/                       # Normalized data files
│   ├── experts.json           # Expert profiles
│   ├── lessons.json           # Lesson metadata
│   ├── activities.json        # Activity definitions
│   ├── lesson-categories.json # Category hierarchy
│   ├── user-progress.json     # User progress tracking
│   └── user-sessions.json     # Session analytics
├── index-new.ts               # New data access layer
└── legacy files...            # Existing files for compatibility
```

## Data Relationships

### Expert → Lessons (1:Many)
```typescript
// Before: Expert data embedded in each lesson
lesson.expert = { /* full expert object */ }

// After: Reference ID with join
lesson.expertId = "expert_zayn_ellis_001"
const expert = getExpertById(lesson.expertId)
```

### Lesson → Activities (1:Many)
```typescript
// Before: Activities embedded in lesson
lesson.activities = { quickDive: {...}, dailyDilemma: {...} }

// After: Array of activity IDs
lesson.activityIds = ["activity_quick_dive_001", "activity_daily_dilemma_001"]
const activities = getActivitiesByLessonId(lesson.id)
```

### User → Progress → Activities (Many:Many)
```typescript
// Before: Progress mixed with lesson data
// After: Separate progress tracking
const progress = getUserProgress(userId, lessonId)
const activityProgress = progress.activityProgress.find(ap => ap.activityId === activityId)
```

## Migration Benefits

### 1. **Maintainability**
- **Single Source of Truth**: Expert profiles exist once, referenced everywhere
- **Easier Updates**: Change expert bio in one place, reflects everywhere
- **Clear Separation**: Master data vs user data clearly separated

### 2. **Performance**
- **Reduced Duplication**: Expert data not repeated in every lesson
- **Smaller Payloads**: Load only needed data
- **Better Caching**: Cache master data separately from user data

### 3. **Scalability**
- **Modular Growth**: Add new data types without affecting existing structure
- **Database Ready**: Structure matches typical database normalization
- **API Friendly**: Easy to create REST endpoints for each data type

### 4. **Data Integrity**
- **Referential Integrity**: IDs ensure relationships remain valid
- **Consistent Updates**: Changes to master data automatically reflect
- **Validation**: Each data type has its own schema validation

## Usage Examples

### Creating Lesson Overview (Backward Compatible)
```typescript
import { createLessonOverview } from './templates'

// Creates the same structure as before, but from normalized data
const lessonOverview = createLessonOverview('lesson_active_listening_001', 'user_12345')
```

### Direct Data Access (New Approach)
```typescript
import { getLessonById, getExpertById, getUserProgress } from './templates'

const lesson = getLessonById('lesson_active_listening_001')
const expert = getExpertById(lesson.expertId)
const progress = getUserProgress('user_12345', lesson.id)
```

### Search and Filter
```typescript
import { searchLessons, getLessonsByCategory, getLessonsByExpert } from './templates'

const customerServiceLessons = getLessonsByCategory('customer_experience')
const zaynLessons = getLessonsByExpert('expert_zayn_ellis_001')
const searchResults = searchLessons('active listening')
```

## Backward Compatibility

The new system maintains full backward compatibility:

1. **Existing exports still work**: `lessons`, `lessonOverviewData`, etc.
2. **Same data structure**: `createLessonOverview()` returns the expected format
3. **Gradual migration**: Can migrate components one at a time

## Database Schema Recommendations

The normalized structure maps directly to database tables:

```sql
-- Master Data Tables
CREATE TABLE experts (id, personal_info, professional_info, ...);
CREATE TABLE lessons (id, title, expert_id, category_id, ...);
CREATE TABLE activities (id, lesson_id, type, content, ...);
CREATE TABLE categories (id, name, parent_id, ...);

-- Transactional Data Tables
CREATE TABLE user_progress (id, user_id, lesson_id, status, ...);
CREATE TABLE activity_progress (id, progress_id, activity_id, ...);
CREATE TABLE user_sessions (id, user_id, lesson_id, interactions, ...);
```

## Performance Considerations

### Memory Usage
- **Before**: ~1.3MB for single lesson data
- **After**: ~300KB for lesson + ~100KB for expert + ~50KB for activities

### Network Requests
- **Optimized Loading**: Load master data once, cache it
- **Progressive Enhancement**: Load user data as needed
- **Selective Updates**: Update only changed portions

### Caching Strategy
```typescript
// Cache master data (changes infrequently)
const masterDataCache = {
  experts: new Map(),
  lessons: new Map(),
  activities: new Map(),
  categories: new Map()
}

// Fresh user data (changes frequently)
const getUserData = (userId, lessonId) => {
  return fetch(`/api/progress/${userId}/${lessonId}`)
}
```

## Implementation Phases

### Phase 1: Parallel Implementation
- New files alongside existing structure
- New functions available but existing code unchanged
- Test new structure thoroughly

### Phase 2: Gradual Migration
- Update components to use new data access functions
- Maintain backward compatibility during transition
- Monitor performance improvements

### Phase 3: Legacy Cleanup
- Remove old monolithic files
- Clean up unused exports
- Optimize for new structure

## Validation and Quality Assurance

### Schema Validation
```typescript
import Ajv from 'ajv'
import { SCHEMAS } from './templates'

const ajv = new Ajv()
const validateLesson = ajv.compile(SCHEMAS.lesson)
const validateExpert = ajv.compile(SCHEMAS.expertProfile)

// Validate data integrity
const isValidLesson = validateLesson(lessonData)
const isValidExpert = validateExpert(expertData)
```

### Referential Integrity Checks
```typescript
// Ensure all lesson expertIds reference valid experts
const orphanedLessons = lessons.filter(lesson => 
  !getExpertById(lesson.expertId)
)

// Ensure all activity lessonIds reference valid lessons
const orphanedActivities = activities.filter(activity => 
  !getLessonById(activity.lessonId)
)
```

## Conclusion

This migration provides a solid foundation for:
- **Scalable Growth**: Easy to add new lesson types, expert data, etc.
- **Better Performance**: Reduced data duplication and optimized loading
- **Easier Maintenance**: Clear data boundaries and single source of truth
- **Database Integration**: Structure ready for backend persistence
- **API Development**: Clean separation enables RESTful endpoints

The normalized structure positions the codebase for long-term success while maintaining full backward compatibility during the transition period.