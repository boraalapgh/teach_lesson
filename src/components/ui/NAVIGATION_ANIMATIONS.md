# Navigation Controls with Animations

## Overview

The `NavigationControls` component now includes smooth animations powered by Framer Motion. These animations provide a polished user experience across all exercise types.

## Features

### NavigationControls Animations
- **Button Hover Effects**: Scale animation on hover (1.05x)
- **Button Tap Effects**: Scale animation on tap (0.95x)
- **Pagination Animations**: Smooth transitions when step numbers change
- **Container Entrance**: Fade-in and slide-up animation on mount
- **Complete Button**: Special animation for the final step

### Slide Transitions
- **Direction-aware**: Animations respect forward/backward navigation
- **Spring Physics**: Natural, bouncy transitions using spring animation
- **Opacity Transitions**: Smooth fade effects for content changes

## Usage

### Basic NavigationControls
```tsx
import { NavigationControls } from "@/components/ui"

<NavigationControls
  currentStep={1}
  totalSteps={4}
  onNext={handleNext}
  onPrevious={handlePrevious}
  onComplete={handleComplete}
  nextButtonText="Continue"
  completeButtonText="Finish"
/>
```

### With Slide Animations
```tsx
import { motion, AnimatePresence } from "framer-motion"

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 300 : -300,
    opacity: 0
  })
}

const [direction, setDirection] = useState(0)

const handleNext = () => {
  setDirection(1)
  // Update step
}

const handlePrevious = () => {
  setDirection(-1)
  // Update step
}

<AnimatePresence mode="wait" custom={direction}>
  <motion.div
    key={currentStep}
    custom={direction}
    variants={slideVariants}
    initial="enter"
    animate="center"
    exit="exit"
    transition={{
      x: { type: "spring", stiffness: 300, damping: 30 },
      opacity: { duration: 0.2 }
    }}
  >
    {/* Your content */}
  </motion.div>
</AnimatePresence>
```

## Implementation Examples

### DilemmaStory Component
The `DilemmaStory` component demonstrates:
- Slide transitions between anecdote, dilemma, choices, and outcome screens
- Direction-aware animations
- Avatar entrance animation
- Content fade-in effects

### ExampleWithNavigation Component
A reusable example showing:
- Multi-step navigation
- Custom step content
- Consistent animation patterns
- Complete/Next button logic

## Animation Configuration

### Spring Animation Settings
- **Stiffness**: 300 (controls bounce)
- **Damping**: 30 (controls oscillation)
- **Duration**: 0.2-0.3s (smooth but not slow)

### Timing
- **Button animations**: 0.2s
- **Content transitions**: 0.3s
- **Entrance animations**: 0.3s with delays

## Best Practices

1. **Consistent Direction**: Always set direction before state changes
2. **AnimatePresence**: Use `mode="wait"` for clean transitions
3. **Key Props**: Use unique keys for each step to trigger animations
4. **Performance**: Keep animations lightweight and smooth
5. **Accessibility**: Ensure animations don't interfere with screen readers

## Customization

You can customize animations by:
- Adjusting spring stiffness/damping values
- Changing transition durations
- Modifying scale factors for hover/tap effects
- Adding custom variants for different content types

## Browser Support

All animations use CSS transforms and opacity for optimal performance across modern browsers. 