import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { ShieldCheckIcon } from 'lucide-react';
export function OTPVerificationScreen() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const email = localStorage.getItem('userEmail') || '';
  const handleChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        nextInput?.focus();
      }
    }
  };
  const handleVerify = () => {
    const otpValue = otp.join('');
    if (otpValue.length === 6) {
      localStorage.setItem('isAuthenticated', 'true');
      navigate('/user/dashboard');
    }
  };
  return <div className="min-h-screen bg-gray-50">
      <Header title="Verify OTP" showBack />

      <div className="max-w-md mx-auto p-6">
        <div className="bg-white rounded-xl shadow-md p-6 mt-6">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <ShieldCheckIcon size={32} className="text-green-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              Verification Code
            </h2>
            <p className="text-gray-600 text-sm">
              We've sent a 6-digit code to
              <br />
              <span className="font-medium text-gray-800">{email}</span>
            </p>
          </div>

          <div className="flex justify-center gap-2 mb-6">
            {otp.map((digit, index) => <input key={index} id={`otp-${index}`} type="text" maxLength={1} value={digit} onChange={e => handleChange(index, e.target.value)} className="w-12 h-14 text-center text-2xl font-bold border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />)}
          </div>

          <Button onClick={handleVerify} fullWidth size="lg">
            Verify & Continue
          </Button>

          <div className="mt-4 text-center">
            <button className="text-sm text-gray-600 hover:text-green-600">
              Didn't receive code?{' '}
              <span className="font-medium text-green-600">Resend</span>
            </button>
          </div>
        </div>
      </div>
    </div>;
}