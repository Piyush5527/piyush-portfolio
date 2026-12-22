import { Sparkles, Sparkle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export function ParticleToggle({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  const label = paused ? 'Start seasonal particles' : 'Stop seasonal particles'
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-[44px] motion-reduce:hidden"
          aria-label={label}
          onClick={onToggle}
        >
          {paused ? (
            <Sparkle className="text-muted-foreground" aria-hidden="true" />
          ) : (
            <Sparkles aria-hidden="true" />
          )}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}
