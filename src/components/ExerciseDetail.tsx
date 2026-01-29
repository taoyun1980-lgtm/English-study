'use client';

import { useState, useEffect } from 'react';
import { WorkoutExercise } from '@/types';

interface ExerciseDetailProps {
  exercise: WorkoutExercise;
  onClose: () => void;
}

export default function ExerciseDetail({ exercise, onClose }: ExerciseDetailProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [fadeIn, setFadeIn] = useState(true);

  const steps = exercise.steps || [];
  const tips = exercise.tips || [];

  // 自动播放功能 - 每 3 秒切换一次
  useEffect(() => {
    if (!isAutoPlay) return;
    
    const timer = setTimeout(() => {
      setFadeIn(false);
      setTimeout(() => {
        setCurrentStep(prev => (prev + 1) % steps.length);
        setFadeIn(true);
      }, 300);
    }, 3000);
    
    return () => clearTimeout(timer);
  }, [isAutoPlay, currentStep, steps.length]);

  // 自动播放步骤
  const handleNextStep = () => {
    setFadeIn(false);
    setTimeout(() => {
      setCurrentStep(prev => (prev + 1) % steps.length);
      setFadeIn(true);
    }, 200);
  };

  const handlePrevStep = () => {
    setFadeIn(false);
    setTimeout(() => {
      setCurrentStep(prev => (prev - 1 + steps.length) % steps.length);
      setFadeIn(true);
    }, 200);
  };

  const goToStep = (index: number) => {
    setFadeIn(false);
    setTimeout(() => {
      setCurrentStep(index);
      setFadeIn(true);
    }, 200);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto transform transition-all">
        {/* 头部 - 增强的视觉设计 */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 via-blue-700 to-purple-700 text-white p-6 flex justify-between items-center shadow-lg">
          <div>
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <span className="text-4xl">💪</span>
              {exercise.name}
            </h2>
            <p className="text-blue-100 mt-2 flex gap-4">
              <span>📊 {exercise.sets} 组 × {exercise.reps} 次</span>
              <span>⏱️ 休息 {exercise.restSeconds} 秒</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:text-blue-700 rounded-full p-2 transition transform hover:scale-110"
          >
            ✕
          </button>
        </div>

        {/* 内容 */}
        <div className="p-6 space-y-6">
          {/* 步骤展示区 - 带动画 */}
          {steps.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                📋 动作步骤 <span className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded">{steps.length} 步</span>
              </h3>
              
              {/* 步骤卡片 - 增强的动画 */}
              <div className="bg-gradient-to-br from-blue-50 via-blue-100 to-purple-50 rounded-xl p-8 min-h-[240px] flex flex-col justify-center items-center relative overflow-hidden border-2 border-blue-200">
                {/* 背景脉动动画 */}
                <div className="absolute inset-0">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 animate-pulse" />
                </div>
                
                {/* 步骤编号 - 大的动画数字 */}
                <div className="relative z-10 text-center">
                  <div className={`text-7xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4 transition-all duration-300 ${
                    fadeIn ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                  }`}>
                    {currentStep + 1}
                  </div>
                  
                  {/* 步骤文字 - 淡入淡出效果 */}
                  <p className={`text-lg text-gray-700 font-semibold max-w-md transition-all duration-300 ${
                    fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                  }`}>
                    {steps[currentStep]}
                  </p>
                </div>

                {/* 进度圆形 */}
                <div className="absolute top-4 right-4">
                  <div className="w-16 h-16 rounded-full bg-white bg-opacity-70 flex items-center justify-center">
                    <svg className="w-14 h-14" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="#e5e7eb" strokeWidth="2" />
                      <circle 
                        cx="50" cy="50" r="45" fill="none" stroke="#3b82f6" strokeWidth="2"
                        strokeDasharray={`${(currentStep + 1) / steps.length * 283} 283`}
                        className="transition-all duration-500"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute text-center">
                      <div className="text-xs font-bold text-blue-600">{currentStep + 1}/{steps.length}</div>
                    </div>
                  </div>
                </div>

                {/* 进度条 */}
                <div className="absolute bottom-0 left-0 h-2 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-500"
                  style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                />
              </div>

              {/* 步骤控制按钮 */}
              <div className="flex gap-3 justify-center items-center flex-wrap">
                <button
                  onClick={handlePrevStep}
                  className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition transform hover:scale-105 active:scale-95 shadow-md"
                >
                  ← 上一步
                </button>
                
                <button
                  onClick={handleNextStep}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition transform hover:scale-105 active:scale-95 shadow-md"
                >
                  下一步 →
                </button>

                <button
                  onClick={() => setIsAutoPlay(!isAutoPlay)}
                  className={`font-bold py-3 px-6 rounded-lg transition transform hover:scale-105 active:scale-95 shadow-md ${
                    isAutoPlay
                      ? 'bg-green-600 hover:bg-green-700 text-white animate-pulse'
                      : 'bg-purple-600 hover:bg-purple-700 text-white'
                  }`}
                >
                  {isAutoPlay ? '⏸ 暂停播放' : '▶ 自动播放'}
                </button>
              </div>

              {/* 所有步骤列表 - 可点击跳转 */}
              <div className="space-y-2">
                <p className="text-sm font-semibold text-gray-600 flex items-center gap-2">
                  📌 快速导航 ({currentStep + 1}/{steps.length})
                </p>
                <div className="grid gap-2 max-h-48 overflow-y-auto">
                  {steps.map((step, index) => (
                    <button
                      key={index}
                      onClick={() => goToStep(index)}
                      className={`p-3 rounded-lg text-left transition-all transform hover:scale-102 ${
                        currentStep === index
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105 border-2 border-blue-400'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-2 border-transparent'
                      }`}
                    >
                      <span className="font-bold">{index + 1}</span>
                      <span className="ml-2 text-sm line-clamp-1">{step}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 技巧和要点 - 增强的卡片设计 */}
          {tips.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                💡 动作要点和技巧 <span className="text-sm bg-yellow-100 text-yellow-700 px-2 py-1 rounded">{tips.length} 个</span>
              </h3>
              <div className="space-y-2">
                {tips.map((tip, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-500 p-4 rounded-lg hover:shadow-md transition transform hover:translate-x-1"
                  >
                    <p className="text-gray-700">
                      <span className="font-bold text-yellow-600 mr-2">✓</span> {tip}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 难度等级 - 增强的显示 */}
          {exercise.difficulty && (
            <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border border-gray-200">
              <span className="font-semibold text-gray-700">🎯 难度等级：</span>
              <div className="flex gap-2">
                {['beginner', 'intermediate', 'advanced'].map((level) => (
                  <div
                    key={level}
                    className={`px-4 py-2 rounded-lg font-semibold transition transform ${
                      exercise.difficulty === level
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-110'
                        : 'bg-gray-300 text-gray-600'
                    }`}
                  >
                    {level === 'beginner' ? '🟢 初学者' : level === 'intermediate' ? '🟡 中级' : '🔴 高级'}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 备注 */}
          {exercise.notes && (
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border-l-4 border-blue-500">
              <p className="font-semibold text-gray-800 mb-2 flex items-center gap-2">📝 备注</p>
              <p className="text-gray-700">{exercise.notes}</p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(10px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-in;
        }
      `}</style>
    </div>
  );
}
