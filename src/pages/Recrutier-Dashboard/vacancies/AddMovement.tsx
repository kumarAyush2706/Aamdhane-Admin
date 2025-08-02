import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CandidateList from './CandidateList';

interface Candidate {
  id: string;
  name: string;
  age: string;
  city: string;
  qualification: string;
  aadhaarNumber: string;
}

interface MovementDetails {
  modeOfTransport: string;
  departureDate: string;
  departureTime: string;
  arrivalDate: string;
  arrivalTime: string;
}

const AddMovement: React.FC = () => {
  const navigate = useNavigate();
  const [candidates] = useState<Candidate[]>([
    { id: '1', name: 'Shubham Pal', age: '24', city: 'Amritsar, Punjab', qualification: 'ITI/Diploma', aadhaarNumber: '0111 2545 4455' },
    { id: '2', name: 'Rajesh Kumar', age: '26', city: 'Delhi, NCR', qualification: 'Graduation', aadhaarNumber: '0111 2545 4456' },
    { id: '3', name: 'Aisha Khan', age: '22', city: 'Mumbai, Maharashtra', qualification: '12th Pass', aadhaarNumber: '0111 2545 4457' },
    { id: '4', name: 'Liam Johnson', age: '25', city: 'Bangalore, Karnataka', qualification: 'ITI/Diploma', aadhaarNumber: '0111 2545 4458' },
    { id: '5', name: 'Fatima Ahmed', age: '23', city: 'Hyderabad, Telangana', qualification: 'Graduation', aadhaarNumber: '0111 2545 4459' },
    { id: '6', name: 'Raj Patel', age: '27', city: 'Ahmedabad, Gujarat', qualification: '12th Pass', aadhaarNumber: '0111 2545 4460' },
    { id: '7', name: 'Maya Chen', age: '24', city: 'Chennai, Tamil Nadu', qualification: 'ITI/Diploma', aadhaarNumber: '0111 2545 4461' },
    { id: '8', name: 'Carlos Gomez', age: '26', city: 'Pune, Maharashtra', qualification: 'Graduation', aadhaarNumber: '0111 2545 4462' }
  ]);

  const [movementDetails, setMovementDetails] = useState<MovementDetails>({
    modeOfTransport: '',
    departureDate: '',
    departureTime: '',
    arrivalDate: '',
    arrivalTime: ''
  });

  const handleInputChange = (field: keyof MovementDetails, value: string) => {
    setMovementDetails(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="pt-2 p-10 bg-gray-50 font-Inter">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <button 
          onClick={() => navigate('/dashboard/active-vacancies')}
          className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span>Go Back</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        {/* Left Section - Add Movement Details Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Movement Details Form Card */}
          <div className="bg-white rounded-2xl shadow-md border border-gray-200">
            {/* Header Section */}
            <div className="bg-[#E7F0F7] p-6 rounded-t-2xl">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Add Movement Details</h3>
               {/* Mode of Transport */}
               <div>
                  <label className="block text-md font-medium text-gray-700 mb-4">Mode of Transport</label>
                  <div className="relative">
                    <select
                      value={movementDetails.modeOfTransport}
                      onChange={(e) => handleInputChange('modeOfTransport', e.target.value)}
                      className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent transition-colors appearance-none bg-white"
                    >
                      <option value="">Choose Mode of Transport</option>
                      <option value="bus">Bus</option>
                      <option value="train">Train</option>
                      <option value="flight">Flight</option>
                      <option value="car">Car</option>
                      <option value="bike">Bike</option>
                    </select>
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
            </div>

            {/* Form Section */}
            <div className="p-6">
              <div className="space-y-6">
               

                {/* Journey Timeline */}
                <div className="relative">
                  {/* Departure Section */}
                  <div className="space-y-4 mb-8">
                    <h4 className="text-lg font-medium text-gray-900">Departure</h4>
                    
                    {/* Date of Departure */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Date of Departure</label>
                      <div className="relative">
                        <input
                          type="date"
                          value={movementDetails.departureDate}
                          onChange={(e) => handleInputChange('departureDate', e.target.value)}
                          className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Time of Departure */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Time of Departure</label>
                      <div className="relative">
                        <input
                          type="time"
                          value={movementDetails.departureTime}
                          onChange={(e) => handleInputChange('departureTime', e.target.value)}
                          className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Visual Connector */}
                  <div className=" transform -translate-y-1/2 w-0.5 h-16 bg-blue-300 rounded-full mt-15 mb-0 m-5">
                    <div className="absolute -top-1 -left-1 w-3 h-3 bg-blue-500 rounded-full"></div>
                    <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-blue-500 rounded-full"></div>
                  </div>

                  {/* Arrival Section */}
                  <div className="space-y-4 ">                    
                    {/* Date of Arrival */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Date of Arrival</label>
                      <div className="relative">
                        <input
                          type="date"
                          value={movementDetails.arrivalDate}
                          onChange={(e) => handleInputChange('arrivalDate', e.target.value)}
                          className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Time of Arrival */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Time of Arrival</label>
                      <div className="relative">
                        <input
                          type="time"
                          value={movementDetails.arrivalTime}
                          onChange={(e) => handleInputChange('arrivalTime', e.target.value)}
                          className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Candidates List */}
        <CandidateList 
          candidates={candidates}
          onCandidateClick={(candidate) => {
            // Handle candidate selection if needed
            console.log('Selected candidate:', candidate);
          }}
        />
      </div>

      {/* Bottom Action Button */}
      <div className="fixed bottom-0 left-0 right-0 flex items-center justify-end border-t border-gray-200 bg-white p-3 shadow-lg z-50">
        <button className="px-6 py-2 bg-[#002B3E] text-white rounded-xl hover:bg-[#253b44] transition-colors flex items-center space-x-2 cursor-pointer">
          <span>Send for Approval</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default AddMovement;
