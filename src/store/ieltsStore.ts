import { create } from 'zustand';

export type TaskCategory =
  | 'baseline'
  | 'listening'
  | 'reading'
  | 'writing'
  | 'speaking'
  | 'vocab'
  | 'mock'
  | 'mindset'
  | 'skills'
  | 'habit';

export interface IeltsTask {
  id: string;
  title: string;
  frequency: string;
  category: TaskCategory;
  estimateMinutes?: number;
}

export interface IeltsPhase {
  id: string;
  title: string;
  timeframe: string;
  keywords: string[];
  focus: string;
  tasks: IeltsTask[];
  tips: string[];
  notes?: string;
}

export interface IeltsCheckin {
  id: string;
  date: string;
  durationMinutes: number;
  mood: number;
  focus: number;
  notes: string;
  completedTaskIds: string[];
}

export interface IeltsScore {
  id: string;
  date: string;
  type: 'mock' | 'practice' | 'official';
  listening: number;
  reading: number;
  writing: number;
  speaking: number;
  overall: number;
  notes: string;
}

interface IeltsStore {
  targetBand: number;
  startDate: string;
  examDate: string;
  weeklyHoursGoal: number;
  phases: IeltsPhase[];
  checkins: IeltsCheckin[];
  scores: IeltsScore[];
  updatePlanMeta: (data: Partial<Pick<IeltsStore, 'targetBand' | 'startDate' | 'examDate' | 'weeklyHoursGoal'>>) => void;
  updatePhaseNotes: (phaseId: string, notes: string) => void;
  updateTask: (phaseId: string, taskId: string, title: string) => void;
  addTask: (phaseId: string, task: Omit<IeltsTask, 'id'>) => void;
  removeTask: (phaseId: string, taskId: string) => void;
  addCheckin: (checkin: Omit<IeltsCheckin, 'id'>) => void;
  removeCheckin: (checkinId: string) => void;
  addScore: (score: Omit<IeltsScore, 'id'>) => void;
  removeScore: (scoreId: string) => void;
  resetPlan: () => void;
}

const createId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `id_${Date.now()}_${Math.random().toString(16).slice(2)}`;

const defaultPhases: IeltsPhase[] = [
  {
    id: 'phase-1',
    title: '阶段一：摸底与磨合',
    timeframe: '第 1 个月',
    keywords: ['找感觉', '积累', '不强求正确率'],
    focus: '建立语感与日常英语输入节奏，记录当前水平和薄弱项。',
    tasks: [
      {
        id: 'p1-task-1',
        title: '完成一套雅思听力 + 阅读摸底（严格按考试时间）',
        frequency: '第 1 周一次',
        category: 'baseline',
        estimateMinutes: 150,
      },
      {
        id: 'p1-task-2',
        title: '通勤/发呆时听 20-30 分钟 BBC 6 Minute English 或简单播客',
        frequency: '每日',
        category: 'listening',
        estimateMinutes: 25,
      },
      {
        id: 'p1-task-3',
        title: '刷雅思核心词汇 15-20 分钟（背单词 App）',
        frequency: '每日',
        category: 'vocab',
        estimateMinutes: 20,
      },
      {
        id: 'p1-task-4',
        title: '记录当前分数区间与最弱单项（只做现状记录）',
        frequency: '完成摸底后',
        category: 'skills',
        estimateMinutes: 10,
      },
    ],
    tips: [
      '刚开始错很多很正常，重点是唤醒语感。',
      '不急着分析错题，把时间留给输入。',
    ],
  },
  {
    id: 'phase-2',
    title: '阶段二：技巧突破与专项练习',
    timeframe: '第 2 个月',
    keywords: ['搞懂套路', '分项击破'],
    focus: '拆分听说读写，建立做题套路和稳定输出。',
    tasks: [
      {
        id: 'p2-task-1',
        title: '阅读真题每周 2-3 套（不限时）+ 精读错题',
        frequency: '每周',
        category: 'reading',
        estimateMinutes: 180,
      },
      {
        id: 'p2-task-2',
        title: '听力训练：听写关键信息（名词/数字/地点）',
        frequency: '每周 3-4 次',
        category: 'listening',
        estimateMinutes: 45,
      },
      {
        id: 'p2-task-3',
        title: '口语：用雅思哥 Part 1 题库自言自语回答 2-3 题',
        frequency: '每日',
        category: 'speaking',
        estimateMinutes: 15,
      },
      {
        id: 'p2-task-4',
        title: '写作：只看高分范文结构（Task 1/Task 2）',
        frequency: '每周 3 次',
        category: 'writing',
        estimateMinutes: 30,
      },
    ],
    tips: [
      '阅读重点是扫读与寻读，不必逐句翻译。',
      '口语像和朋友聊天，不背模板。',
    ],
  },
  {
    id: 'phase-3',
    title: '阶段三：实战模拟与输出',
    timeframe: '第 3 个月',
    keywords: ['限时训练', '动笔写', '开口说'],
    focus: '适应考试节奏，强化写作与口语输出。',
    tasks: [
      {
        id: 'p3-task-1',
        title: '周六上午 9:00-12:00 完整模拟（听力+阅读+写作）',
        frequency: '每周一次',
        category: 'mock',
        estimateMinutes: 180,
      },
      {
        id: 'p3-task-2',
        title: '写作：每周 1 篇大作文 + 1 篇小作文',
        frequency: '每周',
        category: 'writing',
        estimateMinutes: 120,
      },
      {
        id: 'p3-task-3',
        title: '口语：准备 3-5 个万能故事素材（Part 2）',
        frequency: '每周',
        category: 'speaking',
        estimateMinutes: 40,
      },
    ],
    tips: [
      '重点感受连续 3 小时的疲劳节奏，训练分配精力。',
      '写作逻辑通顺 > 华丽词汇。',
    ],
  },
  {
    id: 'phase-4',
    title: '阶段四：冲刺与心态调整',
    timeframe: '第 4 个月',
    keywords: ['查漏补缺', '保持手感', '放松'],
    focus: '稳住已有水平，调整心态与作息。',
    tasks: [
      {
        id: 'p4-task-1',
        title: '复盘前三个月错题，只看错题',
        frequency: '每周',
        category: 'skills',
        estimateMinutes: 90,
      },
      {
        id: 'p4-task-2',
        title: '每天一篇阅读 + 一段听力维持手感',
        frequency: '每日',
        category: 'habit',
        estimateMinutes: 40,
      },
      {
        id: 'p4-task-3',
        title: '口语模考：完整流程自录或找朋友模拟',
        frequency: '每周 1-2 次',
        category: 'speaking',
        estimateMinutes: 30,
      },
      {
        id: 'p4-task-4',
        title: '保证睡眠，不熬夜刷题，压力大就休息调整',
        frequency: '每日',
        category: 'mindset',
        estimateMinutes: 15,
      },
    ],
    tips: [
      '冲刺阶段不再攻克生僻词，把状态稳住。',
      '用游泳/力量训练搭配英文播客强化多巴胺联结。',
    ],
  },
];

const loadFromLocalStorage = () => {
  if (typeof window === 'undefined') return null;
  try {
    const saved = localStorage.getItem('ieltsStore');
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error('读取 IELTS 本地存储失败:', error);
    return null;
  }
};

const saveToLocalStorage = (state: IeltsStore) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(
      'ieltsStore',
      JSON.stringify({
        targetBand: state.targetBand,
        startDate: state.startDate,
        examDate: state.examDate,
        weeklyHoursGoal: state.weeklyHoursGoal,
        phases: state.phases,
        checkins: state.checkins,
        scores: state.scores,
      })
    );
  } catch (error) {
    console.error('保存 IELTS 本地存储失败:', error);
  }
};

const todayIso = () => new Date().toISOString().slice(0, 10);

export const useIeltsStore = create<IeltsStore>((set, get) => {
  const savedState = loadFromLocalStorage();

  return {
    targetBand: savedState?.targetBand ?? 6.5,
    startDate: savedState?.startDate ?? todayIso(),
    examDate: savedState?.examDate ?? '',
    weeklyHoursGoal: savedState?.weeklyHoursGoal ?? 8,
    phases: savedState?.phases ?? defaultPhases,
    checkins: savedState?.checkins ?? [],
    scores: savedState?.scores ?? [],

    updatePlanMeta: (data) =>
      set((state) => {
        const newState = { ...state, ...data } as IeltsStore;
        saveToLocalStorage(newState);
        return newState;
      }),

    updatePhaseNotes: (phaseId, notes) =>
      set((state) => {
        const phases = state.phases.map((phase) =>
          phase.id === phaseId ? { ...phase, notes } : phase
        );
        const newState = { ...state, phases };
        saveToLocalStorage(newState);
        return newState;
      }),

    updateTask: (phaseId, taskId, title) =>
      set((state) => {
        const phases = state.phases.map((phase) => {
          if (phase.id !== phaseId) return phase;
          const tasks = phase.tasks.map((task) =>
            task.id === taskId ? { ...task, title } : task
          );
          return { ...phase, tasks };
        });
        const newState = { ...state, phases };
        saveToLocalStorage(newState);
        return newState;
      }),

    addTask: (phaseId, task) =>
      set((state) => {
        const phases = state.phases.map((phase) => {
          if (phase.id !== phaseId) return phase;
          return {
            ...phase,
            tasks: [...phase.tasks, { ...task, id: createId() }],
          };
        });
        const newState = { ...state, phases };
        saveToLocalStorage(newState);
        return newState;
      }),

    removeTask: (phaseId, taskId) =>
      set((state) => {
        const phases = state.phases.map((phase) => {
          if (phase.id !== phaseId) return phase;
          return {
            ...phase,
            tasks: phase.tasks.filter((task) => task.id !== taskId),
          };
        });
        const newState = { ...state, phases };
        saveToLocalStorage(newState);
        return newState;
      }),

    addCheckin: (checkin) =>
      set((state) => {
        const existingIndex = state.checkins.findIndex(
          (item) => item.date === checkin.date
        );
        let updatedCheckins = [...state.checkins];
        if (existingIndex >= 0) {
          updatedCheckins[existingIndex] = {
            ...checkin,
            id: state.checkins[existingIndex].id,
          };
        } else {
          updatedCheckins = [{ ...checkin, id: createId() }, ...updatedCheckins];
        }
        const newState = { ...state, checkins: updatedCheckins };
        saveToLocalStorage(newState);
        return newState;
      }),

    removeCheckin: (checkinId) =>
      set((state) => {
        const newState = {
          ...state,
          checkins: state.checkins.filter((checkin) => checkin.id !== checkinId),
        };
        saveToLocalStorage(newState);
        return newState;
      }),

    addScore: (score) =>
      set((state) => {
        const newState = {
          ...state,
          scores: [{ ...score, id: createId() }, ...state.scores],
        };
        saveToLocalStorage(newState);
        return newState;
      }),

    removeScore: (scoreId) =>
      set((state) => {
        const newState = {
          ...state,
          scores: state.scores.filter((score) => score.id !== scoreId),
        };
        saveToLocalStorage(newState);
        return newState;
      }),

    resetPlan: () =>
      set((state) => {
        const newState = {
          ...state,
          phases: defaultPhases,
          checkins: [],
          scores: [],
        };
        saveToLocalStorage(newState);
        return newState;
      }),
  };
});
