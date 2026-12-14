import { RunnerProfile } from "../../src/types"

export const validateProfile = (b: RunnerProfile): string | null => {
  if (!['5k', '10k', 'half-marathon', 'marathon'].includes(b?.goalRace)) return 'Invalid race'
  if (!['beginner', 'intermediate', 'advanced'].includes(b?.experienceLevel)) return 'Invalid level'
  if (!Number.isFinite(b?.weeklyKm) || b.weeklyKm < 0 || b.weeklyKm > 300) return 'Invalid weekly km'
  if (!Number.isInteger(b?.availableDays) || b.availableDays < 1 || b.availableDays > 7) return 'Invalid days'
  if (Number.isNaN(Date.parse(b?.goalDate)) || new Date(b.goalDate) <= new Date()) return 'Race date must be in the future'
  if (b.goalPace && !/^\d{1,2}:\d{2}$/.test(b.goalPace)) return 'Invalid pace'
  if (b.recentRaceTime && !/^(\d{1,2}:)?\d{1,2}:\d{2}$/.test(b.recentRaceTime)) return 'Invalid race time'
  return null
}