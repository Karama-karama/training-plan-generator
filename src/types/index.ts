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
  extraNotes: string;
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
