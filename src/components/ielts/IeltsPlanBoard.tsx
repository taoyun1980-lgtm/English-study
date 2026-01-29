'use client';

import { useMemo, useState } from 'react';
import { TaskCategory, useIeltsStore } from '@/store/ieltsStore';

const categoryLabels: Record<string, string> = {
  baseline: '摸底',
  listening: '听力',
  reading: '阅读',
  writing: '写作',
  speaking: '口语',
  vocab: '词汇',
  mock: '模考',
  mindset: '心态',
  skills: '技巧',
  habit: '习惯',
};

export default function IeltsPlanBoard() {
  const { phases, updateTask, addTask, removeTask, updatePhaseNotes } =
    useIeltsStore();
  const [editing, setEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState<Record<string, string>>({});
  const [newTaskText, setNewTaskText] = useState<Record<string, string>>({});
  const [newTaskCategory, setNewTaskCategory] = useState<Record<string, TaskCategory>>({});

  const taskCount = useMemo(
    () => phases.reduce((sum, phase) => sum + phase.tasks.length, 0),
    [phases]
  );

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-[#2d1a0b] font-[var(--font-display)]">
            学习计划地图
          </h2>
          <p className="text-sm text-[#7a5c3b]">
            共 {phases.length} 个阶段 · {taskCount} 项任务
          </p>
        </div>
        <button
          onClick={() => setEditing((prev) => !prev)}
          className="rounded-full border border-[#c89a6a] px-5 py-2 text-sm font-medium text-[#7a4a12] transition hover:bg-[#f5dfc2]"
        >
          {editing ? '完成编辑' : '编辑计划'}
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {phases.map((phase) => (
          <div
            key={phase.id}
            className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-[0_25px_60px_-45px_rgba(88,60,25,0.45)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#a0733f]">
                  {phase.timeframe}
                </p>
                <h3 className="text-xl font-semibold text-[#2b1a0b] font-[var(--font-display)]">
                  {phase.title}
                </h3>
              </div>
              <span className="rounded-full bg-[#f4dcc0] px-3 py-1 text-xs text-[#7a4a12]">
                {phase.keywords.join(' · ')}
              </span>
            </div>
            <p className="mt-3 text-sm text-[#6b4b2d]">{phase.focus}</p>

            <div className="mt-4 space-y-3">
              {phase.tasks.map((task) => (
                <div
                  key={task.id}
                  className="rounded-2xl border border-[#f1ddc7] bg-[#fff8ee] p-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      {editing ? (
                        <input
                          value={draftTitle[task.id] ?? task.title}
                          onChange={(event) =>
                            setDraftTitle((prev) => ({
                              ...prev,
                              [task.id]: event.target.value,
                            }))
                          }
                          onBlur={(event) =>
                            updateTask(phase.id, task.id, event.target.value)
                          }
                          className="w-full rounded-lg border border-[#e8c9a3] bg-white px-3 py-2 text-sm text-[#3d2412]"
                        />
                      ) : (
                        <p className="text-sm font-medium text-[#3d2412]">
                          {task.title}
                        </p>
                      )}
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#7b5a34]">
                        <span className="rounded-full bg-[#f1ddc7] px-2 py-1">
                          {categoryLabels[task.category] ?? task.category}
                        </span>
                        <span>{task.frequency}</span>
                        {task.estimateMinutes && (
                          <span>{task.estimateMinutes} 分钟</span>
                        )}
                      </div>
                    </div>
                    {editing && (
                      <button
                        onClick={() => removeTask(phase.id, task.id)}
                        className="text-xs text-[#a0482c]"
                      >
                        删除
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-[#efd8bd] bg-[#fff4e5] p-4 text-sm text-[#6b4b2d]">
              <p className="font-medium text-[#5c3416]">阶段提示</p>
              <ul className="mt-2 space-y-1">
                {phase.tips.map((tip) => (
                  <li key={tip}>• {tip}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4">
              <label className="text-xs uppercase tracking-[0.2em] text-[#9a7243]">
                你的调整备注
              </label>
              <textarea
                value={phase.notes ?? ''}
                onChange={(event) => updatePhaseNotes(phase.id, event.target.value)}
                rows={3}
                placeholder="补充你想调整的节奏、材料或偏好"
                className="mt-2 w-full rounded-2xl border border-[#ead3b9] bg-white/90 px-4 py-3 text-sm text-[#3d2412]"
              />
            </div>

            {editing && (
              <div className="mt-4 rounded-2xl border border-dashed border-[#d8b28d] bg-white/70 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[#9a7243]">
                  新增任务
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  <input
                    value={newTaskText[phase.id] ?? ''}
                    onChange={(event) =>
                      setNewTaskText((prev) => ({
                        ...prev,
                        [phase.id]: event.target.value,
                      }))
                    }
                    placeholder="写下新的学习任务"
                    className="w-full rounded-lg border border-[#e8c9a3] bg-white px-3 py-2 text-sm text-[#3d2412]"
                  />
                  <select
                    value={newTaskCategory[phase.id] ?? 'skills'}
                    onChange={(event) =>
                      setNewTaskCategory((prev) => ({
                        ...prev,
                        [phase.id]: event.target.value as TaskCategory,
                      }))
                    }
                    className="w-full rounded-lg border border-[#e8c9a3] bg-white px-3 py-2 text-sm text-[#3d2412]"
                  >
                    {Object.entries(categoryLabels).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => {
                      const text = newTaskText[phase.id]?.trim();
                      if (!text) return;
                      addTask(phase.id, {
                        title: text,
                        category: newTaskCategory[phase.id] ?? 'skills',
                        frequency: '自定义',
                      });
                      setNewTaskText((prev) => ({ ...prev, [phase.id]: '' }));
                    }}
                    className="rounded-full bg-[#7a4a12] px-4 py-2 text-sm text-white"
                  >
                    添加任务
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
