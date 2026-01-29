'use client';

import { useState } from 'react';
import IeltsOverview from '@/components/ielts/IeltsOverview';
import IeltsPlanBoard from '@/components/ielts/IeltsPlanBoard';
import IeltsCheckin from '@/components/ielts/IeltsCheckin';
import IeltsScoreTracker from '@/components/ielts/IeltsScoreTracker';
import IeltsSettings from '@/components/ielts/IeltsSettings';

const tabs = [
  { id: 'overview', label: '总览' },
  { id: 'plan', label: '学习计划' },
  { id: 'checkin', label: '打卡' },
  { id: 'scores', label: '成绩追踪' },
  { id: 'settings', label: '设置' },
] as const;

type TabId = (typeof tabs)[number]['id'];

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');

  return (
    <div className="min-h-screen bg-[#f6efe5] text-[#2b1a0b]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,226,185,0.6),_rgba(246,239,229,0.9)_55%,_rgba(233,214,191,0.7)_100%)]" />
      <header className="mx-auto max-w-6xl px-6 pb-6 pt-10">
        <IeltsOverview />
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-16">
        <div className="sticky top-4 z-10 mb-8 flex flex-wrap gap-3 rounded-full border border-white/70 bg-white/70 p-2 shadow-lg backdrop-blur">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                activeTab === tab.id
                  ? 'bg-[#7a4a12] text-white'
                  : 'text-[#6b4b2d] hover:bg-[#f5dfc2]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="space-y-10">
          {activeTab === 'overview' && (
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-[0_25px_60px_-45px_rgba(88,60,25,0.35)]">
                <h2 className="text-2xl font-semibold text-[#2d1a0b] font-[var(--font-display)]">
                  学习节奏建议
                </h2>
                <p className="mt-3 text-sm text-[#6b4b2d]">
                  把 4 个月拆成 4 个阶段：前 2 个月建立输入习惯和技巧，后 2 个月进入输出和模拟。
                  每周留出 1 天轻量复盘，防止疲劳。
                </p>
                <div className="mt-5 grid gap-3 text-sm text-[#5c3b1b]">
                  <div className="rounded-2xl border border-[#ead3b9] bg-[#fff8ee] p-4">
                    <p className="font-medium text-[#7a4a12]">优势利用</p>
                    <p className="mt-2">
                      结合游泳/力量训练，把英语听力放在通勤或训练路上，保持愉悦感。
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#ead3b9] bg-[#fff8ee] p-4">
                    <p className="font-medium text-[#7a4a12]">心态守则</p>
                    <p className="mt-2">
                      不盯正确率，专注于排除错误选项。6.5 允许犯错，稳定比完美更重要。
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-[0_25px_60px_-45px_rgba(88,60,25,0.35)]">
                <h2 className="text-2xl font-semibold text-[#2d1a0b] font-[var(--font-display)]">
                  今日行动清单
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-[#5c3b1b]">
                  <li className="rounded-2xl border border-[#ead3b9] bg-[#fff8ee] p-4">
                    选择一个听力材料 → 20 分钟持续输入
                  </li>
                  <li className="rounded-2xl border border-[#ead3b9] bg-[#fff8ee] p-4">
                    15 分钟词汇打卡 → 记录 3 个新词
                  </li>
                  <li className="rounded-2xl border border-[#ead3b9] bg-[#fff8ee] p-4">
                    口语自问自答 2 题 → 确保语言自然流畅
                  </li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'plan' && <IeltsPlanBoard />}
          {activeTab === 'checkin' && <IeltsCheckin />}
          {activeTab === 'scores' && <IeltsScoreTracker />}
          {activeTab === 'settings' && <IeltsSettings />}
        </div>
      </main>

      <footer className="border-t border-white/70 bg-white/70 py-6 text-center text-sm text-[#7a5c3b]">
        IELTS Study Studio · 4 个月 6.5 计划 · 数据保存在本地浏览器
      </footer>
    </div>
  );
}
