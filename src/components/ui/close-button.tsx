
"use client"

import {  X } from "lucide-react"
import { useRouter } from "next/navigation"

interface CloseButtonProps {
  className?: string
  onClick?: () => void
}

export function CloseButton({ className, onClick }: CloseButtonProps) {
  const router = useRouter()



  return (
    <button
      onClick={onClick}
      className={`absolute bg-primary-light flex flex-row gap-xs items-center justify-center left-md overflow-clip p-xs rounded-full shadow-lg size-10 top-lg z-20 ${className || ''}`}
      aria-label="Go back"
    >
      <div className="overflow-clip relative shrink-0 size-6 hover:animate-pulse">
        <X className="w-6 h-6 text-icon-default" />
      </div>
    </button>
  )
} 