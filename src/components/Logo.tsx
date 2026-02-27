import { GraduationCap } from 'lucide-react'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  showSubtitle?: boolean
  className?: string
}

export default function Logo({ size = 'md', showSubtitle = true, className = '' }: LogoProps) {
  const iconSizes = { sm: 20, md: 28, lg: 40 }
  const textSizes = { sm: 'text-lg', md: 'text-xl', lg: 'text-3xl' }
  const subtitleSizes = { sm: 'text-[10px]', md: 'text-xs', lg: 'text-sm' }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center justify-center rounded-lg bg-primary p-1.5">
        <GraduationCap size={iconSizes[size]} className="text-primary-foreground" />
      </div>
      <div className="flex flex-col">
        <span className={`${textSizes[size]} font-bold tracking-tight text-foreground leading-tight`}>
          Study<span className="text-primary">Shift</span>
        </span>
        {showSubtitle && (
          <span className={`${subtitleSizes[size]} text-muted-foreground leading-none`}>
            Work-Study Management
          </span>
        )}
      </div>
    </div>
  )
}
