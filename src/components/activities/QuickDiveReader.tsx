"use client"

import React from 'react'
import { ArrowRight, Lightbulb, CheckCircle, AlertTriangle, X } from 'lucide-react'
import { BackButton } from '@/components/ui'

// Types for Quick Dive content sections
export interface QuickDiveSection {
  id: string
  type: string
  title?: string
  content?: string
  subtitle?: string
  highlights?: string[]
  blocks?: any[]
  quote?: string
  author?: string
  insight?: string
  techniques?: any[]
  barriers?: any[]
  highlight?: string
  scenario?: any
  callout?: string
  takeaways?: string[]
  nextActivity?: any
  [key: string]: any
}

export interface QuickDiveContent {
  title: string
  subtitle: string
  sections: QuickDiveSection[]
  metadata?: {
    readingLevel?: string
    keyTerms?: string[]
    learningObjectives?: string[]
  }
}

export interface Lesson {
  id: string
  title: string
  description: string
  expert: {
    id: string
    name: string
    title?: string
    company?: string
  }
}

export interface Activity {
  id: string
  type: string
  title: string
  description: string
  estimatedTime: number
  estimatedTimeText: string
  status: 'not_started' | 'current' | 'completed' | 'locked'
}

export interface QuickDiveReaderProps {
  content: QuickDiveContent
  lesson: Lesson
  activity: Activity
  className?: string
  href?: string
}

export function QuickDiveReader({ 
  content, 
  lesson, // TODO: Used for lesson context/navigation
  activity, // TODO: Used for progress tracking
  className = "",
  href
}: QuickDiveReaderProps) {
  
  // Debug: Log the content structure
  console.log('QuickDiveReader content:', content)
  console.log('QuickDiveReader sections:', content?.sections)

  // Helper function to render different section types based on Figma design
  const renderSection = (section: QuickDiveSection, index: number) => {
    const key = `${section.id}-${index}`
    
    switch (section.type) {
      case 'intro':
        return (
          <div key={key} className="space-y-1">
            <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-[18px] leading-[24px] text-[#1a1a1a]">
              {section.title}
            </h2>
            <p className="font-['Plus_Jakarta_Sans'] font-normal text-[14px] leading-[24px] tracking-[0.28px] text-[#1a1a1a]">
              {section.content}
            </p>
          </div>
        )
      
      case 'content_block':
        return (
          <div key={key} className="space-y-1">
            <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-[18px] leading-[24px] text-[#1a1a1a]">
              {section.title}
            </h2>
            <p className="font-['Plus_Jakarta_Sans'] font-normal text-[14px] leading-[24px] tracking-[0.28px] text-[#1a1a1a]">
              {section.content}
            </p>
            {section.blocks && (
              <div className="bg-[#d6fff5] rounded-2xl p-4 space-y-1">
                <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-[18px] leading-[28px] text-[#1a1a1a]">
                  {section.blocks[0]?.title || "Examples:"}
                </h3>
                <ul className="list-disc ml-[18px] space-y-0">
                  {section.blocks.map((block: any, blockIndex: number) => (
                    <li key={blockIndex} className="font-['Plus_Jakarta_Sans'] font-medium text-[12px] leading-[18px] tracking-[0.24px] text-[#1a1a1a]">
                      {block.description || block.tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )
      
      case 'techniques_section':
        return (
          <div key={key} className="bg-[#f3ecfd] rounded-3xl p-6 space-y-6">
            <div className="space-y-1">
              <h2 className="font-['Plus_Jakarta_Sans'] font-extrabold text-[18px] leading-[24px] text-[#1a1a1a]">
                {section.title}
              </h2>
              <p className="font-['Plus_Jakarta_Sans'] font-normal text-[14px] leading-[24px] tracking-[0.28px] text-[#1a1a1a]">
                {section.subtitle}
              </p>
            </div>
            {section.techniques && section.techniques.length > 0 && (
              <div className="flex flex-col gap-5">
                {section.techniques.map((technique: any, techIndex: number) => (
                  <div key={techIndex} className="bg-[#2e0a61] rounded-2xl p-4 space-y-2">
                    <div className="font-['Plus_Jakarta_Sans'] font-medium text-[12px] leading-[18px] tracking-[0.24px] text-[#ffffff]">
                      {techIndex + 1}/{section.techniques?.length || 0}
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-['Plus_Jakarta_Sans'] font-extrabold text-[18px] leading-[24px] text-[#ffffff]">
                        {technique.name}:
                      </h3>
                      <p className="font-['Plus_Jakarta_Sans'] font-medium text-[12px] leading-[18px] tracking-[0.5px] text-[#ffffff]">
                        {technique.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )
      
      case 'expert_quote':
        return (
          <div key={key} className="flex flex-col items-center py-10 space-y-4">
            <div className="font-['Plus_Jakarta_Sans'] font-bold text-[46px] leading-[72px] text-[#5a14bd]">
              "
            </div>
            <blockquote className="font-['Plus_Jakarta_Sans'] font-bold text-[25px] leading-[40px] text-[#5a14bd] text-center max-w-[269px]">
              {section.quote}
            </blockquote>
            <div className="w-[36px] h-px bg-[#2e0a61]"></div>
            <cite className="font-['Plus_Jakarta_Sans'] font-medium text-[12px] leading-[18px] tracking-[0.24px] text-[#333333]">
              {section.author}
            </cite>
          </div>
        )
      
      case 'pro_tip':
        return (
          <div key={key} className="bg-[#2e0a61] rounded-tl-[24px] rounded-tr-[24px] pt-0 pb-28 relative">
            <div className="bg-[#fffcf5] rounded-3xl p-10 pb-10 pt-16 space-y-3 relative -mb-8">
              <div className="absolute top-[-56px] left-1/2 transform -translate-x-1/2 w-24 h-24 bg-center bg-contain bg-no-repeat">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-yellow-400 to-orange-400 flex items-center justify-center">
                  <Lightbulb className="w-12 h-12 text-white" />
                </div>
              </div>
              <div className="text-center space-y-4">
                <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-[25px] leading-[40px] text-[#3d2d00]">
                  {section.title}
                </h3>
                <p className="font-['Plus_Jakarta_Sans'] font-medium text-[14px] leading-[24px] text-[#1a1a1a]">
                  {section.content}
                </p>
              </div>
            </div>
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
              <button className="bg-white rounded-full w-16 h-16 flex items-center justify-center shadow-[0px_4px_40px_0px_rgba(0,0,0,0.16)] rotate-90">
                <ArrowRight className="w-10 h-10 text-[#1a1a1a]" />
              </button>
            </div>
          </div>
        )
      
      case 'warning_section':
        return (
          <div key={key} className="bg-orange-50 border border-orange-200 rounded-2xl p-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-4 h-4 text-orange-600" />
              </div>
              <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-[18px] leading-[28px] text-orange-900">
                {section.title}
              </h3>
            </div>
            <p className="font-['Plus_Jakarta_Sans'] font-normal text-[14px] leading-[24px] text-orange-800">
              {section.content}
            </p>
            {section.barriers && (
              <ul className="space-y-2">
                {section.barriers.map((barrier: string, barrierIndex: number) => (
                  <li key={barrierIndex} className="flex items-start gap-3">
                    <X className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
                    <span className="font-['Plus_Jakarta_Sans'] font-medium text-[12px] leading-[18px] text-orange-800">
                      {barrier}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )
      
      case 'summary':
        return (
          <div key={key} className="bg-[#d6fff5] rounded-2xl p-4 space-y-4">
            <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-[18px] leading-[28px] text-[#1a1a1a]">
              {section.title}
            </h3>
            <ul className="space-y-2">
              {section.takeaways?.map((takeaway: string, takeawayIndex: number) => (
                <li key={takeawayIndex} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="font-['Plus_Jakarta_Sans'] font-medium text-[12px] leading-[18px] text-[#1a1a1a]">
                    {takeaway}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )
      
      default:
        return null
    }
  }

  // Safety check for content
  if (!content) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-lg text-muted-foreground">Content not available</p>
      </div>
    )
  }

  return (
    <div className={`bg-white flex flex-col gap-8 ${className}`}>
      {/* Back Button */}
      <BackButton className="top-12" href={href} />

      {/* Hero Illustration */}
      <div className="w-full aspect-[390/294] bg-gradient-to-br from-blue-100 to-purple-100 bg-center bg-contain bg-no-repeat">
        {/* Placeholder for illustration */}
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-6xl">🎯</div>
        </div>
      </div>

      {/* Content Container */}
      <div className="flex flex-col gap-8 px-6">
        {/* Content Header */}
        <div className="space-y-1 text-[#1a1a1a]">
          <h1 className="font-['Plus_Jakarta_Sans'] font-extrabold text-[18px] leading-[24px]">
            {content.title}
          </h1>
          <p className="font-['Plus_Jakarta_Sans'] font-normal text-[14px] leading-[24px] tracking-[0.28px]">
            {content.subtitle}
          </p>
        </div>

        {/* Content Sections */}
        <div className="space-y-8">
          {content.sections?.map((section, index) => renderSection(section, index))}
        </div>
      </div>
    </div>
  )
}