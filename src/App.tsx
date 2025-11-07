import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SplashScreen } from './pages/SplashScreen';
import { RoleSelectionScreen } from './pages/RoleSelectionScreen';
import { RegisterScreen } from './pages/RegisterScreen';
import { OTPVerificationScreen } from './pages/OTPVerificationScreen';
import { LoginScreen } from './pages/LoginScreen';
import { UserDashboard } from './pages/UserDashboard';
import { PickupRequestScreen } from './pages/PickupRequestScreen';
import { RecyclingRequestScreen } from './pages/RecyclingRequestScreen';
import { BiodigesterRequestScreen } from './pages/BiodigesterRequestScreen';
import { AIInsightsScreen } from './pages/AIInsightsScreen';
import { NotificationsScreen } from './pages/NotificationsScreen';
import { HistoryScreen } from './pages/HistoryScreen';
import { ProfileScreen } from './pages/ProfileScreen';
import { CollectorDashboard } from './pages/CollectorDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
export function App() {
  return <BrowserRouter>
      <div className="w-full min-h-screen bg-gray-50">
        <Routes>
          {/* Authentication Routes */}
          <Route path="/" element={<SplashScreen />} />
          <Route path="/role-selection" element={<RoleSelectionScreen />} />
          <Route path="/register" element={<RegisterScreen />} />
          <Route path="/otp-verification" element={<OTPVerificationScreen />} />
          <Route path="/login" element={<LoginScreen />} />

          {/* User Routes */}
          <Route path="/user/dashboard" element={<UserDashboard />} />
          <Route path="/user/pickup-request" element={<PickupRequestScreen />} />
          <Route path="/user/recycling-request" element={<RecyclingRequestScreen />} />
          <Route path="/user/biodigester-request" element={<BiodigesterRequestScreen />} />
          <Route path="/user/insights" element={<AIInsightsScreen />} />
          <Route path="/user/notifications" element={<NotificationsScreen />} />
          <Route path="/user/history" element={<HistoryScreen />} />
          <Route path="/user/profile" element={<ProfileScreen />} />

          {/* Collector Routes */}
          <Route path="/collector/dashboard" element={<CollectorDashboard />} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>;
}