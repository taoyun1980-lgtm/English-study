'use client';

import { useMemo, useState } from 'react';
import { useIeltsStore } from '@/store/ieltsStore';

const roundToHalf = (value: number) => Math.round(value * 2) / 2;

export default function IeltsScoreTracker() {
  const { scores, addScore, removeScore } = useIeltsStore();
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [type, setType] = useState<'mock' | 'practice' | 'official'>('practice');
  const [listening, setListening] = useState(5.5);
  const [reading, setReading] = useState(5.5);
  const [writing, setWriting] = useState(5.5);
  const [speaking, setSpeaking] = useState(5.5);
  const [notes, setNotes] = useState('');

  const overall = useMemo(
    () => roundToHalf((listening + reading + writing + speaking) / 4),
    [listening, reading, writing, speaking]
  );

  const averages = useMemo(() => {
    if (scores.length === 0) return null;
    const sum = scores.reduce(
      (acc, score) => {
        acc.listening += score.listening;
        acc.reading += score.reading;
        acc.writing += score.writing;
        acc.speaking += score.speaking;
        acc.overall += score.overall;
        return acc;
      },
      { listening: 0, reading: 0, writing: 0, speaking: 0, overall: 0 }
    );
    return {
      listening: roundToHalf(sum.listening / scores.length),
      reading: roundToHalf(sum.reading / scores.length),
      writing: roundToHalf(sum.writing / scores.length),
      speaking: roundToHalf(sum.speaking / scores.length),
      overall: roundToHalf(sum.overall / scores.length),
    };
  }, [scores]);

  const handleSubmit = () => {
    addScore({
      date,
      type,
      listening,
      reading,
      writing,
      speaking,
      overall,
      notes,
    });
    setNotes('');
  };

  return (
    <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-[0_25px_60px_-45px_rgba(88,60,25,0.35)]">
        <h2 className="text-2xl font-semibold text-[#2d1a0b] font-[var(--font-display)]">
          成绩记录
        </h2>
        <p className="mt-2 text-sm text-[#7a5c3b]">
          记录听说读写分数，系统自动计算总分。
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
            类型
            <select
              value={type}
              onChange={(event) => setType(event.target.value as typeof type)}
              className="mt-2 w-full rounded-xl border border-[#e6c8a5] bg-white px-3 py-2"
            >
              <option value="practice">练习</option>
              <option value="mock">模考</option>
              <option value="official">正式考试</option>
            </select>
          </label>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {([
            { label: '听力', value: listening, setter: setListening },
            { label: '阅读', value: reading, setter: setReading },
            { label: '写作', value: writing, setter: setWriting },
            { label: '口语', value: speaking, setter: setSpeaking },
          ] as const).map(({ label, value, setter }) => (
            <label key={label} className="text-sm text-[#6b4b2d]">
              {label}
              <input
                type="number"
                step={0.5}
                min={0}
                max={9}
                value={value}
                onChange={(event) => setter(Number(event.target.value))}
                className="mt-2 w-full rounded-xl border border-[#e6c8a5] bg-white px-3 py-2"
              />
            </label>
          ))}
        </div>

        <div className="mt-4 rounded-2xl bg-[#fff0df] px-4 py-3 text-sm text-[#5c3b1b]">
          当前总分：<span className="font-semibold">{overall.toFixed(1)}</span>
        </div>

        <label className="mt-4 block text-sm text-[#6b4b2d]">
          备注
          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            rows={3}
            placeholder="记录问题类型或复盘重点"
            className="mt-2 w-full rounded-2xl border border-[#ead3b9] bg-white px-4 py-3"
          />
        </label>

        <button
          onClick={handleSubmit}
          className="mt-6 w-full rounded-full bg-[#7a4a12] py-3 text-sm font-semibold text-white"
        >
          保存成绩
        </button>
      </div>

      <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-[0_25px_60px_-45px_rgba(88,60,25,0.35)]">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-[#2d1a0b] font-[var(--font-display)]">
            成绩趋势
          </h3>
          {averages && (
            <span className="rounded-full bg-[#f4dcc0] px-3 py-1 text-xs text-[#7a4a12]">
              平均总分 {averages.overall.toFixed(1)}
            </span>
          )}
        </div>

        <div className="mt-4 space-y-3">
          {scores.length === 0 && (
            <p className="text-sm text-[#7a5c3b]">还没有成绩记录。</p>
          )}
          {scores.map((score) => (
            <div
              key={score.id}
              className="rounded-2xl border border-[#ead3b9] bg-[#fff8ee] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#5c3b1b]">
                <span>{score.date}</span>
                <span>
                  {score.type === 'official'
                    ? '正式考试'
                    : score.type === 'mock'
                    ? '模考'
                    : '练习'}
                </span>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2 text-sm text-[#3d2412]">
                <span>听 {score.listening}</span>
                <span>读 {score.reading}</span>
                <span>写 {score.writing}</span>
                <span>说 {score.speaking}</span>
              </div>
              <div className="mt-2 text-sm text-[#7a4a12]">
                总分 {score.overall.toFixed(1)}
              </div>
              {score.notes && (
                <p className="mt-2 text-sm text-[#3d2412]">{score.notes}</p>
              )}
              <button
                onClick={() => removeScore(score.id)}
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
