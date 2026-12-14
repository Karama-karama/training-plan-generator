import clsx from 'clsx'
import type { Run, TrainingWeek } from '../../types'
import { RUN_STYLES } from '../../constants/races'

function RunRow({ run }: { run: Run }) {
  const style = RUN_STYLES[run.type]
  return (
    <li className="flex items-start gap-3 px-4 py-3">
      <span className="w-10 pt-0.5 text-sm text-brand-muted">{run.day.slice(0, 3)}</span>
      <span className={clsx('rounded-full px-2.5 py-0.5 text-xs font-medium', style.chip)}>{style.label}</span>
      <div className="flex-1 text-sm">
        {run.type !== 'rest' && (
          <p className="font-medium text-white">
            {run.distanceKm} km
            {run.targetPace && <span className="text-brand-muted"> · {run.targetPace}/km</span>}
          </p>
        )}
        {run.notes && <p className="text-brand-muted">{run.notes}</p>}
      </div>
    </li>
  )
}

export default function WeekCard({ week, index }: { week: TrainingWeek; index: number }) {
  const runCount = week.runs.filter((r) => r.type !== 'rest').length
  return (
    <details
      className="group rounded-2xl border border-brand-border bg-brand-card transition-colors open:border-brand-orange/50 motion-safe:animate-rise"
      style={{ animationDelay: `${Math.min(index, 10) * 40}ms` }}
    >
      <summary className="flex cursor-pointer list-none items-center gap-4 p-4 [&::-webkit-details-marker]:hidden">
        <span className="w-12 text-3xl font-bold tabular-nums text-brand-orange">
          {String(week.weekNumber).padStart(2, '0')}
        </span>
        <div className="flex-1">
          <p className="font-semibold text-white">{week.focus}</p>
          <p className="body-muted">{week.totalKm} km · {runCount} runs</p>
        </div>
        <span aria-hidden className="text-zinc-500 transition-transform group-open:rotate-180">⌄</span>
      </summary>
      <ul className="divide-y divide-brand-border border-t border-brand-border">
        {week.runs.map((run, i) => <RunRow key={i} run={run} />)}
      </ul>
    </details>
  )
}