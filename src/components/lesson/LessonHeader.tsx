"use client"

import { Clock } from "lucide-react"


interface LessonHeaderProps {
  title: string
  subtitle: string
  duration: string

  author: string
  onWhatsInItForMe?: () => void
}

export function LessonHeader({
  title,
  subtitle,
  duration,

  author,
  onWhatsInItForMe
}: LessonHeaderProps) {
  return (
    <div className="flex flex-col gap-4 items-center justify-start ">
      {/* Description */}
      <div className="flex flex-col gap-2 items-center justify-center text-center  w-full px-8">
        {/* Subtitle */}
        <div className="flex flex-col items-center justify-start ">

          <p className="block text-default font-bold text-2xl">{title}</p>


          <caption className="block font-medium text-medium ">by {author}</caption>

        </div>

        {/* Subtitle */}

        <p className="block text-default text-xl font-extrabold">{subtitle}</p>


      </div>

      {/* Container */}
      <div className="flex flex-row gap-3 items-center justify-start">
        {/* Duration */}
        <div className="flex flex-row gap-1 items-center justify-start">

          <Clock className="w-4 h-4 text-primary" />


          <caption className="block text-primary font-medium ">{duration}</caption>

        </div>

        {/* What's in it for me */}
        <button
          onClick={onWhatsInItForMe}
          className="flex flex-col font-medium justify-center leading-[0] relative text-primary-dark text-[12px] text-left text-nowrap whitespace-pre hover:underline"
        >
          <p  >
            what's in it for me
          </p>
        </button>
      </div>
    </div>
  )
}
