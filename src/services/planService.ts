import type { PlanResponse, RunnerProfile } from '../types'

export const generateTrainingPlan = async (
  profile: RunnerProfile,
  signal: AbortSignal
): Promise<PlanResponse> => {
  const response = await fetch('/api/generate-plan', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(profile),
    signal,
  })

  if (!response.ok) {
    const err = await response.json().catch(() => null)
    throw new Error(err?.error ?? 'Failed to generate plan')
  }

  return response.json()
}