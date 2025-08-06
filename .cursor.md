# Lesson User Flow - Product Requirements Document

## Project Overview

### Vision
Create a mobile-first lesson experience with expert videos and interactive activities using shadcn components and Figma design integration.

### Tech Stack
- **Frontend**: Next.js with React
- **UI Components**: shadcn/ui (maximize usage) Don't create the file, download the component using npx shadcn@latest add [component] Also there is a MCP for shadcn running at the moment for you to use. 
- **Icons**: Lucide React (replace all SVG elements)
- **Styling**: Tailwind CSS
- **Design Source**: Figma (read via MCP)
- **Development**: Claude Code with subagents

## User Flow
1. **Landing Page**: Lesson list/grid
2. **Lesson Selection**: Navigate to lesson with 4 activities
3. **Activity Progression**: Expert Video → Quick Dive → Daily Dilemma → In Practice
4. **Progress Tracking**: Mark activities as completed
5. **Recap**: Lesson summary and completion

## Activity Structure

### 1. Expert Video (1-1.5 min)
- Portrait video player
- Full-screen mobile option
- Progress tracking on completion

### 2. Quick Dive (READ)
- Text blocks, colored sections, cards
- Quotes and pro-tips
- Structured content with clear headers

### 3. Daily Dilemma (INTERACTIVE)
- Scenario presentation
- 2 choice options with feedback
- Story conclusion

### 4. In Practice (TIPS)
- 3 practical tips
- Expert takeaway
- Single color background with illustration

## Claude Code Instructions

### Primary Tasks

#### 1. Figma Integration
- **Read Figma Design**: Use MCP to extract design tokens, colors, spacing, typography
- **Component Mapping**: Identify which shadcn components match design elements
- **Asset Extraction**: Get illustrations, thumbnails, color values

#### 2. Global CSS Updates
- **Extract Variables**: Pull colors, fonts, spacing from Figma
- **Update global.css**: Apply design tokens to Tailwind CSS variables
- **Theme Configuration**: Ensure consistency across all components

#### 3. Component Development
- **Maximize shadcn Usage**: Use existing components (Card, Button, Badge, Progress, etc.)
- **Replace SVGs**: Convert all SVG elements to Lucide React icons
- **Custom Components**: Only create when shadcn doesn't provide solution

#### 4. JSON Template Updates
- **Structure**: Maintain lesson data format for backend
- **Content Types**: Support all 4 activity types
- **Progress Fields**: Include completion tracking data

### Subagent Strategy

#### Subagent 1: Design System Agent
- **Role**: Extract and apply design tokens
- **Tasks**: 
  - Read Figma design files
  - Update global.css with design variables
  - Map design elements to shadcn components

#### Subagent 2: Component Builder Agent  
- **Role**: Build UI components using shadcn
- **Tasks**:
  - Create lesson components with shadcn
  - Replace SVGs with Lucide icons
  - Ensure mobile-first responsive design

#### Subagent 3: Data Structure Agent
- **Role**: Manage JSON templates and data flow
- **Tasks**:
  - Update lesson JSON schema
  - Ensure proper data structure for all activities
  - Maintain progress tracking format

## Component Requirements

### Use shadcn Components
- **Card**: Lesson cards, activity containers
- **Button**: Navigation, choices, actions
- **Progress**: Activity completion indicators  
- **Badge**: Tags, status indicators
- **Separator**: Content dividers
- **ScrollArea**: Content sections
- **AspectRatio**: Video containers
- **Dialog**: Full-screen video modal

### Replace with Lucide Icons
- Play button → `Play`
- Check marks → `Check`
- Arrow navigation → `ChevronRight`, `ChevronLeft`
- Menu items → `Menu`, `X`
- Progress indicators → `Circle`, `CheckCircle`

## Mobile-First Design
- **Primary**: Mobile layout and interactions
- **Desktop**: Max-width container (`max-w-md mx-auto`) to maintain mobile experience
- **Touch-Friendly**: All interactive elements sized for mobile taps

## JSON Template Structure

```json
{
  "lesson": {
    "id": "string",
    "title": "string", 
    "expert": {
      "name": "string",
      "bio": "string",
      "avatar": "url"
    },
    "activities": {
      "expert_video": {
        "video_url": "string",
        "duration": "number",
        "completed": "boolean"
      },
      "quick_dive": {
        "blocks": "array",
        "completed": "boolean"
      },
      "daily_dilemma": {
        "scenario": "string",
        "choices": "array",
        "completed": "boolean"
      },
      "in_practice": {
        "tips": "array",
        "expert_takeaway": "string", 
        "completed": "boolean"
      }
    },
    "recap": {
      "summary": "string"
    }
  }
}
```

## Development Priorities

### Phase 1: Foundation
1. Read Figma design and extract tokens
2. Update global.css with design variables
3. Set up base shadcn components

### Phase 2: Components  
1. Build lesson card using shadcn Card
2. Create video player with AspectRatio
3. Develop activity containers with shadcn components
4. Replace all icons with Lucide React

### Phase 3: Integration
1. Connect components with JSON data structure
2. Implement progress tracking
3. Test mobile responsiveness

## Key Success Criteria

- **shadcn First**: Use shadcn components wherever possible
- **Figma Fidelity**: Match design exactly using extracted tokens
- **Mobile Optimized**: Touch-friendly, fast-loading mobile experience
- **Icon Consistency**: All icons from Lucide React library
- **Data Ready**: JSON structure ready for backend integration

## Quality Checklist

- [ ] Figma design tokens extracted and applied
- [ ] global.css updated with design variables
- [ ] All components use shadcn where possible
- [ ] All SVGs replaced with Lucide icons
- [ ] Mobile-first responsive design
- [ ] JSON template updated and validated
- [ ] 4 activities work in sequence
- [ ] Progress tracking functional