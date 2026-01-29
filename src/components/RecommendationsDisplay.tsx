'use client';

import { useFitnessStore } from '@/store/fitnessStore';

export default function RecommendationsDisplay() {
  const { recommendations } = useFitnessStore();

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, string> = {
      nutrition: '🍎',
      training: '💪',
      recovery: '😴',
      lifestyle: '🏃',
    };
    return icons[category] || '📌';
  };

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      high: 'bg-red-100 text-red-800 border-red-300',
      medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      low: 'bg-green-100 text-green-800 border-green-300',
    };
    return colors[priority] || 'bg-gray-100 text-gray-800';
  };

  const getPriorityLabel = (priority: string) => {
    const labels: Record<string, string> = {
      high: '高优先',
      medium: '中优先',
      low: '低优先',
    };
    return labels[priority] || priority;
  };

  if (!recommendations || recommendations.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            设置你的身体状态和目标后，将获得个性化建议
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        ✨ 个性化建议
      </h2>

      <div className="space-y-4">
        {recommendations.map((rec, index) => (
          <div
            key={index}
            className={`border-2 rounded-lg p-4 ${getPriorityColor(rec.priority)}`}
          >
            <div className="flex items-start gap-3">
              <div className="text-2xl">{getCategoryIcon(rec.category)}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-bold text-lg">{rec.title}</h3>
                  <span className={`text-xs font-semibold px-2 py-1 rounded border`}>
                    {getPriorityLabel(rec.priority)}
                  </span>
                </div>
                <p className="text-sm">{rec.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 建议说明 */}
      <div className="mt-6 p-4 bg-purple-50 border-l-4 border-purple-500 rounded">
        <h4 className="font-semibold text-gray-800 mb-2">📋 建议说明</h4>
        <p className="text-sm text-gray-700">
          这些建议是基于你的身体状态和训练目标生成的。请根据自己的具体情况进行调整，
          如有特殊健康状况，建议咨询专业健身教练或医生。
        </p>
      </div>
    </div>
  );
}
