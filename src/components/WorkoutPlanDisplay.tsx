'use client';

import { useState } from 'react';
import { useFitnessStore } from '@/store/fitnessStore';
import { WorkoutExercise } from '@/types';
import ExerciseDetail from './ExerciseDetail';

export default function WorkoutPlanDisplay() {
  const { workoutPlan } = useFitnessStore();
  const [selectedExercise, setSelectedExercise] = useState<WorkoutExercise | null>(null);

  if (!workoutPlan || workoutPlan.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            请先设置身体状态和训练目标，系统将为你生成个性化训练计划
          </p>
        </div>
      </div>
    );
  }

  const getIntensityBadge = (
    intensity: 'light' | 'moderate' | 'heavy'
  ) => {
    const styles = {
      light: 'bg-green-100 text-green-800',
      moderate: 'bg-yellow-100 text-yellow-800',
      heavy: 'bg-red-100 text-red-800',
    };
    const labels = {
      light: '轻强度',
      moderate: '中等强度',
      heavy: '高强度',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${styles[intensity]}`}>
        {labels[intensity]}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        💪 你的训练计划
      </h2>

      <div className="space-y-6">
        {workoutPlan.map((day, index) => (
          <div
            key={index}
            className="border-2 border-gray-200 rounded-lg overflow-hidden hover:border-blue-400 transition-colors"
          >
            {/* 训练日头部 */}
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold">{day.day}</h3>
                  <p className="text-blue-100 text-sm mt-1">{day.focusArea}</p>
                </div>
                {getIntensityBadge(day.intensity)}
              </div>
            </div>

            {/* 动作列表 */}
            <div className="p-4 bg-gray-50">
              <div className="space-y-3">
                {day.exercises.map((exercise, exIndex) => (
                  <button
                    key={exIndex}
                    onClick={() => setSelectedExercise(exercise)}
                    className="w-full text-left bg-white p-4 rounded-lg border border-gray-200 hover:shadow-lg hover:border-blue-400 transition-all hover:scale-[1.02] cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-800 flex-1">
                        {exIndex + 1}. {exercise.name}
                      </h4>
                      <div className="flex gap-2 items-center">
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                          {exercise.sets} 组
                        </span>
                        {exercise.steps && exercise.steps.length > 0 && (
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded font-semibold">
                            📖 查看步骤
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 text-sm">
                      <div>
                        <p className="text-gray-500 text-xs">组数 × 次数</p>
                        <p className="font-semibold text-gray-700">
                          {exercise.sets} × {exercise.reps}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs">组间休息</p>
                        <p className="font-semibold text-gray-700">
                          {exercise.restSeconds} 秒
                        </p>
                      </div>
                      {exercise.notes && (
                        <div>
                          <p className="text-gray-500 text-xs">备注</p>
                          <p className="font-semibold text-gray-700">
                            {exercise.notes}
                          </p>
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 训练提示 */}
      <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
        <h4 className="font-semibold text-gray-800 mb-2">💡 训练建议</h4>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>✓ 热身 5-10 分钟，逐渐增加强度</li>
          <li>✓ 点击动作名称查看详细的动作步骤和演示</li>
          <li>✓ 集中注意力，保持良好的动作形式</li>
          <li>✓ 训练后进行 5-10 分钟的伸展放松</li>
          <li>✓ 记录每次训练的重量和次数以跟踪进度</li>
          <li>✓ 休息日应进行轻度活动或瑜伽</li>
        </ul>
      </div>

      {/* 动作详情弹窗 */}
      {selectedExercise && (
        <ExerciseDetail
          exercise={selectedExercise}
          onClose={() => setSelectedExercise(null)}
        />
      )}
    </div>
  );
}
