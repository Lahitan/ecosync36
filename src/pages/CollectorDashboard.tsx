import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Avatar } from '../components/Avatar';
import { StatusBadge } from '../components/StatusBadge';
import { TruckIcon, MapPinIcon, ClockIcon, CheckCircleIcon, StarIcon, UploadIcon } from 'lucide-react';
export function CollectorDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'available' | 'active' | 'completed'>('available');
  const collectorName = 'Green Waste Co.';
  const rating = 4.8;
  const completedJobsCount = 156;
  const availableRequests = [{
    id: '1',
    userName: 'John Doe',
    address: '123 Green Street, Eco City',
    wasteType: 'Recyclable Plastic',
    distance: '2.3 km',
    scheduledTime: '10:00 AM',
    points: 50
  }, {
    id: '2',
    userName: 'Jane Smith',
    address: '456 Oak Avenue, Eco City',
    wasteType: 'Organic Waste',
    distance: '3.5 km',
    scheduledTime: '11:30 AM',
    points: 40
  }, {
    id: '3',
    userName: 'Bob Johnson',
    address: '789 Pine Road, Eco City',
    wasteType: 'Non-Recyclable',
    distance: '1.8 km',
    scheduledTime: '2:00 PM',
    points: 45
  }];
  const activeJobs = [{
    id: '4',
    userName: 'Alice Brown',
    address: '321 Elm Street, Eco City',
    wasteType: 'Mixed Waste',
    distance: '0.5 km',
    eta: '15 mins',
    status: 'on-route' as const
  }];
  const completedJobsList = [{
    id: '5',
    userName: 'Charlie Wilson',
    address: '654 Maple Drive, Eco City',
    wasteType: 'Recyclable Glass',
    completedTime: '9:30 AM',
    points: 55
  }];
  return <div className="min-h-screen bg-gray-50">
      <Header title="Collector Dashboard" showNotifications notificationCount={5} />

      <div className="max-w-md mx-auto p-6">
        {/* Collector Profile Card */}
        <Card className="mb-6 bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="flex items-center gap-4 mb-4">
            <Avatar name={collectorName} size="lg" />
            <div className="flex-1">
              <h2 className="text-xl font-bold">{collectorName}</h2>
              <div className="flex items-center gap-2 text-green-100">
                <StarIcon size={16} className="fill-yellow-300 text-yellow-300" />
                <span>{rating} Rating</span>
                <span>•</span>
                <span>{completedJobsCount} Jobs</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-white/20 rounded-lg p-3">
            <CheckCircleIcon size={20} />
            <div className="flex-1">
              <p className="text-sm text-green-100">License Status</p>
              <p className="font-semibold">Verified ✓</p>
            </div>
            <button className="text-sm bg-white/20 px-3 py-1 rounded-lg hover:bg-white/30 transition-colors">
              <UploadIcon size={16} className="inline mr-1" />
              Update
            </button>
          </div>
        </Card>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button onClick={() => setActiveTab('available')} className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${activeTab === 'available' ? 'bg-green-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}>
            Available ({availableRequests.length})
          </button>
          <button onClick={() => setActiveTab('active')} className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${activeTab === 'active' ? 'bg-green-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}>
            Active ({activeJobs.length})
          </button>
          <button onClick={() => setActiveTab('completed')} className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${activeTab === 'completed' ? 'bg-green-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}>
            Completed
          </button>
        </div>

        {/* Available Requests */}
        {activeTab === 'available' && <div className="space-y-4">
            {availableRequests.map(request => <Card key={request.id}>
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-gray-800">
                      {request.userName}
                    </h3>
                    <span className="text-green-600 font-semibold">
                      +{request.points} pts
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">
                    {request.wasteType}
                  </p>
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-2">
                    <MapPinIcon size={16} />
                    <span>{request.address}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ClockIcon size={16} />
                      <span>{request.scheduledTime}</span>
                    </div>
                    <span className="font-medium text-gray-800">
                      {request.distance} away
                    </span>
                  </div>
                </div>

                <Button onClick={() => {}} fullWidth icon={<CheckCircleIcon size={18} />}>
                  Accept Request
                </Button>
              </Card>)}

            {availableRequests.length === 0 && <Card className="text-center py-12">
                <TruckIcon size={48} className="text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  No available requests
                </h3>
                <p className="text-sm text-gray-600">
                  New pickup requests will appear here
                </p>
              </Card>}
          </div>}

        {/* Active Jobs */}
        {activeTab === 'active' && <div className="space-y-4">
            {activeJobs.map(job => <Card key={job.id}>
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-gray-800">{job.userName}</h3>
                    <StatusBadge status="in-progress" />
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{job.wasteType}</p>
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-2">
                    <MapPinIcon size={16} />
                    <span>{job.address}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ClockIcon size={16} />
                      <span>ETA: {job.eta}</span>
                    </div>
                    <span className="font-medium text-gray-800">
                      {job.distance} away
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button onClick={() => {}} variant="outline">
                    Collected
                  </Button>
                  <Button onClick={() => {}}>Complete</Button>
                </div>
              </Card>)}

            {activeJobs.length === 0 && <Card className="text-center py-12">
                <TruckIcon size={48} className="text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  No active jobs
                </h3>
                <p className="text-sm text-gray-600">
                  Accept requests to start working
                </p>
              </Card>}
          </div>}

        {/* Completed Jobs */}
        {activeTab === 'completed' && <div className="space-y-4">
            {completedJobsList.map(job => <Card key={job.id}>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-gray-800">{job.userName}</h3>
                    <p className="text-sm text-gray-600">{job.wasteType}</p>
                  </div>
                  <div className="text-right">
                    <StatusBadge status="completed" />
                    <p className="text-xs text-gray-500 mt-1">
                      {job.completedTime}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <span className="text-sm text-gray-600">{job.address}</span>
                  <span className="text-green-600 font-semibold">
                    +{job.points} pts
                  </span>
                </div>
              </Card>)}
          </div>}
      </div>
    </div>;
}