import React from 'react';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { UsersIcon, TruckIcon, RecycleIcon, TrendingUpIcon, AlertCircleIcon, CheckCircleIcon } from 'lucide-react';
export function AdminDashboard() {
  const stats = [{
    label: 'Total Users',
    value: '2,456',
    change: '+12%',
    icon: UsersIcon,
    color: 'bg-blue-500'
  }, {
    label: 'Active Pickups',
    value: '89',
    change: '+5%',
    icon: TruckIcon,
    color: 'bg-green-500'
  }, {
    label: 'Recycling Requests',
    value: '156',
    change: '+18%',
    icon: RecycleIcon,
    color: 'bg-purple-500'
  }, {
    label: 'Success Rate',
    value: '94.2%',
    change: '+2%',
    icon: TrendingUpIcon,
    color: 'bg-orange-500'
  }];
  const recentActivity = [{
    id: '1',
    type: 'pickup',
    user: 'John Doe',
    action: 'Completed waste pickup',
    time: '5 mins ago',
    status: 'success'
  }, {
    id: '2',
    type: 'user',
    user: 'Jane Smith',
    action: 'New user registered',
    time: '12 mins ago',
    status: 'info'
  }, {
    id: '3',
    type: 'recycling',
    user: 'Bob Johnson',
    action: 'Recycling request accepted',
    time: '25 mins ago',
    status: 'success'
  }, {
    id: '4',
    type: 'alert',
    user: 'System',
    action: 'High demand in Zone 3',
    time: '1 hour ago',
    status: 'warning'
  }];
  const topWasteTypes = [{
    type: 'Plastic',
    percentage: 35,
    color: 'bg-blue-500'
  }, {
    type: 'Organic',
    percentage: 28,
    color: 'bg-green-500'
  }, {
    type: 'Paper',
    percentage: 20,
    color: 'bg-yellow-500'
  }, {
    type: 'Glass',
    percentage: 10,
    color: 'bg-purple-500'
  }, {
    type: 'Metal',
    percentage: 7,
    color: 'bg-gray-500'
  }];
  return <div className="min-h-screen bg-gray-50">
      <Header title="Admin Dashboard" showNotifications notificationCount={8} />

      <div className="max-w-6xl mx-auto p-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map(stat => {
          const Icon = stat.icon;
          return <Card key={stat.label}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-800">
                      {stat.value}
                    </p>
                    <p className="text-sm text-green-600 mt-1">{stat.change}</p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <Icon size={24} className="text-white" />
                  </div>
                </div>
              </Card>;
        })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* AI Insights Panel */}
          <Card>
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              AI Insights
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-blue-50 border-l-4 border-blue-500 rounded">
                <p className="text-sm font-semibold text-blue-900 mb-1">
                  Peak Demand Prediction
                </p>
                <p className="text-sm text-blue-700">
                  Expect 30% increase in pickup requests this weekend in Zone 2
                  and Zone 5.
                </p>
              </div>
              <div className="p-3 bg-green-50 border-l-4 border-green-500 rounded">
                <p className="text-sm font-semibold text-green-900 mb-1">
                  Efficiency Opportunity
                </p>
                <p className="text-sm text-green-700">
                  Route optimization could reduce collector travel time by 15%
                  in Zone 3.
                </p>
              </div>
              <div className="p-3 bg-orange-50 border-l-4 border-orange-500 rounded">
                <p className="text-sm font-semibold text-orange-900 mb-1">
                  Recycling Trend
                </p>
                <p className="text-sm text-orange-700">
                  Plastic recycling increased 22% this month. Consider adding
                  more recycling partners.
                </p>
              </div>
            </div>
          </Card>

          {/* Top Waste Types */}
          <Card>
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Top Waste Types
            </h3>
            <div className="space-y-4">
              {topWasteTypes.map(waste => <div key={waste.type}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-800">
                      {waste.type}
                    </span>
                    <span className="text-gray-600">{waste.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className={`${waste.color} h-2 rounded-full transition-all`} style={{
                  width: `${waste.percentage}%`
                }}></div>
                  </div>
                </div>)}
            </div>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-800">Recent Activity</h3>
            <button className="text-sm text-green-600 font-medium hover:text-green-700">
              View All
            </button>
          </div>

          <div className="space-y-3">
            {recentActivity.map(activity => {
            const statusConfig = {
              success: {
                icon: CheckCircleIcon,
                color: 'text-green-600',
                bg: 'bg-green-100'
              },
              info: {
                icon: UsersIcon,
                color: 'text-blue-600',
                bg: 'bg-blue-100'
              },
              warning: {
                icon: AlertCircleIcon,
                color: 'text-orange-600',
                bg: 'bg-orange-100'
              }
            };
            const config = statusConfig[activity.status as keyof typeof statusConfig];
            const Icon = config.icon;
            return <div key={activity.id} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className={`${config.bg} p-2 rounded-lg`}>
                    <Icon size={18} className={config.color} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">
                      {activity.action}
                    </p>
                    <p className="text-xs text-gray-600">{activity.user}</p>
                  </div>
                  <span className="text-xs text-gray-500">{activity.time}</span>
                </div>;
          })}
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <Card hoverable className="text-center cursor-pointer">
            <UsersIcon size={32} className="text-blue-600 mx-auto mb-2" />
            <h4 className="font-semibold text-gray-800">Manage Users</h4>
            <p className="text-sm text-gray-600 mt-1">
              View and manage all users
            </p>
          </Card>

          <Card hoverable className="text-center cursor-pointer">
            <TruckIcon size={32} className="text-green-600 mx-auto mb-2" />
            <h4 className="font-semibold text-gray-800">View Requests</h4>
            <p className="text-sm text-gray-600 mt-1">
              Monitor all pickup requests
            </p>
          </Card>

          <Card hoverable className="text-center cursor-pointer">
            <TrendingUpIcon size={32} className="text-purple-600 mx-auto mb-2" />
            <h4 className="font-semibold text-gray-800">Analytics</h4>
            <p className="text-sm text-gray-600 mt-1">View detailed reports</p>
          </Card>
        </div>
      </div>
    </div>;
}