interface Props { message: string; onRetry: () => void; onEdit: () => void }

export default function ErrorCard({ message, onRetry, onEdit }: Props) {
  return (
    <section role="alert" className="rounded-3xl border border-red-500/40 bg-red-500/10 p-8 text-center motion-safe:animate-rise">
      <p className="text-5xl" aria-hidden>🩹</p>
      <h2 className="title-md mt-3">Ouch! Tripped before the start line</h2>
      <p className="body-muted mt-2">{message}</p>
      <div className="mt-6 flex justify-center gap-3">
        <button type="button" onClick={onRetry} className="rounded-xl bg-brand-orange text-zinc-300 px-5 py-3 font-semibold transition hover:bg-orange-400">
          Try again
        </button>
        <button type="button" onClick={onEdit} className="rounded-xl border border-brand-border px-5 py-3 text-zinc-300 transition hover:border-zinc-600">
          Edit my inputs
        </button>
      </div>
    </section>
  )
}