# 动作演示系统 - 实现说明

## 概述
本文档说明了如何在健身计划应用中添加详细的动作演示功能，包括步骤、技巧和难度等级。

## 实现的功能

### 1. **动作库（Exercise Library）**
位置：`src/data/exerciseLibrary.ts`

包含了 20+ 种常见健身动作的详细信息：
- **动作名称** - 中文名称（如"杠铃卧推"）
- **步骤（Steps）** - 6-8 个详细的动作执行步骤
- **技巧（Tips）** - 3-5 个训练技巧和注意事项
- **难度（Difficulty）** - 初级（beginner）、中级（intermediate）、高级（advanced）

#### 包含的动作列表：
1. 杠铃卧推 - 胸部基础动作
2. 杠铃硬拉 - 背部和腿部复合动作
3. 杠铃深蹲 - 腿部基础动作
4. 杠铃划船 - 背部宽度
5. 哑铃飞鸟 - 胸部孤立动作
6. 绳索下压 - 三头肌孤立动作
7. 高位下拉 - 背部宽度
8. 腿部推蹬 - 腿部爆发力
9. 腿弯举 - 大腿后侧
10. 腿部伸展 - 股四头肌孤立
11. 杠铃肩推 - 肩部复合动作
12. 侧平举 - 侧肩部孤立
13. 反向飞鸟 - 后肩部
14. 杠铃弯举 - 二头肌基础
15. 哑铃锤式弯举 - 肱肌训练
16. 上斜卧推 - 上胸部
17. 哑铃三头肌伸展 - 三头肌孤立
18. 提踵 - 小腿训练

### 2. **动作库集成**
位置：`src/store/fitnessStore.ts`

#### 导入库
```typescript
import { exerciseLibrary } from '@/data/exerciseLibrary';
```

#### 辅助函数
```typescript
const enrichExerciseWithDetails = (exerciseName: string) => {
  const details = exerciseLibrary[exerciseName];
  return details ? { ...details } : {};
};
```

#### 自动填充逻辑
在 `generateInitialPlan()` 函数中，返回结果前添加详细信息：
```typescript
const enrichedPlans = plans[mode].map(day => ({
  ...day,
  exercises: day.exercises.map(exercise => ({
    ...exercise,
    ...enrichExerciseWithDetails(exercise.name),
  })),
}));
return enrichedPlans;
```

### 3. **动作详情模态框**
位置：`src/components/ExerciseDetail.tsx`

#### 功能特性：
- **步骤导航** - 上一步/下一步按钮
- **自动播放** - 可切换的自动循环播放
- **动画效果** - Shimmer 动画展示步骤
- **步骤指示器** - 显示当前步骤位置（如 "1 / 7"）
- **快速访问** - 点击按钮快速跳转到特定步骤
- **技巧显示** - 以黄色高亮显示训练技巧
- **难度指示器** - 显示动作难度等级
- **注释显示** - 如果有额外的动作注释

#### 视觉设计：
- 渐变标题（蓝色）
- 响应式网格布局
- 悬停效果和过渡
- 进度条显示完成度

### 4. **用户界面集成**
位置：`src/components/WorkoutPlanDisplay.tsx`

#### 交互改进：
- 每个动作变成可点击的按钮
- 点击动作时打开 ExerciseDetail 模态框
- 有步骤的动作显示绿色的 "📖 查看步骤" 徽章
- 动作卡片有悬停效果和缩放动画

#### 代码示例：
```tsx
<button
  onClick={() => setSelectedExercise(exercise)}
  className="w-full text-left bg-white p-4 rounded-lg..."
>
  {/* 动作内容 */}
</button>
```

## 训练模式支持

所有 5 种训练模式都已自动集成步骤和技巧信息：

### 1. **三分化（3-Split）**
- Day 1: 胸部和三头肌
- Day 2: 背部和二头肌
- Day 3: 腿部

### 2. **四分化（4-Split）**
- Day 1: 胸部
- Day 2: 背部
- Day 3: 腿部
- Day 4: 肩部和手臂

### 3. **五分化（5-Split）**
- Day 1: 胸部
- Day 2: 背部
- Day 3: 腿部
- Day 4: 肩部
- Day 5: 手臂

### 4. **上下分化（Upper-Lower）**
- Day 1: 上身推
- Day 2: 下身
- Day 3: 上身拉
- Day 4: 下身腿部

### 5. **PPL（推/拉/腿）**
- Day 1: 推动（Chest, Shoulders, Triceps）
- Day 2: 拉动（Back, Biceps）
- Day 3: 腿部（Legs）
- （重复）

## 使用说明

### 对于用户：
1. 输入身体状态（身高、体重等）
2. 设置训练目标和模式
3. 查看生成的训练计划
4. **点击任何动作名称**查看详细的步骤和技巧
5. 在弹窗中：
   - 使用"上一步/下一步"按钮浏览步骤
   - 点击步骤编号快速跳转
   - 点击"自动播放"自动循环浏览步骤
   - 查看下方的技巧和难度信息

### 对于开发者：
要添加新动作：
1. 在 `src/data/exerciseLibrary.ts` 中添加新条目
2. 在 `src/store/fitnessStore.ts` 中的训练计划中使用该动作名称
3. 系统会自动从库中拉取步骤和技巧信息

```typescript
// 添加新动作的模板
'新动作名称': {
  steps: [
    '步骤1: ...',
    '步骤2: ...',
    // ... 更多步骤
  ],
  tips: [
    '技巧1: ...',
    '技巧2: ...',
    // ... 更多技巧
  ],
  difficulty: 'intermediate', // 'beginner' | 'intermediate' | 'advanced'
},
```

## 技术栈

- **前端框架** - Next.js 14+ 与 App Router
- **动画库** - Framer Motion
- **样式** - Tailwind CSS
- **状态管理** - Zustand
- **类型系统** - TypeScript

## 类型定义

WorkoutExercise 接口已更新：
```typescript
interface WorkoutExercise {
  name: string;
  sets: number;
  reps: string;
  restSeconds: number;
  steps?: string[];           // 新增
  tips?: string[];            // 新增
  difficulty?: 'beginner' | 'intermediate' | 'advanced'; // 新增
  notes?: string;
}
```

## 文件结构

```
src/
├── data/
│   └── exerciseLibrary.ts          # 动作库（12KB+）
├── store/
│   └── fitnessStore.ts             # 集成了动作库的 Zustand store
├── components/
│   ├── ExerciseDetail.tsx           # 动作详情模态框（166 行）
│   ├── WorkoutPlanDisplay.tsx       # 更新了点击交互
│   ├── BodyStatsForm.tsx
│   ├── GoalSettingForm.tsx
│   └── RecommendationsDisplay.tsx
├── types/
│   └── index.ts                     # 更新了 WorkoutExercise 类型
└── app/
    └── page.tsx
```

## 数据流

```
用户选择训练模式
    ↓
generateInitialPlan() 执行
    ↓
基础计划数据 + enrichExerciseWithDetails()
    ↓
enrichedPlans (包含 steps, tips, difficulty)
    ↓
Zustand store 更新 workoutPlan
    ↓
WorkoutPlanDisplay 渲染计划
    ↓
用户点击动作 → 打开 ExerciseDetail 模态框
    ↓
浏览步骤、技巧、难度信息
```

## 未来增强

- [ ] 添加动作视频/图片占位符
- [ ] 实现自动播放的定时器（每步 3 秒）
- [ ] 添加更多动作到库中
- [ ] 支持自定义动作说明
- [ ] 导出动作说明为 PDF
- [ ] 语音指导功能
- [ ] 动作完成检查表

## 测试步骤

1. 访问 http://localhost:3000
2. 输入身体状态信息
3. 选择训练目标和模式
4. 查看生成的训练计划
5. **点击任何动作** - 应看到 ExerciseDetail 模态框
6. 查看步骤、技巧和难度信息
7. 测试步骤导航和自动播放功能

---

**创建日期**: 2025-01-19  
**版本**: 1.0  
**状态**: 完成并集成
