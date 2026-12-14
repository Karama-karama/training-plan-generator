import type { Suggestion } from '../../types'
import { RACE_LABELS } from '../../constants/races'
import { formatDate } from '../../utils/format'

interface Props {
  reasons: string[]
  suggestions: Suggestion[]
  onApply: (s: Suggestion) => void
  onEdit: () => void
}

const describe = (s: Suggestion) =>
  s.kind === 'shorter_distance'
    ? `Train for a ${RACE_LABELS[s.goalRace]} instead`
    : `Move the race to ${formatDate(s.date)} (${s.weeks} weeks of training)`

export default function YellowCard({ reasons, suggestions, onApply, onEdit }: Props) {
  return (
    <section role="alert" className="rounded-3xl border-2 border-amber-400/70 bg-amber-400/10 p-6 motion-safe:animate-rise">
      <div className="flex items-start gap-5">
        <div aria-hidden className="h-20 w-14 shrink-0 rotate-6 rounded-lg bg-amber-400 shadow-lg shadow-amber-400/30" />
        <div>
          <h2 className="title-md">Yellow card, let's rethink this</h2>
          <p className="body-muted mt-1">Here's what the referee spotted:</p>
        </div>
      </div>

      <ul className="mt-5 space-y-2">
        {reasons.map((r) => (
          <li key={r} className="flex gap-2 text-sm text-zinc-200"><span aria-hidden>▸</span>{r}</li>
        ))}
      </ul>

      <p className="mt-6 text-sm font-medium text-zinc-300">Instead, you could:</p>
      <div className="mt-3 flex flex-col gap-2">
        {suggestions.map((s) => (
          <button
            key={describe(s)}
            type="button"
            onClick={() => onApply(s)}
            className="rounded-xl border border-amber-400/40 px-4 py-3 text-left text-sm text-amber-100 transition hover:bg-amber-400/15"
          >
            {describe(s)} →
          </button>
        ))}
      </div>

      <button type="button" onClick={onEdit} className="mt-5 text-xs text-brand-muted underline hover:text-white">
        Or edit my inputs manually
      </button>
    </section>
  )
}