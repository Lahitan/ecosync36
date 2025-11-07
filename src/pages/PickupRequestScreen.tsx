import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Avatar } from '../components/Avatar';
import { BottomNav } from '../components/BottomNav';
import { CameraIcon, MapPinIcon, CalendarIcon, ClockIcon, CheckCircleIcon, StarIcon } from 'lucide-react';
export function PickupRequestScreen() {
  const navigate = useNavigate();
  const [step, setStep] = useState<'form' | 'ai-result' | 'confirmation'>('form');
  const [formData, setFormData] = useState({
    wasteType: '',
    address: '123 Green Street, Eco City',
    date: '',
    time: '',
    photo: null as File | null
  });
  const [aiResult, setAiResult] = useState({
    detected: '',
    category: '',
    recyclable: false
  });
  const [assignedCollector, setAssignedCollector] = useState({
    name: 'Green Waste Co.',
    rating: 4.8,
    eta: '30 mins',
    photo: ''
  });
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({
        ...formData,
        photo: file
      });
      // Simulate AI classification
      setTimeout(() => {
        setAiResult({
          detected: 'Recyclable Plastic',
          category: 'Plastic Bottles',
          recyclable: true
        });
        setStep('ai-result');
      }, 1500);
    }
  };
  const handleFindCollector = () => {
    setStep('confirmation');
  };
  if (step === 'ai-result') {
    return <div className="min-h-screen bg-gray-50 pb-20">
        <Header title="AI Classification" showBack />

        <div className="max-w-md mx-auto p-6">
          <Card className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
              <CheckCircleIcon size={40} className="text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Waste Classified!
            </h2>
            <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4 mt-4">
              <p className="text-sm text-gray-600 mb-1">Detected:</p>
              <p className="text-xl font-bold text-green-600">
                {aiResult.detected}
              </p>
              <p className="text-sm text-gray-600 mt-2">
                Category: {aiResult.category}
              </p>
            </div>

            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-700">
                ✓ This waste is recyclable and can be processed by recycling
                companies
              </p>
            </div>
          </Card>

          <div className="space-y-4">
            <Input label="Pickup Address" value={formData.address} icon={<MapPinIcon size={20} />} disabled />

            <div className="grid grid-cols-2 gap-4">
              <Input label="Date" type="date" value={formData.date} onChange={e => setFormData({
              ...formData,
              date: e.target.value
            })} icon={<CalendarIcon size={20} />} required />
              <Input label="Time" type="time" value={formData.time} onChange={e => setFormData({
              ...formData,
              time: e.target.value
            })} icon={<ClockIcon size={20} />} required />
            </div>

            <Button onClick={handleFindCollector} fullWidth size="lg">
              Find Collector
            </Button>
          </div>
        </div>

        <BottomNav />
      </div>;
  }
  if (step === 'confirmation') {
    return <div className="min-h-screen bg-gray-50 pb-20">
        <Header title="Pickup Confirmed" showBack />

        <div className="max-w-md mx-auto p-6">
          <Card className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
              <CheckCircleIcon size={40} className="text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Collector Assigned!
            </h2>
            <p className="text-gray-600">Your waste will be picked up soon</p>
          </Card>

          <Card className="mb-6">
            <h3 className="font-bold text-gray-800 mb-4">Assigned Collector</h3>
            <div className="flex items-center gap-4 mb-4">
              <Avatar name={assignedCollector.name} size="lg" />
              <div className="flex-1">
                <h4 className="font-semibold text-gray-800">
                  {assignedCollector.name}
                </h4>
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <StarIcon size={16} className="text-yellow-500 fill-yellow-500" />
                  <span>{assignedCollector.rating}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
              <div>
                <p className="text-sm text-gray-600">ETA</p>
                <p className="font-semibold text-gray-800">
                  {assignedCollector.eta}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <p className="font-semibold text-green-600">On the way</p>
              </div>
            </div>
          </Card>

          <Card className="mb-4">
            <h3 className="font-bold text-gray-800 mb-3">Pickup Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Waste Type:</span>
                <span className="font-medium text-gray-800">
                  {aiResult.detected}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Address:</span>
                <span className="font-medium text-gray-800">
                  {formData.address}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Scheduled:</span>
                <span className="font-medium text-gray-800">
                  {formData.date} at {formData.time}
                </span>
              </div>
            </div>
          </Card>

          <Button onClick={() => navigate('/user/dashboard')} fullWidth>
            Back to Dashboard
          </Button>
        </div>

        <BottomNav />
      </div>;
  }
  return <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Request Waste Pickup" showBack />

      <div className="max-w-md mx-auto p-6">
        <Card className="mb-6">
          <h3 className="font-bold text-gray-800 mb-4">Upload Waste Photo</h3>
          <p className="text-sm text-gray-600 mb-4">
            Take a photo of your waste for AI classification
          </p>

          <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-green-500 transition-colors bg-gray-50">
            <CameraIcon size={48} className="text-gray-400 mb-2" />
            <p className="text-sm text-gray-600">Click to upload photo</p>
            <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
          </label>

          {formData.photo && <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-700">
                ✓ Photo uploaded. Analyzing with AI...
              </p>
            </div>}
        </Card>

        <Card className="mb-6">
          <h3 className="font-bold text-gray-800 mb-4">Pickup Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Waste Type
              </label>
              <select value={formData.wasteType} onChange={e => setFormData({
              ...formData,
              wasteType: e.target.value
            })} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                <option value="">Select waste type</option>
                <option value="recyclable">Recyclable</option>
                <option value="non-recyclable">Non-Recyclable</option>
                <option value="organic">Organic</option>
                <option value="hazardous">Hazardous</option>
              </select>
            </div>

            <Input label="Pickup Address" value={formData.address} onChange={e => setFormData({
            ...formData,
            address: e.target.value
          })} icon={<MapPinIcon size={20} />} />

            <div className="grid grid-cols-2 gap-4">
              <Input label="Date" type="date" value={formData.date} onChange={e => setFormData({
              ...formData,
              date: e.target.value
            })} icon={<CalendarIcon size={20} />} />
              <Input label="Time" type="time" value={formData.time} onChange={e => setFormData({
              ...formData,
              time: e.target.value
            })} icon={<ClockIcon size={20} />} />
            </div>
          </div>
        </Card>

        <Button fullWidth size="lg" disabled={!formData.photo}>
          Continue
        </Button>
      </div>

      <BottomNav />
    </div>;
}