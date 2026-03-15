'use client'

interface StepProgressProps {
  current: number
  total: number
}

export function StepProgress({ current, total }: StepProgressProps) {
  const progress = (current / total) * 100

  return (
    <div className="w-full space-y-3">
      <div className="w-full h-2 bg-border/40 rounded-full overflow-hidden backdrop-blur-sm">
        <div
          className="h-full bg-primary transition-all duration-500 ease-out shadow-lg"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="flex justify-between items-center px-1">
        <span className="text-xs font-semibold text-foreground/60">Step {current} of {total}</span>
        <span className="text-xs font-semibold text-primary">{Math.round(progress)}% complete</span>
      </div>
    </div>
  )
}
