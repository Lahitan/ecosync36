import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { BottomNav } from '../components/BottomNav';
import { Avatar } from '../components/Avatar';
import { TruckIcon, RecycleIcon, WrenchIcon, SparklesIcon, TrophyIcon, LeafIcon } from 'lucide-react';
export function UserDashboard() {
  const navigate = useNavigate();
  const userName = 'John Doe';
  const ecoPoints = 1250;
  const sustainabilityScore = 87;
  const actionCards = [{
    title: 'Request Waste Pickup',
    description: 'Schedule a waste collection',
    icon: TruckIcon,
    color: 'bg-blue-500',
    path: '/user/pickup-request'
  }, {
    title: 'Recycling Request',
    description: 'Find recycling companies',
    icon: RecycleIcon,
    color: 'bg-green-500',
    path: '/user/recycling-request'
  }, {
    title: 'Biodigester Conversion',
    description: 'Install biodigester system',
    icon: WrenchIcon,
    color: 'bg-orange-500',
    path: '/user/biodigester-request'
  }, {
    title: 'AI Waste Insights',
    description: 'Get smart recommendations',
    icon: SparklesIcon,
    color: 'bg-purple-500',
    path: '/user/insights'
  }];
  return <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="EcoSync36" showNotifications notificationCount={3} />

      <div className="max-w-md mx-auto p-6">
        {/* User Info Card */}
        <Card className="mb-6 bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Avatar name={userName} size="lg" />
              <div>
                <h2 className="text-xl font-bold">Hello, {userName}!</h2>
                <p className="text-green-100 text-sm">Keep up the great work</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-green-400">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-2 rounded-lg">
                <TrophyIcon size={20} />
              </div>
              <div>
                <p className="text-green-100 text-xs">EcoPoints</p>
                <p className="text-xl font-bold">{ecoPoints}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-2 rounded-lg">
                <LeafIcon size={20} />
              </div>
              <div>
                <p className="text-green-100 text-xs">Sustainability</p>
                <p className="text-xl font-bold">{sustainabilityScore}%</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-4 mb-6">
          {actionCards.map(card => {
          const Icon = card.icon;
          return <Card key={card.title} hoverable onClick={() => navigate(card.path)} className="text-center">
                <div className={`${card.color} w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3`}>
                  <Icon size={24} className="text-white" />
                </div>
                <h4 className="font-semibold text-gray-800 text-sm mb-1">
                  {card.title}
                </h4>
                <p className="text-xs text-gray-600">{card.description}</p>
              </Card>;
        })}
        </div>

        {/* Recent Activity */}
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          Recent Activity
        </h3>
        <Card className="mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-3 rounded-lg">
              <TruckIcon size={20} className="text-green-600" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-800">
                Waste Pickup Completed
              </p>
              <p className="text-sm text-gray-600">
                Collected by Green Waste Co.
              </p>
              <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
            </div>
            <div className="text-green-600 font-bold">+50</div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="bg-purple-100 p-3 rounded-lg">
              <SparklesIcon size={20} className="text-purple-600" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-gray-800">
                AI Insight Generated
              </p>
              <p className="text-sm text-gray-600">
                New recommendations available
              </p>
              <p className="text-xs text-gray-500 mt-1">1 day ago</p>
            </div>
          </div>
        </Card>
      </div>

      <BottomNav />
    </div>;
}