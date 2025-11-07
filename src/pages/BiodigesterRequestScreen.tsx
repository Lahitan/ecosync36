import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Avatar } from '../components/Avatar';
import { StatusBadge } from '../components/StatusBadge';
import { BottomNav } from '../components/BottomNav';
import { WrenchIcon, MapPinIcon, StarIcon, InfoIcon } from 'lucide-react';
export function BiodigesterRequestScreen() {
  const navigate = useNavigate();
  const [step, setStep] = useState<'info' | 'form' | 'installers' | 'confirmed'>('info');
  const [formData, setFormData] = useState({
    propertyType: '',
    address: '123 Green Street, Eco City',
    wasteVolume: ''
  });
  const [selectedInstaller, setSelectedInstaller] = useState<string | null>(null);
  const installers = [{
    id: '1',
    name: 'BioTech Solutions',
    rating: 4.9,
    distance: '3.2 km',
    experience: '10+ years'
  }, {
    id: '2',
    name: 'Green Energy Install',
    rating: 4.8,
    distance: '5.1 km',
    experience: '8+ years'
  }, {
    id: '3',
    name: 'EcoDigest Pro',
    rating: 4.7,
    distance: '6.3 km',
    experience: '12+ years'
  }];
  const handleContinue = () => {
    if (step === 'info') setStep('form');else if (step === 'form') setStep('installers');
  };
  const handleInstallerSelect = (installerId: string) => {
    setSelectedInstaller(installerId);
    setStep('confirmed');
  };
  if (step === 'confirmed') {
    const installer = installers.find(i => i.id === selectedInstaller);
    return <div className="min-h-screen bg-gray-50 pb-20">
        <Header title="Installation Scheduled" showBack />

        <div className="max-w-md mx-auto p-6">
          <Card className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-100 rounded-full mb-4">
              <WrenchIcon size={40} className="text-orange-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Request Submitted!
            </h2>
            <p className="text-gray-600">
              Your biodigester installation request is confirmed
            </p>
          </Card>

          <Card className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-800">Installation Status</h3>
              <StatusBadge status="requested" />
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 pb-3 border-b border-gray-200">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                  ✓
                </div>
                <div>
                  <p className="font-medium text-gray-800">Request Submitted</p>
                  <p className="text-xs text-gray-600">Just now</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pb-3 border-b border-gray-200 opacity-50">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-white font-bold">
                  2
                </div>
                <div>
                  <p className="font-medium text-gray-800">Site Assessment</p>
                  <p className="text-xs text-gray-600">Pending</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pb-3 border-b border-gray-200 opacity-50">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-white font-bold">
                  3
                </div>
                <div>
                  <p className="font-medium text-gray-800">
                    Installation in Progress
                  </p>
                  <p className="text-xs text-gray-600">Pending</p>
                </div>
              </div>

              <div className="flex items-center gap-3 opacity-50">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-white font-bold">
                  4
                </div>
                <div>
                  <p className="font-medium text-gray-800">
                    Completed & Operational
                  </p>
                  <p className="text-xs text-gray-600">Pending</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="mb-4">
            <h3 className="font-bold text-gray-800 mb-3">Installer Details</h3>
            <div className="flex items-center gap-3 mb-4">
              <Avatar name={installer?.name} size="md" />
              <div>
                <p className="font-semibold text-gray-800">{installer?.name}</p>
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <StarIcon size={14} className="text-yellow-500 fill-yellow-500" />
                  <span>{installer?.rating}</span>
                  <span className="mx-1">•</span>
                  <span>{installer?.experience}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Installation Address</p>
              <p className="font-medium text-gray-800">{formData.address}</p>
            </div>
          </Card>

          <Button onClick={() => navigate('/user/dashboard')} fullWidth>
            Back to Dashboard
          </Button>
        </div>

        <BottomNav />
      </div>;
  }
  if (step === 'installers') {
    return <div className="min-h-screen bg-gray-50 pb-20">
        <Header title="Select Installer" showBack />

        <div className="max-w-md mx-auto p-6">
          <div className="mb-4">
            <p className="text-sm text-gray-600">
              Showing verified biodigester installers near you
            </p>
          </div>

          <div className="space-y-4">
            {installers.map(installer => <Card key={installer.id} hoverable onClick={() => handleInstallerSelect(installer.id)}>
                <div className="flex items-center gap-4">
                  <Avatar name={installer.name} size="lg" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">
                      {installer.name}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                      <div className="flex items-center gap-1">
                        <StarIcon size={14} className="text-yellow-500 fill-yellow-500" />
                        <span>{installer.rating}</span>
                      </div>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <MapPinIcon size={14} />
                        <span>{installer.distance}</span>
                      </div>
                    </div>
                    <div className="mt-2">
                      <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">
                        {installer.experience} experience
                      </span>
                    </div>
                  </div>
                </div>
              </Card>)}
          </div>
        </div>

        <BottomNav />
      </div>;
  }
  if (step === 'form') {
    return <div className="min-h-screen bg-gray-50 pb-20">
        <Header title="Installation Details" showBack />

        <div className="max-w-md mx-auto p-6">
          <Card className="mb-6">
            <h3 className="font-bold text-gray-800 mb-4">
              Property Information
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Property Type
                </label>
                <select value={formData.propertyType} onChange={e => setFormData({
                ...formData,
                propertyType: e.target.value
              })} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                  <option value="">Select property type</option>
                  <option value="residential">Residential</option>
                  <option value="school">School</option>
                  <option value="office">Office Building</option>
                  <option value="commercial">Commercial</option>
                </select>
              </div>

              <Input label="Installation Address" value={formData.address} onChange={e => setFormData({
              ...formData,
              address: e.target.value
            })} icon={<MapPinIcon size={20} />} />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Estimated Daily Waste Volume
                </label>
                <select value={formData.wasteVolume} onChange={e => setFormData({
                ...formData,
                wasteVolume: e.target.value
              })} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                  <option value="">Select volume</option>
                  <option value="small">Small (1-5 kg/day)</option>
                  <option value="medium">Medium (5-20 kg/day)</option>
                  <option value="large">Large (20+ kg/day)</option>
                </select>
              </div>
            </div>
          </Card>

          <Button onClick={handleContinue} fullWidth size="lg">
            Find Installers
          </Button>
        </div>

        <BottomNav />
      </div>;
  }
  return <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Biodigester Conversion" showBack />

      <div className="max-w-md mx-auto p-6">
        <Card className="mb-6 bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white/20 p-3 rounded-lg">
              <WrenchIcon size={32} />
            </div>
            <div>
              <h2 className="text-xl font-bold">What is a Biodigester?</h2>
              <p className="text-orange-100 text-sm">
                Sustainable waste solution
              </p>
            </div>
          </div>
        </Card>

        <Card className="mb-6">
          <div className="flex items-start gap-3 mb-4">
            <InfoIcon size={20} className="text-orange-600 mt-1" />
            <div>
              <h3 className="font-bold text-gray-800 mb-2">
                About Biodigesters
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                A biodigester is an eco-friendly system that converts organic
                waste into biogas and organic fertilizer. It's perfect for
                households, schools, and offices looking to manage waste
                sustainably.
              </p>
            </div>
          </div>
        </Card>

        <Card className="mb-6">
          <h3 className="font-bold text-gray-800 mb-3">Benefits</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-green-600 text-xl">✓</span>
              <div>
                <p className="font-medium text-gray-800">Reduce Waste</p>
                <p className="text-sm text-gray-600">
                  Convert organic waste into useful resources
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 text-xl">✓</span>
              <div>
                <p className="font-medium text-gray-800">Generate Biogas</p>
                <p className="text-sm text-gray-600">
                  Use for cooking or heating
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 text-xl">✓</span>
              <div>
                <p className="font-medium text-gray-800">Organic Fertilizer</p>
                <p className="text-sm text-gray-600">
                  Nutrient-rich output for gardens
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 text-xl">✓</span>
              <div>
                <p className="font-medium text-gray-800">Cost Savings</p>
                <p className="text-sm text-gray-600">
                  Reduce waste disposal costs
                </p>
              </div>
            </li>
          </ul>
        </Card>

        <Button onClick={handleContinue} fullWidth size="lg">
          Request Installation
        </Button>
      </div>

      <BottomNav />
    </div>;
}