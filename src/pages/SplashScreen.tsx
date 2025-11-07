import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { RecycleIcon, LeafIcon } from 'lucide-react';
export function SplashScreen() {
  const navigate = useNavigate();
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/role-selection');
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);
  return <div className="min-h-screen bg-gradient-to-br from-green-400 via-green-500 to-green-600 flex flex-col items-center justify-center p-6">
      <div className="text-center animate-fade-in">
        <div className="flex items-center justify-center gap-3 mb-6">
          <RecycleIcon size={64} className="text-white animate-spin-slow" />
          <LeafIcon size={48} className="text-white" />
        </div>

        <h1 className="text-5xl font-bold text-white mb-4">
          EcoSync<span className="text-green-200">36</span>
        </h1>

        <p className="text-xl text-white/90 font-medium">
          Smart Waste, Sustainable Future
        </p>

        <div className="mt-12">
          <div className="w-16 h-1 bg-white/50 rounded-full mx-auto animate-pulse"></div>
        </div>
      </div>
    </div>;
}