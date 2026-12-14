export interface RunnerProfile {
  nickname: string;
  age: number;
  gender: 'male' | 'female'
  goalRace: 'marathon' | 'half-marathon' | '10k' | '5k';
  goalDate: string;
  goalPace: string;
  weeklyKm: number;
  recentRaceTime?: string;
  availableDays: number;
  experienceLevel: 'beginner' | 'intermediate' | 'advanced';
  trainingPrefrence: 'indoor' | 'outdoor';
  extraNotes?: string;
}

export interface Run {
  day: string;
  type: 'easy' | 'tempo' | 'long' | 'intervals' | 'rest';
  distanceKm: number;
  targetPace?: string;
  notes: string;
}

export interface TrainingWeek {
  weekNumber: number;
  totalKm: number;
  focus: string;
  runs: Run[];
}

export type TrainingPlan = TrainingWeek[];

export type Suggestion =
  | { kind: 'shorter_distance'; goalRace: RunnerProfile['goalRace'] }
  | { kind: 'later_date'; date: string; weeks: number }

export type PlanResponse =
  | { status: 'ready' | 'tight'; weeks: number; startDate: string;
      warning?: string; plan: TrainingPlan }
  | { status: 'not_recommended'; reasons: string[]; suggestions: Suggestion[] }
