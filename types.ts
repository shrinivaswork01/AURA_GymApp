
export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  weight: number;
  completed: boolean;
}

export interface Workout {
  id: string;
  title: string;
  date: string;
  exercises: Exercise[];
  completed: boolean;
}

export interface WeightLog {
  id: string;
  date: string;
  weight: number;
  bmi: number;
}

export interface DietLog {
  id: string;
  date: string;
  meal: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface AIPlan {
  type: 'workout' | 'diet';
  content: string;
  timestamp: string;
}

export type View = 'dashboard' | 'workouts' | 'diet' | 'progress' | 'ai';
