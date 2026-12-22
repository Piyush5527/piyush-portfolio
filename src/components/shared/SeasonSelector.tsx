import { CalendarDays, ChevronDown, CloudRain, Leaf, Snowflake, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { isSeasonMode, type Season, type SeasonMode } from '@/lib/season'

const options = {
  auto: { label: 'Auto', icon: CalendarDays },
  winter: { label: 'Winter · Snow', icon: Snowflake },
  summer: { label: 'Summer · Sunlight', icon: Sun },
  rainy: { label: 'Rainy season · Rain', icon: CloudRain },
  autumn: { label: 'Autumn · Leaves', icon: Leaf },
} satisfies Record<SeasonMode, { label: string; icon: typeof Sun }>

export function SeasonSelector({
  mode,
  season,
  onChange,
}: {
  mode: SeasonMode
  season: Season
  onChange: (mode: SeasonMode) => void
}) {
  const Icon = options[season].icon
  const current = mode === 'auto' ? `Auto · ${options[season].label}` : options[season].label
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="h-11 min-w-11 gap-1 px-1.5 motion-reduce:hidden"
          aria-label={`Choose season (${current})`}
          title={`Choose season (${current})`}
        >
          <Icon className="size-5" aria-hidden="true" />
          <span className="hidden capitalize xl:inline">{mode}</span>
          <ChevronDown className="size-3 text-muted-foreground" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-56 motion-reduce:hidden">
        <DropdownMenuLabel className="text-muted-foreground">Particle season</DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={mode}
          onValueChange={(value) => isSeasonMode(value) && onChange(value)}
        >
          {Object.entries(options).map(([value, { label, icon: OptionIcon }]) => (
            <DropdownMenuRadioItem key={value} value={value} className="min-h-11 gap-3">
              <OptionIcon aria-hidden="true" />
              <span>{label}</span>
              {value === 'auto' && (
                <span className="ml-auto text-xs text-muted-foreground">Calendar</span>
              )}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
