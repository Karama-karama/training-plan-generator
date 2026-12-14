import { useRef, useState } from 'react'
import { generateTrainingPlan } from '../services/planService'
import type { PlanResponse, RunnerProfile } from '../types'

type Phase = 'idle' | 'loading' | 'success' | 'error'

export const useTrainingPlan = () => {
  const [response, setResponse] = useState<PlanResponse | null>(null)
  const [phase, setPhase] = useState<Phase>('idle')
  const [error, setError] = useState<string | null>(null)
  const controller = useRef<AbortController | null>(null)

  const generate = async (profile: RunnerProfile) => {
    controller.current?.abort()
    const requestController = new AbortController()
    controller.current = requestController
    setPhase('loading')
    setError(null)
    try {
      const result = await generateTrainingPlan(profile, requestController.signal)
      if (controller.current !== requestController) return
      setResponse(result)
      setPhase('success')
    } catch (e) {
      if (requestController.signal.aborted || controller.current !== requestController) return
      setError(e instanceof Error ? e.message : 'Something went wrong')
      setPhase('error')
    }
  }

  const reset = () => {
    controller.current?.abort()
    controller.current = null
    setResponse(null)
    setPhase('idle')
    setError(null)
  }
  const cancel = reset

  return {
    response,
    phase,
    error,
    isLoading: phase === 'loading',
    isSuccess: phase === 'success',
    generate,
    reset,
    cancel
  }
}