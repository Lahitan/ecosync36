import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { HomeIcon, ClockIcon, LightbulbIcon, UserIcon } from 'lucide-react';
export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const navItems = [{
    path: '/user/dashboard',
    icon: HomeIcon,
    label: 'Home'
  }, {
    path: '/user/history',
    icon: ClockIcon,
    label: 'History'
  }, {
    path: '/user/insights',
    icon: LightbulbIcon,
    label: 'Insights'
  }, {
    path: '/user/profile',
    icon: UserIcon,
    label: 'Profile'
  }];
  return <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
      <div className="max-w-md mx-auto flex justify-around items-center py-2">
        {navItems.map(item => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        return <button key={item.path} onClick={() => navigate(item.path)} className={`flex flex-col items-center justify-center px-4 py-2 transition-colors ${isActive ? 'text-green-500' : 'text-gray-500 hover:text-green-400'}`} aria-label={item.label}>
              <Icon size={24} />
              <span className="text-xs mt-1">{item.label}</span>
            </button>;
      })}
      </div>
    </nav>;
}