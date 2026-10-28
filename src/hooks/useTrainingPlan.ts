import { useState } from 'react'
import { generateTrainingPlan } from '../services/claudeService'
import type { RunnerProfile, TrainingPlan } from '../types'

type Status = 'idle' | 'loading' | 'success' | 'error'

export const useTrainingPlan = () => {
  const [plan, setPlan] = useState<TrainingPlan | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)

  const generate = async (profile: RunnerProfile) => {
    setStatus('loading')
    setError(null)
    try {
      const result = await generateTrainingPlan(profile)
      setPlan(result)
      setStatus('success')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
      setStatus('error')
    }
  }

  const reset = () => {
    setPlan(null)
    setStatus('idle')
    setError(null)
  }

  return {
    plan,
    status,
    error,
    isLoading: status === 'loading',
    isSuccess: status === 'success',
    generate,
    reset,
  }
}