"use client"

import { Play } from "lucide-react"
import type { ImageAsset } from "@/types/lesson"

interface VideoPreviewProps {
  thumbnail: ImageAsset
  title: string
  duration: string
  onPlay: () => void
}

export function VideoPreview({
  thumbnail,
  title,
  duration,
  onPlay
}: VideoPreviewProps) {
  return (
    <div className="relative">
      {/* Image Container */}
      <div 
        className="bg-center bg-cover bg-no-repeat flex flex-row gap-2 h-[182.802px] items-end justify-start p-[16px] relative rounded-[10px] w-[311px]"
        style={{ backgroundImage: `url('${thumbnail.url}')` }}
      >
        {/* Border overlay */}
        <div className="absolute border-[#ffffff] border-[5px] border-solid inset-[-2.5px] pointer-events-none rounded-[12.5px] shadow-[0px_4px_8px_0px_rgba(0,0,0,0.24)]" />
        
        {/* Play Button */}
        <button
          onClick={onPlay}
          className="relative shrink-0 size-10 bg-white/90 hover:bg-white/95 transition-all duration-300 rounded-full flex items-center justify-center shadow-lg hover:scale-110"
        >
          <Play className="w-6 h-6 ml-0.5 text-gray-900" fill="currentColor" />
        </button>
      </div>
    </div>
  )
}