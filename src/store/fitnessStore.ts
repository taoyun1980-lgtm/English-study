import { create } from 'zustand';
import {
  BodyStats,
  UserGoal,
  WorkoutPlan,
  TrainingMode,
  Recommendation,
  WorkoutLog,
} from '@/types';
import { exerciseLibrary } from '@/data/exerciseLibrary';

interface FitnessStore {
  // 身体状态
  currentStats: BodyStats | null;
  setBodyStats: (stats: BodyStats) => void;
  getBodyStatsHistory: () => BodyStats[];
  addBodyStats: (stats: BodyStats) => void;

  // 用户目标
  userGoal: UserGoal | null;
  setUserGoal: (goal: UserGoal) => void;

  // 训练计划
  workoutPlan: WorkoutPlan[] | null;
  setWorkoutPlan: (plan: WorkoutPlan[]) => void;
  generatePlan: (mode: TrainingMode, goal: UserGoal, stats: BodyStats) => void;

  // 建议
  recommendations: Recommendation[];
  generateRecommendations: (stats: BodyStats, goal: UserGoal) => void;

  // 训练日志
  workoutLogs: WorkoutLog[];
  addWorkoutLog: (log: WorkoutLog) => void;
}

// 辅助函数：为动作添加详细信息
const enrichExerciseWithDetails = (exerciseName: string) => {
  const details = exerciseLibrary[exerciseName];
  return details ? { ...details } : {};
};

const generateInitialPlan = (mode: TrainingMode): WorkoutPlan[] => {
  const plans: Record<TrainingMode, WorkoutPlan[]> = {
    '3-split': [
      {
        day: '第1天 - 胸部和三头肌',
        focusArea: 'Chest & Triceps',
        intensity: 'heavy',
        exercises: [
          {
            name: '杠铃卧推',
            sets: 4,
            reps: '6-8',
            restSeconds: 120,
          },
          {
            name: '哑铃飞鸟',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
          {
            name: '绳索下压',
            sets: 4,
            reps: '12-15',
            restSeconds: 60,
          },
          {
            name: '杠铁上斜卧推',
            sets: 4,
            reps: '8-10',
            restSeconds: 90,
          },
        ],
      },
      {
        day: '第2天 - 背部和二头肌',
        focusArea: 'Back & Biceps',
        intensity: 'heavy',
        exercises: [
          {
            name: '杠铃硬拉',
            sets: 4,
            reps: '5-6',
            restSeconds: 180,
          },
          {
            name: '杠铃划船',
            sets: 4,
            reps: '8-10',
            restSeconds: 120,
          },
          {
            name: '杠铃弯举',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
          {
            name: '宽握下拉',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
        ],
      },
      {
        day: '第3天 - 腿部',
        focusArea: 'Legs',
        intensity: 'heavy',
        exercises: [
          {
            name: '杠铃深蹲',
            sets: 4,
            reps: '6-8',
            restSeconds: 180,
          },
          {
            name: '腿部推蹬',
            sets: 4,
            reps: '8-10',
            restSeconds: 120,
          },
          {
            name: '腿弯举',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
          {
            name: '腿部伸展',
            sets: 4,
            reps: '12-15',
            restSeconds: 60,
          },
        ],
      },
    ],
    '5-split': [
      {
        day: '第1天 - 胸部',
        focusArea: 'Chest',
        intensity: 'heavy',
        exercises: [
          {
            name: '杠铃卧推',
            sets: 4,
            reps: '6-8',
            restSeconds: 120,
          },
          {
            name: '上斜卧推',
            sets: 4,
            reps: '8-10',
            restSeconds: 90,
          },
          {
            name: '哑铃飞鸟',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
          {
            name: '杠铁上斜卧推',
            sets: 4,
            reps: '8-10',
            restSeconds: 90,
          },
        ],
      },
      {
        day: '第2天 - 背部',
        focusArea: 'Back',
        intensity: 'heavy',
        exercises: [
          {
            name: '杠铃硬拉',
            sets: 4,
            reps: '5-6',
            restSeconds: 180,
          },
          {
            name: '杠铃划船',
            sets: 4,
            reps: '8-10',
            restSeconds: 120,
          },
          {
            name: '高位下拉',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
          {
            name: '颈前下拉',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
        ],
      },
      {
        day: '第3天 - 腿部',
        focusArea: 'Legs',
        intensity: 'heavy',
        exercises: [
          {
            name: '杠铃深蹲',
            sets: 4,
            reps: '6-8',
            restSeconds: 180,
          },
          {
            name: '腿部推蹬',
            sets: 4,
            reps: '8-10',
            restSeconds: 120,
          },
          {
            name: '腿弯举',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
          {
            name: '腿部伸展',
            sets: 4,
            reps: '12-15',
            restSeconds: 60,
          },
        ],
      },
      {
        day: '第4天 - 肩部',
        focusArea: 'Shoulders',
        intensity: 'moderate',
        exercises: [
          {
            name: '杠铃肩推',
            sets: 4,
            reps: '8-10',
            restSeconds: 120,
          },
          {
            name: '侧平举',
            sets: 4,
            reps: '12-15',
            restSeconds: 60,
          },
          {
            name: '反向飞鸟',
            sets: 4,
            reps: '12-15',
            restSeconds: 60,
          },
          {
            name: '绳索面拉',
            sets: 4,
            reps: '12-15',
            restSeconds: 60,
          },
        ],
      },
      {
        day: '第5天 - 手臂',
        focusArea: 'Arms',
        intensity: 'moderate',
        exercises: [
          {
            name: '杠铃弯举',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
          {
            name: '绳索下压',
            sets: 4,
            reps: '12-15',
            restSeconds: 60,
          },
          {
            name: '哑铃锤式弯举',
            sets: 4,
            reps: '10-12',
            restSeconds: 60,
          },
        ],
      },
    ],
    '4-split': [
      {
        day: '第1天 - 胸部和三头肌',
        focusArea: 'Chest & Triceps',
        intensity: 'heavy',
        exercises: [
          {
            name: '杠铃卧推',
            sets: 4,
            reps: '6-8',
            restSeconds: 120,
          },
          {
            name: '哑铃飞鸟',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
          {
            name: '绳索下压',
            sets: 4,
            reps: '12-15',
            restSeconds: 60,
          },
          {
            name: '杠铁上斜卧推',
            sets: 4,
            reps: '8-10',
            restSeconds: 90,
          },
        ],
      },
      {
        day: '第2天 - 背部和二头肌',
        focusArea: 'Back & Biceps',
        intensity: 'heavy',
        exercises: [
          {
            name: '杠铃硬拉',
            sets: 4,
            reps: '5-6',
            restSeconds: 180,
          },
          {
            name: '杠铃划船',
            sets: 4,
            reps: '8-10',
            restSeconds: 120,
          },
          {
            name: '杠铃弯举',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
          {
            name: '宽握下拉',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
        ],
      },
      {
        day: '第3天 - 下肢',
        focusArea: 'Lower Body',
        intensity: 'heavy',
        exercises: [
          {
            name: '杠铃深蹲',
            sets: 4,
            reps: '6-8',
            restSeconds: 180,
          },
          {
            name: '腿部推蹬',
            sets: 4,
            reps: '8-10',
            restSeconds: 120,
          },
          {
            name: '腿弯举',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
          {
            name: '腿部伸展',
            sets: 4,
            reps: '12-15',
            restSeconds: 60,
          },
        ],
      },
      {
        day: '第4天 - 肩部和手臂',
        focusArea: 'Shoulders & Arms',
        intensity: 'moderate',
        exercises: [
          {
            name: '杠铃肩推',
            sets: 4,
            reps: '8-10',
            restSeconds: 120,
          },
          {
            name: '侧平举',
            sets: 4,
            reps: '12-15',
            restSeconds: 60,
          },
          {
            name: '杠铃弯举',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
        ],
      },
    ],
    'upper-lower': [
      {
        day: '第1天 - 上肢',
        focusArea: 'Upper Body',
        intensity: 'heavy',
        exercises: [
          {
            name: '杠铃卧推',
            sets: 4,
            reps: '6-8',
            restSeconds: 120,
          },
          {
            name: '杠铃划船',
            sets: 4,
            reps: '8-10',
            restSeconds: 120,
          },
          {
            name: '杠铃肩推',
            sets: 4,
            reps: '8-10',
            restSeconds: 90,
          },
        ],
      },
      {
        day: '第2天 - 下肢',
        focusArea: 'Lower Body',
        intensity: 'heavy',
        exercises: [
          {
            name: '杠铃深蹲',
            sets: 4,
            reps: '6-8',
            restSeconds: 180,
          },
          {
            name: '杠铃硬拉',
            sets: 4,
            reps: '5-6',
            restSeconds: 180,
          },
          {
            name: '腿部推蹬',
            sets: 4,
            reps: '8-10',
            restSeconds: 120,
          },
        ],
      },
      {
        day: '第3天 - 上肢',
        focusArea: 'Upper Body',
        intensity: 'moderate',
        exercises: [
          {
            name: '杠铃弯举',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
          {
            name: '绳索下压',
            sets: 4,
            reps: '12-15',
            restSeconds: 60,
          },
          {
            name: '反向飞鸟',
            sets: 4,
            reps: '12-15',
            restSeconds: 60,
          },
        ],
      },
      {
        day: '第4天 - 下肢',
        focusArea: 'Lower Body',
        intensity: 'moderate',
        exercises: [
          {
            name: '腿弯举',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
          {
            name: '腿部伸展',
            sets: 4,
            reps: '12-15',
            restSeconds: 60,
          },
          {
            name: '提踵',
            sets: 4,
            reps: '15-20',
            restSeconds: 45,
          },
        ],
      },
    ],
    ppl: [
      {
        day: '第1天 - 推（Push）',
        focusArea: 'Chest, Shoulders, Triceps',
        intensity: 'heavy',
        exercises: [
          {
            name: '杠铃卧推',
            sets: 4,
            reps: '6-8',
            restSeconds: 120,
          },
          {
            name: '杠铃肩推',
            sets: 4,
            reps: '8-10',
            restSeconds: 90,
          },
          {
            name: '绳索下压',
            sets: 4,
            reps: '12-15',
            restSeconds: 60,
          },
          {
            name: '杠铁上斜卧推',
            sets: 4,
            reps: '8-10',
            restSeconds: 90,
          },
        ],
      },
      {
        day: '第2天 - 拉（Pull）',
        focusArea: 'Back, Biceps',
        intensity: 'heavy',
        exercises: [
          {
            name: '杠铃硬拉',
            sets: 4,
            reps: '5-6',
            restSeconds: 180,
          },
          {
            name: '杠铃划船',
            sets: 4,
            reps: '8-10',
            restSeconds: 120,
          },
          {
            name: '杠铃弯举',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
        ],
      },
      {
        day: '第3天 - 腿（Legs）',
        focusArea: 'Quadriceps, Hamstrings, Glutes',
        intensity: 'heavy',
        exercises: [
          {
            name: '杠铃深蹲',
            sets: 4,
            reps: '6-8',
            restSeconds: 180,
          },
          {
            name: '腿部推蹬',
            sets: 4,
            reps: '8-10',
            restSeconds: 120,
          },
          {
            name: '腿弯举',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
          {
            name: '腿部伸展',
            sets: 4,
            reps: '12-15',
            restSeconds: 60,
          },
        ],
      },
      {
        day: '第4天 - 推（Push）',
        focusArea: 'Chest, Shoulders, Triceps',
        intensity: 'moderate',
        exercises: [
          {
            name: '上斜卧推',
            sets: 4,
            reps: '8-10',
            restSeconds: 90,
          },
          {
            name: '侧平举',
            sets: 4,
            reps: '12-15',
            restSeconds: 60,
          },
          {
            name: '哑铃三头肌伸展',
            sets: 4,
            reps: '10-12',
            restSeconds: 60,
          },
        ],
      },
      {
        day: '第5天 - 拉（Pull）',
        focusArea: 'Back, Biceps',
        intensity: 'moderate',
        exercises: [
          {
            name: '高位下拉',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
          {
            name: '杠铃弯举',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
          {
            name: '反向飞鸟',
            sets: 4,
            reps: '12-15',
            restSeconds: 60,
          },
        ],
      },
      {
        day: '第6天 - 腿（Legs）',
        focusArea: 'Quadriceps, Hamstrings, Glutes',
        intensity: 'moderate',
        exercises: [
          {
            name: '腿部伸展',
            sets: 4,
            reps: '12-15',
            restSeconds: 60,
          },
          {
            name: '腿弯举',
            sets: 4,
            reps: '10-12',
            restSeconds: 90,
          },
          {
            name: '提踵',
            sets: 4,
            reps: '15-20',
            restSeconds: 45,
          },
        ],
      },
    ],
  };

  // 为所有动作添加详细信息（步骤、技巧、难度）
  const enrichedPlans = plans[mode].map(day => ({
    ...day,
    exercises: day.exercises.map(exercise => ({
      ...exercise,
      ...enrichExerciseWithDetails(exercise.name),
    })),
  }));

  return enrichedPlans;
};

const generateRecommendationsHelper = (
  stats: BodyStats,
  goal: UserGoal
): Recommendation[] => {
  const recommendations: Recommendation[] = [];

  // 基于 BMI 的建议
  const bmi = stats.weight / ((stats.height / 100) ** 2);

  if (goal.goal === 'weight-loss') {
    recommendations.push({
      title: '热量赤字',
      description: '创建每天 500 卡路里的热量赤字以健康减肥',
      priority: 'high',
      category: 'nutrition',
    });
    recommendations.push({
      title: '增加有氧运动',
      description: '每周进行 150-200 分钟的中等强度有氧运动',
      priority: 'high',
      category: 'training',
    });
  }

  if (goal.goal === 'muscle-gain') {
    recommendations.push({
      title: '热量盈余',
      description: '创建每天 300-500 卡路里的热量盈余以支持肌肉生长',
      priority: 'high',
      category: 'nutrition',
    });
    recommendations.push({
      title: '蛋白质摄入',
      description: `每天摄入 ${Math.round(stats.weight * 2.2)} 克蛋白质`,
      priority: 'high',
      category: 'nutrition',
    });
  }

  if (stats.bodyFatPercentage > 25) {
    recommendations.push({
      title: '降低体脂率',
      description: '考虑进行轻度热量赤字以改善身体组成',
      priority: 'high',
      category: 'nutrition',
    });
  }

  if (goal.daysPerWeek < 3) {
    recommendations.push({
      title: '增加训练频率',
      description: '建议每周至少训练 3 次以获得最佳效果',
      priority: 'medium',
      category: 'training',
    });
  }

  recommendations.push({
    title: '充足睡眠',
    description: '每晚保证 7-9 小时的睡眠以促进恢复',
    priority: 'high',
    category: 'recovery',
  });

  recommendations.push({
    title: '补充水分',
    description: '每天喝 2-3 升水，训练时增加摄入',
    priority: 'medium',
    category: 'nutrition',
  });

  return recommendations;
};

// 持久化辅助函数
const loadFromLocalStorage = () => {
  if (typeof window === 'undefined') return null;
  try {
    const saved = localStorage.getItem('fitnessStore');
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error('读取本地存储失败:', error);
    return null;
  }
};

const saveToLocalStorage = (state: any) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('fitnessStore', JSON.stringify({
      currentStats: state.currentStats,
      userGoal: state.userGoal,
      workoutPlan: state.workoutPlan,
      workoutLogs: state.workoutLogs,
      recommendations: state.recommendations,
    }));
  } catch (error) {
    console.error('保存本地存储失败:', error);
  }
};

export const useFitnessStore = create<FitnessStore>((set, get) => {
  const savedState = loadFromLocalStorage();

  return {
    currentStats: savedState?.currentStats ?? null,
    workoutLogs: savedState?.workoutLogs ?? [],
    recommendations: savedState?.recommendations ?? [],
    userGoal: savedState?.userGoal ?? null,
    workoutPlan: savedState?.workoutPlan ?? null,

    setBodyStats: (stats) =>
      set((state) => {
        const newState = { ...state, currentStats: stats };
        saveToLocalStorage(newState);
        return newState;
      }),

    getBodyStatsHistory: () => {
      const stats = JSON.parse(localStorage.getItem('bodyStatsHistory') || '[]');
      return stats;
    },

    addBodyStats: (stats) => {
      set((state) => {
        const history = state.getBodyStatsHistory();
        history.push(stats);
        localStorage.setItem('bodyStatsHistory', JSON.stringify(history));
        const newState = { ...state, currentStats: stats };
        saveToLocalStorage(newState);
        return newState;
      });
    },

    setUserGoal: (goal) =>
      set((state) => {
        const newState = { ...state, userGoal: goal };
        saveToLocalStorage(newState);
        return newState;
      }),

    setWorkoutPlan: (plan) =>
      set((state) => {
        const newState = { ...state, workoutPlan: plan };
        saveToLocalStorage(newState);
        return newState;
      }),

    generatePlan: (mode, goal, stats) =>
      set((state) => {
        const plan = generateInitialPlan(mode);
        const newState = { ...state, workoutPlan: plan };
        saveToLocalStorage(newState);
        return newState;
      }),

    generateRecommendations: (stats, goal) =>
      set((state) => {
        const recommendations = generateRecommendationsHelper(stats, goal);
        const newState = { ...state, recommendations };
        saveToLocalStorage(newState);
        return newState;
      }),

    addWorkoutLog: (log) =>
      set((state) => {
        const newState = {
          ...state,
          workoutLogs: [...state.workoutLogs, log],
        };
        saveToLocalStorage(newState);
        return newState;
      }),
  };
});
