import { useEffect, useState } from 'react'

const MESSAGES = [
  'Counting the weeks to race day…',
  'Balancing volume and recovery…',
  'Placing your long runs…',
  'Adding the taper…',
]

export default function PlanLoader({ onCancel }: { onCancel: () => void }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % MESSAGES.length), 3000)
    return () => clearInterval(t) // cleanup, or the timer leaks
  }, [])

  return (
    <div role="status" aria-live="polite" className="flex flex-col items-center gap-4 py-10">
      <span className="text-3xl motion-safe:animate-bounce">👟</span>
      <p className="body-muted">{MESSAGES[i]}</p>
      <button type="button" onClick={onCancel} className="text-xs text-brand-muted underline">
        Cancel
      </button>
    </div>
  )
}