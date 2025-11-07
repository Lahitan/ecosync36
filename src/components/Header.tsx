import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftIcon, BellIcon } from 'lucide-react';
interface HeaderProps {
  title: string;
  showBack?: boolean;
  showNotifications?: boolean;
  notificationCount?: number;
}
export function Header({
  title,
  showBack = false,
  showNotifications = false,
  notificationCount = 0
}: HeaderProps) {
  const navigate = useNavigate();
  return <header className="bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md">
      <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {showBack && <button onClick={() => navigate(-1)} className="p-2 hover:bg-green-600 rounded-lg transition-colors" aria-label="Go back">
              <ArrowLeftIcon size={20} />
            </button>}
          <h1 className="text-xl font-bold">{title}</h1>
        </div>

        {showNotifications && <button onClick={() => navigate('/user/notifications')} className="relative p-2 hover:bg-green-600 rounded-lg transition-colors" aria-label="Notifications">
            <BellIcon size={20} />
            {notificationCount > 0 && <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {notificationCount > 9 ? '9+' : notificationCount}
              </span>}
          </button>}
      </div>
    </header>;
}