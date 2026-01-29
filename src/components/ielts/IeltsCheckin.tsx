'use client';

import { useMemo, useState } from 'react';
import { useIeltsStore } from '@/store/ieltsStore';

const moodLabels = ['疲惫', '一般', '稳定', '不错', '爆发'];

export default function IeltsCheckin() {
  const { phases, checkins, addCheckin, removeCheckin } = useIeltsStore();
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [duration, setDuration] = useState(40);
  const [mood, setMood] = useState(3);
  const [focus, setFocus] = useState(3);
  const [notes, setNotes] = useState('');
  const [selectedTasks, setSelectedTasks] = useState<string[]>([]);

  const tasks = useMemo(
    () => phases.flatMap((phase) => phase.tasks),
    [phases]
  );

  const handleToggleTask = (taskId: string) => {
    setSelectedTasks((prev) =>
      prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]
    );
  };

  const handleSubmit = () => {
    addCheckin({
      date,
      durationMinutes: duration,
      mood,
      focus,
      notes,
      completedTaskIds: selectedTasks,
    });
    setNotes('');
  };

  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-[0_25px_60px_-45px_rgba(88,60,25,0.35)]">
        <h2 className="text-2xl font-semibold text-[#2d1a0b] font-[var(--font-display)]">
          今日打卡
        </h2>
        <p className="mt-2 text-sm text-[#7a5c3b]">
          记录学习时长、完成的任务与感受，系统会自动覆盖同一天的记录。
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="text-sm text-[#6b4b2d]">
            日期
            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="mt-2 w-full rounded-xl border border-[#e6c8a5] bg-white px-3 py-2"
            />
          </label>
          <label className="text-sm text-[#6b4b2d]">
            学习时长（分钟）
            <input
              type="number"
              value={duration}
              min={10}
              onChange={(event) => setDuration(Number(event.target.value))}
              className="mt-2 w-full rounded-xl border border-[#e6c8a5] bg-white px-3 py-2"
            />
          </label>
          <label className="text-sm text-[#6b4b2d]">
            心情指数（1-5）
            <input
              type="range"
              min={1}
              max={5}
              value={mood}
              onChange={(event) => setMood(Number(event.target.value))}
              className="mt-2 w-full"
            />
            <span className="text-xs text-[#7a4a12]">
              {mood} - {moodLabels[mood - 1]}
            </span>
          </label>
          <label className="text-sm text-[#6b4b2d]">
            专注指数（1-5）
            <input
              type="range"
              min={1}
              max={5}
              value={focus}
              onChange={(event) => setFocus(Number(event.target.value))}
              className="mt-2 w-full"
            />
            <span className="text-xs text-[#7a4a12]">{focus} / 5</span>
          </label>
        </div>

        <div className="mt-6">
          <p className="text-sm text-[#6b4b2d]">完成的任务</p>
          <div className="mt-3 grid gap-2 md:grid-cols-2">
            {tasks.map((task) => (
              <label
                key={task.id}
                className={`flex items-start gap-2 rounded-xl border px-3 py-2 text-sm transition ${
                  selectedTasks.includes(task.id)
                    ? 'border-[#c37a2b] bg-[#fff0df]'
                    : 'border-[#ead3b9] bg-white'
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedTasks.includes(task.id)}
                  onChange={() => handleToggleTask(task.id)}
                  className="mt-1"
                />
                <span className="text-[#3d2412]">{task.title}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <label className="text-sm text-[#6b4b2d]">
            学习感受 / 调整
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              rows={3}
              placeholder="记录今天最有效的策略或遇到的卡点"
              className="mt-2 w-full rounded-2xl border border-[#ead3b9] bg-white px-4 py-3"
            />
          </label>
        </div>

        <button
          onClick={handleSubmit}
          className="mt-6 w-full rounded-full bg-[#7a4a12] py-3 text-sm font-semibold text-white"
        >
          完成打卡
        </button>
      </div>

      <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-[0_25px_60px_-45px_rgba(88,60,25,0.35)]">
        <h3 className="text-xl font-semibold text-[#2d1a0b] font-[var(--font-display)]">
          最近记录
        </h3>
        <div className="mt-4 space-y-3">
          {checkins.length === 0 && (
            <p className="text-sm text-[#7a5c3b]">还没有打卡记录。</p>
          )}
          {checkins.slice(0, 6).map((checkin) => (
            <div
              key={checkin.id}
              className="rounded-2xl border border-[#ead3b9] bg-[#fff8ee] p-4"
            >
              <div className="flex items-center justify-between text-sm text-[#5c3b1b]">
                <span>{checkin.date}</span>
                <span>{checkin.durationMinutes} 分钟</span>
              </div>
              <p className="mt-2 text-xs text-[#7a5c3b]">
                心情 {checkin.mood}/5 · 专注 {checkin.focus}/5 · 完成 {checkin.completedTaskIds.length} 项
              </p>
              {checkin.notes && (
                <p className="mt-2 text-sm text-[#3d2412]">{checkin.notes}</p>
              )}
              <button
                onClick={() => removeCheckin(checkin.id)}
                className="mt-3 text-xs text-[#a0482c]"
              >
                删除
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
