'use client';

import { useState } from 'react';
import { UserGoal, TrainingMode, TrainingGoal } from '@/types';
import { useFitnessStore } from '@/store/fitnessStore';

const trainingModes: { value: TrainingMode; label: string; description: string }[] = [
  {
    value: '3-split',
    label: '三分化',
    description: '每周训练 3 天，适合初学者',
  },
  {
    value: '4-split',
    label: '四分化',
    description: '每周训练 4 天，平衡强度',
  },
  {
    value: '5-split',
    label: '五分化',
    description: '每周训练 5 天，高级计划',
  },
  {
    value: 'upper-lower',
    label: '上下分化',
    description: '上肢/下肢分化，灵活安排',
  },
  {
    value: 'ppl',
    label: 'PPL',
    description: '推/拉/腿分化，完全分化',
  },
];

const trainingGoals: { value: TrainingGoal; label: string; emoji: string }[] = [
  { value: 'weight-loss', label: '减肥', emoji: '⚡' },
  { value: 'muscle-gain', label: '增肌', emoji: '💪' },
  { value: 'strength', label: '增强力量', emoji: '🏋️' },
  { value: 'endurance', label: '提升耐力', emoji: '🏃' },
  { value: 'balanced', label: '均衡发展', emoji: '⚖️' },
];

export default function GoalSettingForm() {
  const { setUserGoal, userGoal, currentStats } = useFitnessStore();
  const [formData, setFormData] = useState<UserGoal>(
    userGoal || {
      goal: 'balanced',
      trainingMode: '3-split',
      experienceLevel: 'intermediate',
      daysPerWeek: 3,
      fitnessPreferences: [],
    }
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === 'daysPerWeek' || name === 'targetWeight' || name === 'targetBodyFat'
          ? parseFloat(value)
          : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUserGoal(formData);
    alert('训练目标已设置！');
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">🎯 设置训练目标</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 训练目标选择 */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-4">
            你的主要目标是什么？
          </label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {trainingGoals.map((goal) => (
              <button
                key={goal.value}
                type="button"
                onClick={() =>
                  setFormData((prev) => ({
                    ...prev,
                    goal: goal.value,
                  }))
                }
                className={`p-3 rounded-lg border-2 transition-all duration-200 text-center ${
                  formData.goal === goal.value
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                }`}
              >
                <div className="text-2xl mb-1">{goal.emoji}</div>
                <div className="text-sm font-semibold text-gray-700">
                  {goal.label}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 训练模式选择 */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-4">
            选择训练模式
          </label>
          <div className="space-y-3">
            {trainingModes.map((mode) => (
              <label
                key={mode.value}
                className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  formData.trainingMode === mode.value
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="trainingMode"
                  value={mode.value}
                  checked={formData.trainingMode === mode.value}
                  onChange={handleChange}
                  className="mt-1 w-4 h-4"
                />
                <div className="ml-3 flex-1">
                  <p className="font-semibold text-gray-800">{mode.label}</p>
                  <p className="text-sm text-gray-600">{mode.description}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* 经验等级 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            你的健身经验等级
          </label>
          <select
            name="experienceLevel"
            value={formData.experienceLevel}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="beginner">初学者（0-6 个月）</option>
            <option value="intermediate">中级（6 个月 - 2 年）</option>
            <option value="advanced">高级（2 年以上）</option>
          </select>
        </div>

        {/* 每周训练天数 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            每周训练天数：{formData.daysPerWeek} 天
          </label>
          <input
            type="range"
            name="daysPerWeek"
            min="3"
            max="7"
            value={formData.daysPerWeek}
            onChange={handleChange}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>3 天</span>
            <span>5 天</span>
            <span>7 天</span>
          </div>
        </div>

        {/* 目标体重和体脂率 */}
        {(formData.goal === 'weight-loss' || formData.goal === 'muscle-gain') && (
          <div className="bg-blue-50 p-4 rounded-lg space-y-4">
            {formData.goal === 'weight-loss' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  目标体重 (kg) - 可选
                </label>
                <input
                  type="number"
                  name="targetWeight"
                  value={formData.targetWeight || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder={currentStats?.weight.toString()}
                  step="0.5"
                />
              </div>
            )}
            {formData.goal === 'muscle-gain' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  目标体脂率 (%) - 可选
                </label>
                <input
                  type="number"
                  name="targetBodyFat"
                  value={formData.targetBodyFat || ''}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder={currentStats?.bodyFatPercentage.toString()}
                  step="0.1"
                />
              </div>
            )}
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-500 to-purple-600 text-white font-bold py-3 rounded-lg hover:from-purple-600 hover:to-purple-700 transition duration-300"
        >
          确认目标设置
        </button>
      </form>
    </div>
  );
}
