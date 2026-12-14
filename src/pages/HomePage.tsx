import { useState } from "react"
import TrainingInputForm from "../components/features/TrainingInput"
import { useTrainingPlan } from "../hooks/useTrainingPlan"
import type { RunnerProfile, Suggestion } from "../types"
import ErrorCard from "../components/ui/ErrorCard"
import PlanLoader from "../components/ui/PlanLoader"
import PlanResults from "../components/ui/PlanResults"
import YellowCard from "../components/ui/YellowCard"

const HomePage = () => {
    const [submitted, setSubmitted] = useState<RunnerProfile | null>(null)
  const { response, phase, error, generate, cancel, reset } = useTrainingPlan()

  const handleSubmit = (profile: RunnerProfile) => {
    setSubmitted(profile)
    generate(profile)
  }
    // a suggestion patches the last submitted profile, then returns to the form
  const applySuggestion = (s: Suggestion) => {
    setSubmitted((prev) =>
      prev && (s.kind === 'shorter_distance'
        ? { ...prev, goalRace: s.goalRace }
        : { ...prev, goalDate: s.date })
    )
    reset()
  }
  return (
     <main className="min-h-screen px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="title-xl !text-orange-500">Train Like An Athlete</h1>
        <p className="body-muted pb-10 ">By all means You do not Yield</p>

        {phase === 'idle' && (
          <TrainingInputForm defaultValues={submitted ?? undefined} onSubmit={handleSubmit} />
        )}
        {phase === 'loading' && <PlanLoader onCancel={cancel} />}
        {phase === 'error' && (
          <ErrorCard
            message={error ?? ''}
            onRetry={() => submitted && generate(submitted)}
            onEdit={reset}
          />
        )}
        {phase === 'success' && response && submitted && (
          response.status === 'not_recommended' ? (
            <YellowCard {...response} onApply={applySuggestion} onEdit={reset} />
          ) : (
            <PlanResults response={response} profile={submitted} onReset={reset} />
          )
        )}
      </div>
    </main>
  )
}

export default HomePage