'use client';

import { useState } from 'react';
import { useIeltsStore } from '@/store/ieltsStore';

export default function IeltsSettings() {
  const {
    targetBand,
    startDate,
    examDate,
    weeklyHoursGoal,
    updatePlanMeta,
    resetPlan,
  } = useIeltsStore();
  const [localTarget, setLocalTarget] = useState(targetBand);
  const [localStart, setLocalStart] = useState(startDate);
  const [localExam, setLocalExam] = useState(examDate);
  const [localHours, setLocalHours] = useState(weeklyHoursGoal);

  const handleSave = () => {
    updatePlanMeta({
      targetBand: localTarget,
      startDate: localStart || new Date().toISOString().slice(0, 10),
      examDate: localExam,
      weeklyHoursGoal: localHours,
    });
  };

  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-[0_25px_60px_-45px_rgba(88,60,25,0.35)]">
        <h2 className="text-2xl font-semibold text-[#2d1a0b] font-[var(--font-display)]">
          计划设置
        </h2>
        <p className="mt-2 text-sm text-[#7a5c3b]">
          调整起始日期、目标分数与每周投入时间。
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="text-sm text-[#6b4b2d]">
            目标分数
            <input
              type="number"
              min={4}
              max={9}
              step={0.5}
              value={localTarget}
              onChange={(event) => setLocalTarget(Number(event.target.value))}
              className="mt-2 w-full rounded-xl border border-[#e6c8a5] bg-white px-3 py-2"
            />
          </label>
          <label className="text-sm text-[#6b4b2d]">
            每周投入（小时）
            <input
              type="number"
              min={3}
              max={20}
              value={localHours}
              onChange={(event) => setLocalHours(Number(event.target.value))}
              className="mt-2 w-full rounded-xl border border-[#e6c8a5] bg-white px-3 py-2"
            />
          </label>
          <label className="text-sm text-[#6b4b2d]">
            计划开始日期
            <input
              type="date"
              value={localStart}
              onChange={(event) => setLocalStart(event.target.value)}
              className="mt-2 w-full rounded-xl border border-[#e6c8a5] bg-white px-3 py-2"
            />
          </label>
          <label className="text-sm text-[#6b4b2d]">
            考试日期（可选）
            <input
              type="date"
              value={localExam}
              onChange={(event) => setLocalExam(event.target.value)}
              className="mt-2 w-full rounded-xl border border-[#e6c8a5] bg-white px-3 py-2"
            />
          </label>
        </div>

        <button
          onClick={handleSave}
          className="mt-6 w-full rounded-full bg-[#7a4a12] py-3 text-sm font-semibold text-white"
        >
          保存设置
        </button>
      </div>

      <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-[0_25px_60px_-45px_rgba(88,60,25,0.35)]">
        <h3 className="text-xl font-semibold text-[#2d1a0b] font-[var(--font-display)]">
          计划策略提醒
        </h3>
        <div className="mt-4 space-y-3 text-sm text-[#5c3b1b]">
          <div className="rounded-2xl border border-[#ead3b9] bg-[#fff8ee] p-4">
            <p className="font-medium text-[#7a4a12]">6.5 分策略</p>
            <p className="mt-2">
              听力 + 阅读争取 6.5-7.0，写作/口语稳住 6.0 冲 6.5，重点在稳定输出和结构完整。
            </p>
          </div>
          <div className="rounded-2xl border border-[#ead3b9] bg-[#fff8ee] p-4">
            <p className="font-medium text-[#7a4a12]">身心节奏</p>
            <p className="mt-2">
              保证睡眠，不熬夜刷题，压力大就暂停去游泳或做力量训练。
            </p>
          </div>
        </div>

        <button
          onClick={resetPlan}
          className="mt-6 w-full rounded-full border border-[#cfa77b] py-3 text-sm font-semibold text-[#7a4a12]"
        >
          重置计划与记录
        </button>
      </div>
    </section>
  );
}
