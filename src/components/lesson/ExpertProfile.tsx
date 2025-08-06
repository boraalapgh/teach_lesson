"use client"

import { Award, Building2, Quote } from "lucide-react"
import type { ExpertProfile } from "@/types/lesson"

interface ExpertProfileProps {
  name: string
  title: string
  bio: string
  quote: string
  experienceText: string
  avatar: string | {
    url: string
    alt: string
  }
}

export function ExpertProfile({
  name,
  title,
  bio,
  quote,
  experienceText,
  avatar
}: ExpertProfileProps) {
  return (
    <div className="bg-surface-primary-light flex flex-col gap-2 h-[197px] items-start justify-start px-10 py-6 relative w-full">
      <div className="flex flex-col gap-2 items-start justify-start w-full">
        {/* Name */}
        <div className=" leading-[0] relative text-left w-full text-medium text-heading-5 leading-heading-5 font-jakarta font-extrabold">
          <p className="block">{name}</p>
        </div>
        
        {/* Details */}
        <div className="flex flex-col gap-3 items-end justify-start w-full">
          {/* Experience */}
          <div className="flex flex-row gap-2 items-start justify-start leading-[0] text-left w-full">
            <div className="font-normal relative text-nowrap text-icon-primary-default text-[12.734px] font-jakarta">
              <Award className="w-3 h-3" />
            </div>
            <div className="basis-0  grow min-h-px min-w-px relative shrink-0 text-medium text-caption leading-caption font-jakarta font-regular tracking-[0.24px]">
              <p className="leading-[18px] whitespace-pre-wrap">
                <span className="font-normal">More than</span>
                <span className="font-bold">{` ${experienceText.split(' ')[0]} years `}</span>
                <span className="font-normal">of experience in </span>
                <span className="font-bold tracking-[0.24px]">
                  {experienceText.split(' ').slice(-2).join(' ')}
                </span>
              </p>
            </div>
          </div>
          
          {/* Title */}
          <div className="flex flex-row gap-2 items-center justify-start leading-[0] text-left w-full">
            <div className="font-normal relative text-nowrap text-icon-primary-default text-[12.734px] font-jakarta">
              <Building2 className="w-3 h-3" />
            </div>
            <div className="basis-0 font-medium grow min-h-px min-w-px relative shrink-0 text-medium text-caption leading-caption font-jakarta font-regular tracking-[0.24px]">
              <p className="leading-[18px] text-[12px]">
                <span className="font-bold tracking-[0.24px]">
                  {title.split(' at ')[0]}
                </span>
                <span className="tracking-[0.24px]">{` at ${title.split(' at ')[1] || ''}`}</span>
              </p>
            </div>
          </div>
          
          {/* Quote */}
          <div className="flex flex-row gap-2 items-start justify-start leading-[0] text-left w-full">
            <div className="font-normal relative text-nowrap text-icon-primary-default text-[12.734px] font-jakarta">
              <Quote className="w-3 h-3" />
            </div>
            <div className="basis-0 flex flex-col font-medium grow justify-center min-h-px min-w-px relative shrink-0 text-medium text-caption leading-caption font-jakarta font-regular tracking-[0.24px]">
              <p className="block leading-[18px]">{`"${quote}"`}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}