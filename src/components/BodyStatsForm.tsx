'use client';

import { useState } from 'react';
import { BodyStats } from '@/types';
import { useFitnessStore } from '@/store/fitnessStore';

export default function BodyStatsForm() {
  const { setBodyStats, currentStats } = useFitnessStore();
  const [formData, setFormData] = useState<BodyStats>(
    currentStats || {
      height: 175,
      weight: 75,
      bodyFatPercentage: 20,
      muscleMass: 35,
      recordDate: new Date(),
    }
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const numValue = value === '' ? '' : parseFloat(value);
    setFormData((prev) => ({
      ...prev,
      [name]: numValue === '' ? 0 : (isNaN(numValue) ? prev[name as keyof BodyStats] : numValue),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBodyStats(formData);
    alert('身体状态已保存！');
  };

  // 计算 BMI
  const bmi = (
    formData.weight /
    ((formData.height / 100) ** 2)
  ).toFixed(1);

  const getBmiCategory = (bmi: number) => {
    if (bmi < 18.5) return '偏瘦';
    if (bmi < 25) return '正常';
    if (bmi < 30) return '超重';
    return '肥胖';
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        📊 身体状态管理
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              身高 (厘米)
            </label>
            <input
              type="number"
              name="height"
              value={formData.height}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="100"
              max="250"
              step="0.1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              体重 (公斤)
            </label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="30"
              max="200"
              step="0.1"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              体脂率 (%)
            </label>
            <input
              type="number"
              name="bodyFatPercentage"
              value={formData.bodyFatPercentage}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="5"
              max="50"
              step="0.1"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              骨骼肌质量 (公斤)
            </label>
            <input
              type="number"
              name="muscleMass"
              value={formData.muscleMass}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="5"
              max="100"
              step="0.1"
            />
          </div>
        </div>

        {/* 显示计算的指标 */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg mt-4">
          <h3 className="font-semibold text-gray-800 mb-3">
            📈 你的健康指标
          </h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-600">BMI 指数</p>
              <p className="text-2xl font-bold text-blue-600">{bmi}</p>
            </div>
            <div>
              <p className="text-gray-600">体重分类</p>
              <p className="text-lg font-semibold text-blue-600">
                {getBmiCategory(parseFloat(bmi))}
              </p>
            </div>
            <div>
              <p className="text-gray-600">体脂率</p>
              <p className="text-2xl font-bold text-purple-600">
                {formData.bodyFatPercentage.toFixed(1)}%
              </p>
            </div>
            <div>
              <p className="text-gray-600">骨骼肌</p>
              <p className="text-2xl font-bold text-green-600">
                {formData.muscleMass.toFixed(1)} kg
              </p>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold py-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transition duration-300"
        >
          保存身体数据
        </button>
      </form>
    </div>
  );
}
