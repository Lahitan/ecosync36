import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { UserIcon, TruckIcon, RecycleIcon, WrenchIcon } from 'lucide-react';
export function RoleSelectionScreen() {
  const navigate = useNavigate();
  const roles = [{
    id: 'user',
    title: 'Regular User',
    description: 'Household, School, or Office',
    icon: UserIcon,
    color: 'bg-blue-500'
  }, {
    id: 'collector',
    title: 'Waste Collector',
    description: 'Pickup waste from users',
    icon: TruckIcon,
    color: 'bg-green-500'
  }, {
    id: 'recycler',
    title: 'Recycling Company',
    description: 'Process recyclable materials',
    icon: RecycleIcon,
    color: 'bg-purple-500'
  }, {
    id: 'installer',
    title: 'Biodigester Installer',
    description: 'Install biodigester systems',
    icon: WrenchIcon,
    color: 'bg-orange-500'
  }];
  const handleRoleSelect = (roleId: string) => {
    localStorage.setItem('selectedRole', roleId);
    navigate('/register');
  };
  return <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-md mx-auto pt-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome to EcoSync36
          </h1>
          <p className="text-gray-600">Select your role to get started</p>
        </div>

        <div className="space-y-4">
          {roles.map(role => {
          const Icon = role.icon;
          return <Card key={role.id} hoverable onClick={() => handleRoleSelect(role.id)}>
                <div className="flex items-center gap-4">
                  <div className={`${role.color} p-3 rounded-lg`}>
                    <Icon size={28} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {role.title}
                    </h3>
                    <p className="text-sm text-gray-600">{role.description}</p>
                  </div>
                </div>
              </Card>;
        })}
        </div>

        <div className="mt-8 text-center">
          <button onClick={() => navigate('/login')} className="text-green-600 font-medium hover:text-green-700">
            Already have an account? Login
          </button>
        </div>
      </div>
    </div>;
}