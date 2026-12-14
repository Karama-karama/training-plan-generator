import type { PlanResponse, RunnerProfile, TrainingPlan } from '../../types'
import { RACE_LABELS } from '../../constants/races'
import { formatDate } from '../../utils/format'
import VolumeStrip from './VolumeStrip'
import WeekCard from './WeekCard'

type Ready = Extract<PlanResponse, { plan: TrainingPlan }>

const Stat = ({ value, label }: { value: number; label: string }) => (
  <div>
    <p className="text-3xl font-bold tabular-nums text-white">{value}</p>
    <p className="body-muted">{label}</p>
  </div>
)

export default function PlanResults({ response, profile, onReset }: {
  response: Ready; profile: RunnerProfile; onReset: () => void
}) {
  const { plan, weeks, startDate, warning } = response
  const totalKm = Math.round(plan.reduce((sum, w) => sum + w.totalKm, 0))
  const peak = Math.round(Math.max(...plan.map((w) => w.totalKm)))

  return (
    <div className="space-y-8">
      <header className="rounded-3xl border-2 border-dashed border-brand-orange/60 bg-brand-card p-6 motion-safe:animate-rise">
        <p className="body-muted">Your plan to run a</p>
        <h2 className="text-5xl font-bold tracking-tight sm:text-6xl">{RACE_LABELS[profile.goalRace]}</h2>
        <div className="mt-6 grid grid-cols-3 gap-4">
          <Stat value={weeks} label="weeks" />
          <Stat value={totalKm} label="total km" />
          <Stat value={peak} label="peak week (km)" />
        </div>
        <p className="body-muted mt-5">
          Start {formatDate(startDate)} · Race day {formatDate(profile.goalDate)}
        </p>
      </header>

      {warning && (
        <p role="note" className="rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-amber-100">
          {warning}
        </p>
      )}

      <VolumeStrip plan={plan} />

      <div className="space-y-3">
        {plan.map((week, i) => <WeekCard key={week.weekNumber} week={week} index={i} />)}
      </div>

      <button type="button" onClick={onReset} className="text-sm text-brand-muted underline hover:text-white">
        ← Edit my inputs
      </button>
    </div>
  )
}