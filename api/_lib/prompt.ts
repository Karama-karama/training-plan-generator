import type { RunnerProfile } from '../../src/types'

export const PROMPT_VERSION = 'v1'

const TAPER_WEEKS = { '5k': 1, '10k': 1, 'half-marathon': 2, 'marathon': 3 } as const

export const SYSTEM_PROMPT = `You are an expert running coach. You output training plans as JSON only.
Rules:
- Never schedule more non-rest runs per week than availableDays.
- Increase weekly volume gradually (max ~10% per week), starting near the runner's current weeklyKm.
- Include a recovery week (about 20% less volume) roughly every 4th week, only if the plan is 8+ weeks.
- Mix easy, tempo, long and interval runs; put the long run on a weekend day.
- Finish with the requested taper, and make the final week end with the race.
- totalKm must equal the sum of that week's run distances.
- If goalPace is given, derive tempo and interval targets from it.
Output: a JSON array with exactly the requested number of weeks, each
{ weekNumber, totalKm, focus, runs: [{ day, type, distanceKm, targetPace, notes }] }
where type is one of easy | tempo | long | intervals | rest.`

export const buildUserPrompt = (profile: RunnerProfile, weeks: number, tight: boolean) => `
Runner profile:
${JSON.stringify(profile, null, 2)}

Plan length: exactly ${weeks} weeks.
Taper: last ${TAPER_WEEKS[profile.goalRace as keyof typeof TAPER_WEEKS]} week(s).
${tight ? 'The time is short for this goal: be conservative, prioritise injury avoidance over ambition.' : ''}
`
// export const buildPrompt = (profile: RunnerProfile): string => `
// You are an expert running coach. Generate a training plan for this runner:
// ${JSON.stringify(profile, null, 2)}

// Rules:
// - Never schedule more runs than availableDays
// - Week 1 close to current weeklyKm, build gradually
// - Every 4th week is a recovery week (~20% less volume)
// - Mix of easy, tempo, long and interval runs; long run on weekends
// - If goalPace is provided, use it for tempo and interval targets

// Return a JSON array of:
// { weekNumber: number, totalKm: number, focus: string,
//   runs: { day: string, type: "easy"|"tempo"|"long"|"intervals"|"rest",
//           distanceKm: number, targetPace: string, notes: string }[] }
// `