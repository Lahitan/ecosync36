import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Avatar } from '../components/Avatar';
import { BottomNav } from '../components/BottomNav';
import { Button } from '../components/Button';
import { UserIcon, MapPinIcon, MailIcon, PhoneIcon, TrophyIcon, LeafIcon, SettingsIcon, HelpCircleIcon, LogOutIcon, ChevronRightIcon } from 'lucide-react';
export function ProfileScreen() {
  const navigate = useNavigate();
  const userName = 'John Doe';
  const userEmail = localStorage.getItem('userEmail') || 'john.doe@example.com';
  const ecoPoints = 1250;
  const sustainabilityScore = 87;
  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userEmail');
    navigate('/login');
  };
  const menuItems = [{
    icon: SettingsIcon,
    label: 'Account Settings',
    action: () => {}
  }, {
    icon: MapPinIcon,
    label: 'Manage Addresses',
    action: () => {}
  }, {
    icon: HelpCircleIcon,
    label: 'Help & Support',
    action: () => {}
  }, {
    icon: LogOutIcon,
    label: 'Logout',
    action: handleLogout,
    color: 'text-red-600'
  }];
  return <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Profile" showBack />

      <div className="max-w-md mx-auto p-6">
        {/* Profile Header */}
        <Card className="mb-6 text-center">
          <div className="flex flex-col items-center">
            <Avatar name={userName} size="lg" />
            <h2 className="text-xl font-bold text-gray-800 mt-3">{userName}</h2>
            <p className="text-sm text-gray-600">{userEmail}</p>

            <div className="flex gap-4 mt-4 pt-4 border-t border-gray-200 w-full">
              <div className="flex-1 text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <TrophyIcon size={20} className="text-yellow-500" />
                  <p className="text-2xl font-bold text-gray-800">
                    {ecoPoints}
                  </p>
                </div>
                <p className="text-sm text-gray-600">EcoPoints</p>
              </div>
              <div className="flex-1 text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <LeafIcon size={20} className="text-green-500" />
                  <p className="text-2xl font-bold text-gray-800">
                    {sustainabilityScore}%
                  </p>
                </div>
                <p className="text-sm text-gray-600">Sustainability</p>
              </div>
            </div>
          </div>
        </Card>

        {/* User Info */}
        <Card className="mb-6">
          <h3 className="font-bold text-gray-800 mb-4">Personal Information</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <UserIcon size={18} className="text-gray-500" />
              <span className="text-gray-600">Name:</span>
              <span className="font-medium text-gray-800">{userName}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MailIcon size={18} className="text-gray-500" />
              <span className="text-gray-600">Email:</span>
              <span className="font-medium text-gray-800">{userEmail}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <PhoneIcon size={18} className="text-gray-500" />
              <span className="text-gray-600">Phone:</span>
              <span className="font-medium text-gray-800">+1 234 567 8900</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPinIcon size={18} className="text-gray-500" />
              <span className="text-gray-600">Location:</span>
              <span className="font-medium text-gray-800">
                Eco City, Green State
              </span>
            </div>
          </div>
        </Card>

        {/* Achievements */}
        <Card className="mb-6">
          <h3 className="font-bold text-gray-800 mb-4">Recent Achievements</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
              <div className="text-2xl">🏆</div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800 text-sm">
                  Eco Warrior
                </p>
                <p className="text-xs text-gray-600">
                  Completed 10 waste pickups
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl">♻️</div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800 text-sm">
                  Recycling Champion
                </p>
                <p className="text-xs text-gray-600">
                  Recycled 50kg of materials
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
              <div className="text-2xl">🌱</div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800 text-sm">
                  Sustainability Star
                </p>
                <p className="text-xs text-gray-600">
                  Maintained 85%+ score for 30 days
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Menu Items */}
        <Card className="mb-6">
          <div className="space-y-1">
            {menuItems.map((item, index) => {
            const Icon = item.icon;
            return <button key={index} onClick={item.action} className={`w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors ${item.color || 'text-gray-800'}`}>
                  <div className="flex items-center gap-3">
                    <Icon size={20} />
                    <span className="font-medium">{item.label}</span>
                  </div>
                  <ChevronRightIcon size={20} className="text-gray-400" />
                </button>;
          })}
          </div>
        </Card>

        <div className="text-center text-sm text-gray-500">
          <p>EcoSync36 v1.0.0</p>
          <p className="mt-1">Smart Waste, Sustainable Future</p>
        </div>
      </div>

      <BottomNav />
    </div>;
}