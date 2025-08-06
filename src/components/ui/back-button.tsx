"use client"

import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

interface BackButtonProps {
  className?: string
  href?: string
}

export function BackButton({ className, href }: BackButtonProps) {
  const router = useRouter()

  const handleClick = () => {
    if (href) {
      router.push(href)
    } else {
      router.back()
    }
  }

  return (
    <button
      onClick={handleClick}
      className={`fixed bg-primary-light flex flex-row  items-center justify-center left-4 top-4 overflow-clip  rounded-full shadow-lg size-10  z-20 ${className || ''}`}
      aria-label="Go back"
    > 
      <ArrowLeft className="w-6 h-6 text-default hover:animate-pulse" /> 
    </button>
  )
} 