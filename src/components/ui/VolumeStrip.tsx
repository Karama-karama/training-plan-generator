import clsx from 'clsx'
import type { TrainingPlan } from '../../types'

export default function VolumeStrip({ plan }: { plan: TrainingPlan }) {
  const max = Math.max(...plan.map((w) => w.totalKm))

  return (
    <section className="card">
      <h3 className="title-sm mb-4">Weekly volume</h3>
      <div
        role="img"
        aria-label={`Weekly volume over ${plan.length} weeks, peaking at ${Math.round(max)} km`}
        className="flex h-40 items-end gap-1"
      >
        {plan.map((w, i) => {
          const isRaceWeek = i === plan.length - 1
          const isDrop = i > 0 && w.totalKm < plan[i - 1].totalKm
          return (
            <div key={w.weekNumber} title={`Week ${w.weekNumber}: ${w.totalKm} km`} className="flex h-full flex-1 items-end">
              <div
                className={clsx(
                  'w-full origin-bottom rounded-t-md motion-safe:animate-grow',
                  isRaceWeek ? 'bg-brand-orange' : isDrop ? 'bg-zinc-600' : 'bg-brand-orange/50'
                )}
                style={{ height: `${(w.totalKm / max) * 100}%`, animationDelay: `${i * 30}ms` }}
              />
            </div>
          )
        })}
      </div>
      <p className="body-muted mt-3">Grey bars are recovery or taper dips. The bright bar is race week.</p>
    </section>
  )
}