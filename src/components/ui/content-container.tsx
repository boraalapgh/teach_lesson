"use client"

import { ReactNode } from "react"

interface ContentContainerProps {
  children: ReactNode
  className?: string
  padding?: 'none' | 'sm' | 'md' | 'lg'
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl' | 'full'
  background?: 'transparent' | 'white' | 'light' | 'dark'
  rounded?: boolean
  shadow?: boolean
}

export function ContentContainer({
  children,
  className = "",
  padding = 'md',
  maxWidth = '4xl',
  background = 'transparent',
  rounded = false,
  shadow = false
}: ContentContainerProps) {
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  }

  const maxWidthClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    '4xl': 'max-w-4xl',
    full: 'max-w-full'
  }

  const backgroundClasses = {
    transparent: '',
    white: 'bg-white',
    light: 'bg-gray-50',
    dark: 'bg-gray-900'
  }

  const roundedClasses = rounded ? 'rounded-lg' : ''
  const shadowClasses = shadow ? 'shadow-lg' : ''

  return (
    <div className={`
      w-full mx-auto
      ${paddingClasses[padding]}
      ${maxWidthClasses[maxWidth]}
      ${backgroundClasses[background]}
      ${roundedClasses}
      ${shadowClasses}
      ${className}
    `}>
      {children}
    </div>
  )
} 