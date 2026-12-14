import { z } from 'zod'

export const RunSchema = z.object({
  day: z.string(),
  type: z.enum(['easy', 'tempo', 'long', 'intervals', 'rest']),
  distanceKm: z.number().min(0),
  targetPace: z.string().optional(),
  notes: z.string(),
})

export const TrainingPlanSchema = z
  .array(
    z.object({
      weekNumber: z.number().int(),
      totalKm: z.number(),
      focus: z.string(),
      runs: z.array(RunSchema),
    })
  )
  .length(16)
export const WeekSchema = z.object({
  weekNumber: z.number().int(),
  totalKm: z.number(),
  focus: z.string(),
  runs: z.array(RunSchema),
})
  export const makePlanSchema = (weeks: number) => z.array(WeekSchema).length(weeks)