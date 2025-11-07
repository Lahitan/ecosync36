import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { BottomNav } from '../components/BottomNav';
import { SparklesIcon, TrendingUpIcon, AlertCircleIcon, RecycleIcon, CalendarIcon } from 'lucide-react';
export function AIInsightsScreen() {
  const [isGenerating, setIsGenerating] = useState(false);
  const insights = [{
    id: '1',
    type: 'recommendation',
    icon: CalendarIcon,
    color: 'bg-blue-500',
    title: 'Optimize Pickup Schedule',
    description: 'Based on your waste history, you should schedule pickups every 3 days instead of weekly.',
    impact: 'High',
    impactColor: 'text-orange-600'
  }, {
    id: '2',
    type: 'alert',
    icon: AlertCircleIcon,
    color: 'bg-red-500',
    title: 'Consider Biodigester Conversion',
    description: "You've reported 4 septic waste collections this month. A biodigester could save you money and reduce environmental impact.",
    impact: 'High',
    impactColor: 'text-orange-600'
  }, {
    id: '3',
    type: 'achievement',
    icon: TrendingUpIcon,
    color: 'bg-green-500',
    title: 'Recycling Rate Improved',
    description: 'Your recycling rate increased by 35% this month. Keep up the great work!',
    impact: 'Medium',
    impactColor: 'text-yellow-600'
  }, {
    id: '4',
    type: 'suggestion',
    icon: RecycleIcon,
    color: 'bg-purple-500',
    title: 'Nearby Recycler Recommendation',
    description: 'EcoRecycle Pro is now available in your area and offers 20% better rates for plastic recycling.',
    impact: 'Medium',
    impactColor: 'text-yellow-600'
  }];
  const handleGenerateInsights = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
    }, 2000);
  };
  return <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="AI Waste Insights" showBack showNotifications />

      <div className="max-w-md mx-auto p-6">
        <Card className="mb-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-white/20 p-3 rounded-lg">
              <SparklesIcon size={28} />
            </div>
            <div>
              <h2 className="text-xl font-bold">Smart Recommendations</h2>
              <p className="text-purple-100 text-sm">Powered by AI</p>
            </div>
          </div>
          <p className="text-sm text-purple-100">
            Get personalized insights based on your waste management patterns
            and sustainability goals.
          </p>
        </Card>

        <div className="mb-6">
          <Button onClick={handleGenerateInsights} fullWidth disabled={isGenerating} icon={<SparklesIcon size={20} />}>
            {isGenerating ? 'Generating Insights...' : 'Generate New Insights'}
          </Button>
        </div>

        <h3 className="text-lg font-bold text-gray-800 mb-4">Your Insights</h3>

        <div className="space-y-4">
          {insights.map(insight => {
          const Icon = insight.icon;
          return <Card key={insight.id} className="hover:shadow-lg transition-shadow">
                <div className="flex gap-4">
                  <div className={`${insight.color} p-3 rounded-lg h-fit`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-bold text-gray-800">
                        {insight.title}
                      </h4>
                      <span className={`text-xs font-semibold ${insight.impactColor}`}>
                        {insight.impact}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {insight.description}
                    </p>
                  </div>
                </div>
              </Card>;
        })}
        </div>

        <Card className="mt-6">
          <h3 className="font-bold text-gray-800 mb-3">
            Sustainability Score Breakdown
          </h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Waste Reduction</span>
                <span className="font-semibold text-gray-800">92%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{
                width: '92%'
              }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Recycling Rate</span>
                <span className="font-semibold text-gray-800">78%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{
                width: '78%'
              }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Pickup Efficiency</span>
                <span className="font-semibold text-gray-800">85%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{
                width: '85%'
              }}></div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <BottomNav />
    </div>;
}