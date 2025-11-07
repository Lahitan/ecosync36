import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Avatar } from '../components/Avatar';
import { StatusBadge } from '../components/StatusBadge';
import { BottomNav } from '../components/BottomNav';
import { RecycleIcon, MapPinIcon, StarIcon } from 'lucide-react';
export function RecyclingRequestScreen() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState('');
  const [step, setStep] = useState<'select' | 'companies' | 'confirmed'>('select');
  const [selectedCompany, setSelectedCompany] = useState<string | null>(null);
  const recyclingTypes = [{
    id: 'plastic',
    name: 'Plastic',
    icon: '♻️',
    color: 'bg-blue-100 text-blue-700'
  }, {
    id: 'glass',
    name: 'Glass',
    icon: '🍾',
    color: 'bg-green-100 text-green-700'
  }, {
    id: 'metal',
    name: 'Metal',
    icon: '🔩',
    color: 'bg-gray-100 text-gray-700'
  }, {
    id: 'paper',
    name: 'Paper',
    icon: '📄',
    color: 'bg-yellow-100 text-yellow-700'
  }];
  const companies = [{
    id: '1',
    name: 'EcoRecycle Pro',
    rating: 4.9,
    distance: '2.3 km',
    specialties: ['Plastic', 'Glass']
  }, {
    id: '2',
    name: 'Green Recyclers',
    rating: 4.7,
    distance: '3.1 km',
    specialties: ['Paper', 'Metal']
  }, {
    id: '3',
    name: 'Planet Recycling',
    rating: 4.8,
    distance: '4.5 km',
    specialties: ['All Types']
  }];
  const handleTypeSelect = (typeId: string) => {
    setSelectedType(typeId);
    setStep('companies');
  };
  const handleCompanySelect = (companyId: string) => {
    setSelectedCompany(companyId);
    setStep('confirmed');
  };
  if (step === 'confirmed') {
    const company = companies.find(c => c.id === selectedCompany);
    return <div className="min-h-screen bg-gray-50 pb-20">
        <Header title="Request Confirmed" showBack />

        <div className="max-w-md mx-auto p-6">
          <Card className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
              <RecycleIcon size={40} className="text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Request Submitted!
            </h2>
            <p className="text-gray-600">
              Your recycling request has been sent
            </p>
          </Card>

          <Card className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-800">Status</h3>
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
                  <p className="font-medium text-gray-800">
                    Accepted by Company
                  </p>
                  <p className="text-xs text-gray-600">Pending</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pb-3 border-b border-gray-200 opacity-50">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-white font-bold">
                  3
                </div>
                <div>
                  <p className="font-medium text-gray-800">
                    Materials Collected
                  </p>
                  <p className="text-xs text-gray-600">Pending</p>
                </div>
              </div>

              <div className="flex items-center gap-3 opacity-50">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-white font-bold">
                  4
                </div>
                <div>
                  <p className="font-medium text-gray-800">Completed</p>
                  <p className="text-xs text-gray-600">Pending</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="mb-4">
            <h3 className="font-bold text-gray-800 mb-3">Company Details</h3>
            <div className="flex items-center gap-3">
              <Avatar name={company?.name} size="md" />
              <div>
                <p className="font-semibold text-gray-800">{company?.name}</p>
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <StarIcon size={14} className="text-yellow-500 fill-yellow-500" />
                  <span>{company?.rating}</span>
                  <span className="mx-1">•</span>
                  <MapPinIcon size={14} />
                  <span>{company?.distance}</span>
                </div>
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
  if (step === 'companies') {
    return <div className="min-h-screen bg-gray-50 pb-20">
        <Header title="Select Recycling Company" showBack />

        <div className="max-w-md mx-auto p-6">
          <div className="mb-4">
            <p className="text-sm text-gray-600">
              Showing companies that accept{' '}
              <span className="font-semibold text-green-600">
                {selectedType}
              </span>
            </p>
          </div>

          <div className="space-y-4">
            {companies.map(company => <Card key={company.id} hoverable onClick={() => handleCompanySelect(company.id)}>
                <div className="flex items-center gap-4">
                  <Avatar name={company.name} size="lg" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">
                      {company.name}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                      <div className="flex items-center gap-1">
                        <StarIcon size={14} className="text-yellow-500 fill-yellow-500" />
                        <span>{company.rating}</span>
                      </div>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <MapPinIcon size={14} />
                        <span>{company.distance}</span>
                      </div>
                    </div>
                    <div className="flex gap-1 mt-2">
                      {company.specialties.map(specialty => <span key={specialty} className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                          {specialty}
                        </span>)}
                    </div>
                  </div>
                </div>
              </Card>)}
          </div>
        </div>

        <BottomNav />
      </div>;
  }
  return <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Recycling Request" showBack />

      <div className="max-w-md mx-auto p-6">
        <Card className="mb-6">
          <h3 className="font-bold text-gray-800 mb-2">
            Choose Recyclable Type
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Select the type of material you want to recycle
          </p>

          <div className="grid grid-cols-2 gap-4">
            {recyclingTypes.map(type => <button key={type.id} onClick={() => handleTypeSelect(type.id)} className={`${type.color} p-6 rounded-xl text-center hover:scale-105 transition-transform`}>
                <div className="text-4xl mb-2">{type.icon}</div>
                <p className="font-semibold">{type.name}</p>
              </button>)}
          </div>
        </Card>

        <Card>
          <h3 className="font-bold text-gray-800 mb-3">Why Recycle?</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>Reduces landfill waste and pollution</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>Conserves natural resources</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600">✓</span>
              <span>Earn EcoPoints for every recycling request</span>
            </li>
          </ul>
        </Card>
      </div>

      <BottomNav />
    </div>;
}