import { useEffect, useState } from 'react'
import Tree, { Streetlight } from './loadingScenery';

const MESSAGES = [
  'Counting the weeks to race day…',
  'Balancing volume and recovery…',
  'Placing your long runs…',
  'Adding the taper…',
]

function Shoe({ delay, className = '' }: { delay: string; className?: string }) {
  return (
    // outer element animates the stride, inner one only flips the emoji,
    // so the tilt happens in screen space and not mirrored
    <span
      aria-hidden
      className={`inline-block motion-safe:animate-step ${className}`}
      style={{ animationDelay: delay }}
    >
      <span className="block  text-4xl">👟</span>
    </span>
  )
}

export default function PlanLoader({ onCancel }: { onCancel: () => void }) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setStep((n) => n + 1), 3000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="py-10">
      {/* full-bleed stage: as wide as the screen, not as the page column */}
      <div className="relative left-1/2 h-24 w-screen -translate-x-1/2 overflow-hidden [container-type:inline-size]">
        <div className="absolute inset-x-0 bottom-3 h-px bg-zinc-800" />
        <div
    aria-hidden
    className="pointer-events-none absolute bottom-3 left-0 z-0 motion-safe:animate-scenery-slow motion-reduce:hidden"
    style={{ animationDelay: '0s' }}
  >
    <Tree className="h-12 w-8 opacity-60" />
  </div>
  <div
    aria-hidden
    className="pointer-events-none absolute bottom-3 left-0 z-0 motion-safe:animate-scenery-fast motion-reduce:hidden"
    style={{ animationDelay: '-2.2s' }}
  >
    <Streetlight />
  </div>

  <div
    aria-hidden
    className="pointer-events-none absolute bottom-3 left-0 z-0 motion-safe:animate-scenery-slow motion-reduce:hidden"
    style={{ animationDelay: '-4.5s' }}
  >
    <Tree className="h-14 w-9 opacity-75" />
  </div>

  {/* ground line */}
  <div className="absolute inset-x-0 bottom-3 z-10 h-px bg-zinc-800" />
        {/* the pair travels; each shoe strides inside it */}
        <div className="absolute bottom-4 left-0 flex gap-4 motion-safe:animate-dash motion-reduce:left-1/2">
          <Shoe delay="-0.35s" className="opacity-70" /> {/* far foot, half a cycle behind */}
          <Shoe delay="0s" />                            {/* near foot */}
        </div>
      </div>

      <p aria-live="polite" className="body-muted mt-4 text-center">
        {MESSAGES[step % MESSAGES.length]}
      </p>
      <button
        type="button"
        onClick={onCancel}
        className="mx-auto mt-3 block text-xs text-brand-muted underline hover:text-white"
      >
        Cancel
      </button>
    </section>
  )
}