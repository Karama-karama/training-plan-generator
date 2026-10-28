import type { RunnerProfile, TrainingPlan } from '../types'

const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages'
const buildPrompt = (profile: RunnerProfile): string => `
You are an expert running coach. Generate a training plan for this runner:

${JSON.stringify(profile, null, 2)}

Rules:
-Running plan duration should be equal to the number of weeks until the goalDate starting from today. If the goalDate is less than 4 weeks away, generate a 4 week plan.
- Respect available days per week (never schedule more runs than availableDays)
- Week 1 should be close to their current weeklyKm, build gradually
- Every 4th week is a recovery week (reduce volume ~20%)
- Include a mix of easy, tempo, long, and interval runs
- long run only on weekends
- If goalPace is provided, use it to calculate interval and tempo targets
-If notes are provided, include them in the plan

Return ONLY a valid JSON array, no markdown, no explanation, nothing else.
Shape: Array of {
  weekNumber: number,
  totalKm: number,
  focus: string,
  runs: Array of {
    day: string,
    type: "easy" | "tempo" | "long" | "intervals" | "rest",
    distanceKm: number,
    targetPace: string,
    notes: string
  }
}
`

export const generateTrainingPlan = async (
  profile: RunnerProfile
): Promise<TrainingPlan> => {
  const response = await fetch(CLAUDE_API_URL, {
    method: 'POST',
    headers: {
      'x-api-key': import.meta.env.VITE_CLAUDE_API_KEY,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
      'anthropic-dangerous-allow-browser': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 8000,
      messages: [{ role: 'user', content: buildPrompt(profile) }],
    }),
  })

  if (!response.ok) {
    const err = await response.json()
    throw new Error(err?.error?.message ?? 'Claude API error')
  }

  const data = await response.json()
  const text = data.content[0].text

  try {
    return JSON.parse(text) as TrainingPlan
  } catch {
    throw new Error('Failed to parse training plan — Claude returned invalid JSON')
  }
}