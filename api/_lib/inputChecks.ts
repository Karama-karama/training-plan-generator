import type { TrainingPlan, RunnerProfile } from "./types.js"

export const validators = {
  pace: {
    pattern: {
      value: /^\d{1,2}:\d{2}$/,
      message: 'Use format mm:ss (e.g. 5:30)'
    }
  },
  raceTime: {
    pattern: {
      value: /^(\d{1,2}:)?\d{2}:\d{2}$/,
      message: 'Use format h:mm:ss or mm:ss'
    }
  },
  positiveNumber: {
    min: { value: 0, message: 'Must be a positive number' }
  }
}

export const checkPlanRules = (plan: TrainingPlan, profile: RunnerProfile): string[] => {
  const issues: string[] = []

  plan.forEach((week, i) => {
    const runs = week.runs.filter((r) => r.type !== 'rest')

    if (runs.length > profile.availableDays) {
      issues.push(`Week ${week.weekNumber}: ${runs.length} runs but only ${profile.availableDays} days available`)
    }

    const sum = runs.reduce((total, r) => total + r.distanceKm, 0)
    if (Math.abs(sum - week.totalKm) > 1) {
      issues.push(`Week ${week.weekNumber}: totalKm is ${week.totalKm} but runs add up to ${sum.toFixed(1)}`)
    }

    if (i > 0 && week.totalKm > plan[i - 1].totalKm * 1.15) {
      issues.push(`Week ${week.weekNumber}: volume jumps more than 15%`)
    }
  })

  if (plan[0].totalKm > profile.weeklyKm * 1.2) {
    issues.push('Week 1 starts far above the current weekly volume')
  }

  return issues
}