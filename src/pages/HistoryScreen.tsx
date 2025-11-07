import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { StatusBadge } from '../components/StatusBadge';
import { BottomNav } from '../components/BottomNav';
import { TruckIcon, RecycleIcon, WrenchIcon, CalendarIcon } from 'lucide-react';
export function HistoryScreen() {
  const [activeTab, setActiveTab] = useState<'all' | 'pickups' | 'recycling' | 'biodigester'>('all');
  const history = [{
    id: '1',
    type: 'pickup',
    icon: TruckIcon,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    title: 'Waste Pickup',
    provider: 'Green Waste Co.',
    date: '2024-01-15',
    status: 'completed' as const,
    points: 50
  }, {
    id: '2',
    type: 'recycling',
    icon: RecycleIcon,
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    title: 'Plastic Recycling',
    provider: 'EcoRecycle Pro',
    date: '2024-01-14',
    status: 'completed' as const,
    points: 75
  }, {
    id: '3',
    type: 'pickup',
    icon: TruckIcon,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    title: 'Waste Pickup',
    provider: 'Clean City Services',
    date: '2024-01-12',
    status: 'completed' as const,
    points: 50
  }, {
    id: '4',
    type: 'biodigester',
    icon: WrenchIcon,
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    title: 'Biodigester Installation',
    provider: 'BioTech Solutions',
    date: '2024-01-10',
    status: 'in-progress' as const,
    points: 0
  }, {
    id: '5',
    type: 'recycling',
    icon: RecycleIcon,
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    title: 'Glass Recycling',
    provider: 'Green Recyclers',
    date: '2024-01-08',
    status: 'completed' as const,
    points: 60
  }];
  const filteredHistory = activeTab === 'all' ? history : history.filter(item => item.type === activeTab || activeTab === 'pickups' && item.type === 'pickup');
  const tabs = [{
    id: 'all' as const,
    label: 'All'
  }, {
    id: 'pickups' as const,
    label: 'Pickups'
  }, {
    id: 'recycling' as const,
    label: 'Recycling'
  }, {
    id: 'biodigester' as const,
    label: 'Biodigester'
  }];
  return <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Request History" showBack />

      <div className="max-w-md mx-auto p-6">
        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map(tab => <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${activeTab === tab.id ? 'bg-green-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}>
              {tab.label}
            </button>)}
        </div>

        {/* Stats Card */}
        <Card className="mb-6 bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold">24</p>
              <p className="text-green-100 text-sm">Total Requests</p>
            </div>
            <div>
              <p className="text-2xl font-bold">1,250</p>
              <p className="text-green-100 text-sm">EcoPoints</p>
            </div>
            <div>
              <p className="text-2xl font-bold">87%</p>
              <p className="text-green-100 text-sm">Success Rate</p>
            </div>
          </div>
        </Card>

        {/* History List */}
        <div className="space-y-3">
          {filteredHistory.map(item => {
          const Icon = item.icon;
          return <Card key={item.id}>
                <div className="flex gap-3">
                  <div className={`${item.iconBg} p-3 rounded-lg h-fit`}>
                    <Icon size={20} className={item.iconColor} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-800">
                          {item.title}
                        </h4>
                        <p className="text-sm text-gray-600">{item.provider}</p>
                      </div>
                      <StatusBadge status={item.status} />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1 text-gray-500">
                        <CalendarIcon size={14} />
                        <span>{item.date}</span>
                      </div>
                      {item.points > 0 && <span className="text-green-600 font-semibold">
                          +{item.points} pts
                        </span>}
                    </div>
                  </div>
                </div>
              </Card>;
        })}
        </div>

        {filteredHistory.length === 0 && <Card className="text-center py-12">
            <div className="text-gray-300 mb-4">
              <TruckIcon size={48} className="mx-auto" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              No history yet
            </h3>
            <p className="text-sm text-gray-600">
              Your request history will appear here
            </p>
          </Card>}
      </div>

      <BottomNav />
    </div>;
}