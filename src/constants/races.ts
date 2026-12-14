import type { Run, RunnerProfile } from '../types'

export const RACE_LABELS: Record<RunnerProfile['goalRace'], string> = {
  '5k': '5K', '10k': '10K', 'half-marathon': 'Half Marathon', 'marathon': 'Marathon',
}

// complete class strings
export const RUN_STYLES: Record<Run['type'], { label: string; chip: string }> = {
  easy:      { label: 'Easy',      chip: 'bg-sky-400/15 text-sky-300' },
  tempo:     { label: 'Tempo',     chip: 'bg-orange-400/15 text-orange-300' },
  long:      { label: 'Long',      chip: 'bg-violet-400/15 text-violet-300' },
  intervals: { label: 'Intervals', chip: 'bg-rose-400/15 text-rose-300' },
  rest:      { label: 'Rest',      chip: 'bg-zinc-700/40 text-zinc-400' },
}