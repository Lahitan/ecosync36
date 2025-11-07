import React from 'react';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { BottomNav } from '../components/BottomNav';
import { TruckIcon, RecycleIcon, SparklesIcon, BellIcon, CheckCircleIcon } from 'lucide-react';
export function NotificationsScreen() {
  const notifications = [{
    id: '1',
    type: 'pickup',
    icon: TruckIcon,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    title: 'Pickup Completed',
    message: 'Your waste has been collected by Green Waste Co.',
    time: '2 hours ago',
    read: false
  }, {
    id: '2',
    type: 'insight',
    icon: SparklesIcon,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    title: 'New AI Insights Available',
    message: 'We have generated new sustainability recommendations for you.',
    time: '5 hours ago',
    read: false
  }, {
    id: '3',
    type: 'recycling',
    icon: RecycleIcon,
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    title: 'Recycling Request Accepted',
    message: 'EcoRecycle Pro has accepted your recycling request.',
    time: '1 day ago',
    read: true
  }, {
    id: '4',
    type: 'achievement',
    icon: CheckCircleIcon,
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-600',
    title: 'Achievement Unlocked!',
    message: 'You earned 50 EcoPoints for completing 10 pickups.',
    time: '2 days ago',
    read: true
  }, {
    id: '5',
    type: 'system',
    icon: BellIcon,
    iconBg: 'bg-gray-100',
    iconColor: 'text-gray-600',
    title: 'System Update',
    message: 'EcoSync36 has been updated with new features and improvements.',
    time: '3 days ago',
    read: true
  }];
  return <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Notifications" showBack />

      <div className="max-w-md mx-auto p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-800">Recent</h3>
          <button className="text-sm text-green-600 font-medium hover:text-green-700">
            Mark all as read
          </button>
        </div>

        <div className="space-y-3">
          {notifications.map(notification => {
          const Icon = notification.icon;
          return <Card key={notification.id} className={`${notification.read ? 'opacity-70' : 'border-l-4 border-green-500'}`}>
                <div className="flex gap-3">
                  <div className={`${notification.iconBg} p-3 rounded-lg h-fit`}>
                    <Icon size={20} className={notification.iconColor} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="font-semibold text-gray-800">
                        {notification.title}
                      </h4>
                      {!notification.read && <div className="w-2 h-2 bg-green-500 rounded-full"></div>}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-500">{notification.time}</p>
                  </div>
                </div>
              </Card>;
        })}
        </div>

        {notifications.length === 0 && <Card className="text-center py-12">
            <BellIcon size={48} className="text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              No notifications
            </h3>
            <p className="text-sm text-gray-600">You're all caught up!</p>
          </Card>}
      </div>

      <BottomNav />
    </div>;
}