// 身体状态接口
export interface BodyStats {
  id?: string;
  height: number; // 厘米
  weight: number; // 公斤
  bodyFatPercentage: number; // 体脂率 %
  muscleMass: number; // 骨骼肌 kg
  recordDate: Date;
}

// 训练模式
export type TrainingMode = '3-split' | '4-split' | '5-split' | 'upper-lower' | 'ppl';

// 训练目标
export type TrainingGoal = 'weight-loss' | 'muscle-gain' | 'strength' | 'endurance' | 'balanced';

// 用户目标
export interface UserGoal {
  id?: string;
  goal: TrainingGoal;
  targetWeight?: number;
  targetBodyFat?: number;
  trainingMode: TrainingMode;
  experienceLevel: 'beginner' | 'intermediate' | 'advanced';
  daysPerWeek: number;
  fitnessPreferences: string[];
}

// 训练计划
export interface WorkoutPlan {
  id?: string;
  day: string;
  exercises: WorkoutExercise[];
  focusArea: string;
  intensity: 'light' | 'moderate' | 'heavy';
}

// 训练动作
export interface WorkoutExercise {
  id?: string;
  name: string;
  sets: number;
  reps: string; // 如 "8-10" 或 "10-12"
  restSeconds: number;
  notes?: string;
  steps?: string[]; // 动作示范步骤
  tips?: string[]; // 动作要点和技巧
  difficulty?: 'beginner' | 'intermediate' | 'advanced'; // 难度等级
}

// 训练记录
export interface WorkoutLog {
  id?: string;
  date: Date;
  exercise: string;
  plannedSets: number;
  completedSets: number;
  plannedReps: string;
  completedReps: string;
  weight: number;
  notes?: string;
}

// 建议数据
export interface Recommendation {
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  category: 'nutrition' | 'training' | 'recovery' | 'lifestyle';
}
