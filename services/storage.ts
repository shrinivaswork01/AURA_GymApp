
import { Workout, WeightLog, DietLog, AIPlan } from '../types';

const STORAGE_KEYS = {
  WORKOUTS: 'aura_workouts',
  WEIGHT: 'aura_weight',
  DIET: 'aura_diet',
  AI_PLANS: 'aura_ai_plans',
};

export const StorageService = {
  getWorkouts: (): Workout[] => {
    const data = localStorage.getItem(STORAGE_KEYS.WORKOUTS);
    return data ? JSON.parse(data) : [];
  },
  saveWorkout: (workout: Workout) => {
    const workouts = StorageService.getWorkouts();
    const index = workouts.findIndex(w => w.id === workout.id);
    if (index > -1) {
      workouts[index] = workout;
    } else {
      workouts.push(workout);
    }
    localStorage.setItem(STORAGE_KEYS.WORKOUTS, JSON.stringify(workouts));
  },
  getWeightLogs: (): WeightLog[] => {
    const data = localStorage.getItem(STORAGE_KEYS.WEIGHT);
    return data ? JSON.parse(data) : [];
  },
  saveWeightLog: (log: WeightLog) => {
    const logs = StorageService.getWeightLogs();
    logs.push(log);
    localStorage.setItem(STORAGE_KEYS.WEIGHT, JSON.stringify(logs));
  },
  getDietLogs: (): DietLog[] => {
    const data = localStorage.getItem(STORAGE_KEYS.DIET);
    return data ? JSON.parse(data) : [];
  },
  saveDietLog: (log: DietLog) => {
    const logs = StorageService.getDietLogs();
    logs.push(log);
    localStorage.setItem(STORAGE_KEYS.DIET, JSON.stringify(logs));
  },
  getAIHistory: (): AIPlan[] => {
    const data = localStorage.getItem(STORAGE_KEYS.AI_PLANS);
    return data ? JSON.parse(data) : [];
  },
  saveAIPlan: (plan: AIPlan) => {
    const history = StorageService.getAIHistory();
    history.push(plan);
    localStorage.setItem(STORAGE_KEYS.AI_PLANS, JSON.stringify(history));
  }
};
