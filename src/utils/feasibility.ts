import type { RunnerProfile, Suggestion } from '../types'

type Race = RunnerProfile['goalRace']

// Rules of thumb, NOT science.
export const REQUIREMENTS: Record<Race, { minWeeks: number }> = {
  '5k':            { minWeeks: 4 },
  '10k':           { minWeeks: 8 },
  'half-marathon': { minWeeks: 10},
  'marathon':      { minWeeks: 16},
}

const LEVEL_FACTOR = { beginner: 1.25, intermediate: 1, advanced: 0.75 }
export const MAX_PLAN_WEEKS = 20

export const weeksUntil = (date: string, today = new Date()): number =>
  Math.floor((new Date(date).getTime() - today.getTime()) / (7 * 24 * 3600 * 1000))

const weeksNeeded = (race: Race, level: RunnerProfile['experienceLevel']) =>
  Math.ceil(REQUIREMENTS[race].minWeeks * LEVEL_FACTOR[level])

export type Verdict =
  | { status: 'ready' | 'tight'; weeks: number }
  | { status: 'not_recommended'; reasons: string[]; suggestions: Suggestion[] }

export const assessFeasibility = (p: RunnerProfile, today = new Date()): Verdict => {
  const weeks = weeksUntil(p.goalDate, today)
  const needed = weeksNeeded(p.goalRace, p.experienceLevel)
  // const { minWeeklyKm } = REQUIREMENTS[p.goalRace]
  const reasons: string[] = []

  if (weeks < needed * 0.75) {
    reasons.push(`You have ${weeks} week(s) and a ${p.goalRace} usually needs about ${needed}.`)
  }
  // if (p.weeklyKm < minWeeklyKm) {
  //   reasons.push(`A ${p.goalRace} plan needs a base of about ${minWeeklyKm} km/week; you're at ${p.weeklyKm}.`)
  // }

  if (reasons.length) {
    return { status: 'not_recommended', reasons, suggestions: buildSuggestions(p, weeks, today) }
  }
  return { status: weeks >= needed ? 'ready' : 'tight', weeks: Math.min(weeks, MAX_PLAN_WEEKS) }
}

const buildSuggestions = (p: RunnerProfile, weeks: number, today: Date): Suggestion[] => {
  const out: Suggestion[] = []
  const order: Race[] = ['5k', '10k', 'half-marathon', 'marathon']

  // longest distance that fits both the time and the base
  const fits = order.filter(
    (r) => weeks >= weeksNeeded(r, p.experienceLevel) 
  )
  const best = fits[fits.length - 1]
  if (best && best !== p.goalRace) out.push({ kind: 'shorter_distance', goalRace: best })

  // earliest date for the requested race
  const needed = weeksNeeded(p.goalRace, p.experienceLevel)
  const date = new Date(today.getTime() + needed * 7 * 24 * 3600 * 1000)
  out.push({ kind: 'later_date', date: date.toISOString().slice(0, 10), weeks: needed })
  return out
}