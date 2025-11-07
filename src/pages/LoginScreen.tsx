import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { MailIcon, LockIcon } from 'lucide-react';
export function LoginScreen() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('userEmail', formData.email);
    navigate('/user/dashboard');
  };
  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [field]: e.target.value
    });
  };
  return <div className="min-h-screen bg-gray-50">
      <Header title="Welcome Back" showBack />

      <div className="max-w-md mx-auto p-6">
        <div className="bg-white rounded-xl shadow-md p-6 mt-6">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Login to EcoSync36
            </h2>
            <p className="text-gray-600">
              Continue your sustainability journey
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Email" type="email" placeholder="your@email.com" value={formData.email} onChange={handleChange('email')} icon={<MailIcon size={20} />} required />

            <Input label="Password" type="password" placeholder="Enter your password" value={formData.password} onChange={handleChange('password')} icon={<LockIcon size={20} />} required />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-600">
                <input type="checkbox" className="rounded" />
                Remember me
              </label>
              <button type="button" className="text-green-600 hover:text-green-700 font-medium">
                Forgot password?
              </button>
            </div>

            <Button type="submit" fullWidth size="lg">
              Login
            </Button>
          </form>
        </div>

        <div className="mt-6 text-center">
          <button onClick={() => navigate('/role-selection')} className="text-green-600 font-medium hover:text-green-700">
            Don't have an account? Sign up
          </button>
        </div>
      </div>
    </div>;
}