'use client';

import { useMemo } from 'react';
import { addMonths, differenceInCalendarDays, format, isValid, parseISO } from 'date-fns';
import { useIeltsStore } from '@/store/ieltsStore';

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const getStreak = (dates: string[]) => {
  if (dates.length === 0) return 0;
  const unique = Array.from(new Set(dates)).sort().reverse();
  let streak = 0;
  let cursor = new Date();
  for (const date of unique) {
    const current = new Date(date);
    if (differenceInCalendarDays(cursor, current) === 0) {
      streak += 1;
      cursor = new Date(current);
      cursor.setDate(cursor.getDate() - 1);
      continue;
    }
    if (differenceInCalendarDays(cursor, current) === 1) {
      streak += 1;
      cursor = new Date(current);
      cursor.setDate(cursor.getDate() - 1);
      continue;
    }
    break;
  }
  return streak;
};

export default function IeltsOverview() {
  const { targetBand, startDate, examDate, weeklyHoursGoal, checkins, phases } =
    useIeltsStore();

  const progress = useMemo(() => {
    const parsedStart = startDate ? parseISO(startDate) : new Date();
    const start = isValid(parsedStart) ? parsedStart : new Date();
    const parsedEnd = examDate ? parseISO(examDate) : null;
    const end = parsedEnd && isValid(parsedEnd) ? parsedEnd : addMonths(start, 4);
    const total = Math.max(1, differenceInCalendarDays(end, start));
    const passed = clamp(differenceInCalendarDays(new Date(), start), 0, total);
    const percentage = (passed / total) * 100;
    return {
      start,
      end,
      total,
      passed,
      percentage: clamp(percentage, 0, 100),
    };
  }, [startDate, examDate]);

  const currentPhase = useMemo(() => {
    if (phases.length === 0) return null;
    const index = Math.min(
      phases.length - 1,
      Math.floor((progress.passed / progress.total) * phases.length)
    );
    return phases[index];
  }, [phases, progress]);

  const recentMinutes = useMemo(() => {
    const recent = checkins.filter((checkin) => {
      const days = differenceInCalendarDays(new Date(), new Date(checkin.date));
      return days >= 0 && days < 7;
    });
    return recent.reduce((sum, item) => sum + item.durationMinutes, 0);
  }, [checkins]);

  const streak = useMemo(
    () => getStreak(checkins.map((checkin) => checkin.date)),
    [checkins]
  );

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#f7efe1] via-[#f1dcc2] to-[#f6cfa6] p-10 text-slate-900 shadow-[0_35px_80px_-50px_rgba(120,72,10,0.45)]">
      <div className="absolute -top-24 -right-20 h-60 w-60 rounded-full bg-[#fce9cd] blur-3xl" />
      <div className="absolute bottom-[-120px] left-[-60px] h-64 w-64 rounded-full bg-[#fbd7b1] blur-3xl" />
      <div className="relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-[#7a4a12]">
              4 个月雅思 6.5 冲刺计划
            </p>
            <h1 className="text-4xl font-semibold text-[#2f1a08] md:text-5xl font-[var(--font-display)]">
              IELTS Study Studio
            </h1>
            <p className="max-w-xl text-lg text-[#4b3115]">
              用阶段计划 + 打卡记录 + 成绩追踪，把每天的努力变成可见的提升。
            </p>
          </div>
          <div className="rounded-2xl border border-white/70 bg-white/70 px-6 py-4 shadow-lg backdrop-blur">
            <p className="text-xs uppercase tracking-[0.2em] text-[#7b5a34]">
              目标分数
            </p>
            <p className="mt-2 text-4xl font-semibold text-[#1f1206]">{targetBand.toFixed(1)}</p>
            <p className="text-sm text-[#6b5131]">冲刺目标：总分 6.5</p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-[2fr_1fr]">
          <div className="rounded-2xl border border-white/70 bg-white/70 p-6 shadow-md">
            <div className="flex items-center justify-between text-sm text-[#6a4b2b]">
              <span>时间进度</span>
              <span>
                {format(progress.start, 'yyyy/MM/dd')} -{' '}
                {format(progress.end, 'yyyy/MM/dd')}
              </span>
            </div>
            <div className="mt-4 h-3 w-full rounded-full bg-[#f1d4b4]">
              <div
                className="h-3 rounded-full bg-gradient-to-r from-[#b85b1c] via-[#d06a24] to-[#f0a45c]"
                style={{ width: `${progress.percentage}%` }}
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-4 text-sm text-[#5c3b1b]">
              <span>已完成 {progress.passed} 天</span>
              <span>共 {progress.total} 天</span>
              <span>本周学习 {Math.round(recentMinutes / 60)} 小时</span>
            </div>
          </div>
          <div className="rounded-2xl border border-white/70 bg-white/80 p-6 shadow-md">
            <p className="text-sm text-[#6a4b2b]">今日状态</p>
            <div className="mt-4 space-y-2 text-sm text-[#3f2612]">
              <div className="flex items-center justify-between">
                <span>当前阶段</span>
                <span className="font-medium">{currentPhase?.title ?? '未设置'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>每周目标时长</span>
                <span className="font-medium">{weeklyHoursGoal} 小时</span>
              </div>
              <div className="flex items-center justify-between">
                <span>连续打卡</span>
                <span className="font-medium">{streak} 天</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
