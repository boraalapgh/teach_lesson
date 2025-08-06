"use client"

export interface AppHeaderProps {
  title?: string
  className?: string
}

export function AppHeader({ title = "Strivewise", className }: AppHeaderProps) {
  return (
    <div className={`bg-primary-light box-border content-stretch flex flex-col items-start justify-start p-0 relative shrink-0 w-full ${className || ''}`}>
     

      {/* App Header */}
      <div className="box-border content-stretch flex flex-row gap-4 h-14 items-center justify-start px-4 py-[13px] relative shrink-0 w-full">
        {/* Left spacer */}
        <div className="basis-0 box-border content-stretch flex flex-row gap-2.5 grow items-start justify-start min-h-px min-w-px p-0 shrink-0" />
        
        {/* Center - App Title and Logo */}
        <div className="h-10 relative shrink-0 flex items-center gap-3">
          {/* Logo/Avatar placeholder */}
          <div className="h-[30px] w-[32.571px] rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-white/80" />
          </div>
          
          {/* App Title */}
          <div className="font-bold leading-[36px] not-italic text-[#2911a2] text-[22px] text-left whitespace-nowrap">
            {title}
          </div>
        </div>
        
        {/* Right spacer */}
        <div className="basis-0 box-border content-stretch flex flex-row gap-2.5 grow items-center justify-end min-h-px min-w-px p-0 shrink-0" />
      </div>
    </div>
  )
}