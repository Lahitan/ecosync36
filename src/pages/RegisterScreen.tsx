import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { UserIcon, MailIcon, PhoneIcon, LockIcon, MapPinIcon } from 'lucide-react';
export function RegisterScreen() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    location: ''
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('userEmail', formData.email);
    navigate('/otp-verification');
  };
  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [field]: e.target.value
    });
  };
  return <div className="min-h-screen bg-gray-50">
      <Header title="Create Account" showBack />

      <div className="max-w-md mx-auto p-6">
        <div className="bg-white rounded-xl shadow-md p-6 mt-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Full Name" type="text" placeholder="Enter your name" value={formData.name} onChange={handleChange('name')} icon={<UserIcon size={20} />} required />

            <Input label="Email" type="email" placeholder="your@email.com" value={formData.email} onChange={handleChange('email')} icon={<MailIcon size={20} />} required />

            <Input label="Phone Number" type="tel" placeholder="+1 234 567 8900" value={formData.phone} onChange={handleChange('phone')} icon={<PhoneIcon size={20} />} required />

            <Input label="Password" type="password" placeholder="Create a strong password" value={formData.password} onChange={handleChange('password')} icon={<LockIcon size={20} />} required />

            <Input label="Location" type="text" placeholder="City, State" value={formData.location} onChange={handleChange('location')} icon={<MapPinIcon size={20} />} required />

            <Button type="submit" fullWidth size="lg">
              Create Account
            </Button>
          </form>
        </div>

        <div className="mt-6 text-center">
          <button onClick={() => navigate('/login')} className="text-green-600 font-medium hover:text-green-700">
            Already have an account? Login
          </button>
        </div>
      </div>
    </div>;
}