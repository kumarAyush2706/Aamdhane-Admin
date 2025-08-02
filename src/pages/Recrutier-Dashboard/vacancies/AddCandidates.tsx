import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CandidateList from "./CandidateList";

interface Candidate {
  id: string;
  name: string;
  age: string;
  city: string;
  qualification: string;
  aadhaarNumber: string;
}

const AddCandidates: React.FC = () => {
  const navigate = useNavigate();
  const [candidates] = useState<Candidate[]>([
    {
      id: "1",
      name: "Shubham Pal",
      age: "24",
      city: "Amritsar, Punjab",
      qualification: "ITI/Diploma",
      aadhaarNumber: "0111 2545 4455",
    },
    {
      id: "2",
      name: "Rajesh Kumar",
      age: "26",
      city: "Delhi, NCR",
      qualification: "Graduation",
      aadhaarNumber: "0111 2545 4456",
    },
    {
      id: "3",
      name: "Aisha Khan",
      age: "22",
      city: "Mumbai, Maharashtra",
      qualification: "12th Pass",
      aadhaarNumber: "0111 2545 4457",
    },
    {
      id: "4",
      name: "Liam Johnson",
      age: "25",
      city: "Bangalore, Karnataka",
      qualification: "ITI/Diploma",
      aadhaarNumber: "0111 2545 4458",
    },
    {
      id: "5",
      name: "Fatima Ahmed",
      age: "23",
      city: "Hyderabad, Telangana",
      qualification: "Graduation",
      aadhaarNumber: "0111 2545 4459",
    },
    {
      id: "6",
      name: "Raj Patel",
      age: "27",
      city: "Ahmedabad, Gujarat",
      qualification: "12th Pass",
      aadhaarNumber: "0111 2545 4460",
    },
    {
      id: "7",
      name: "Maya Chen",
      age: "24",
      city: "Chennai, Tamil Nadu",
      qualification: "ITI/Diploma",
      aadhaarNumber: "0111 2545 4461",
    },
    {
      id: "8",
      name: "Carlos Gomez",
      age: "26",
      city: "Pune, Maharashtra",
      qualification: "Graduation",
      aadhaarNumber: "0111 2545 4462",
    },
  ]);

  const [currentCandidate, setCurrentCandidate] = useState<Candidate>({
    id: "16",
    name: "Manvir Singh",
    age: "24",
    city: "Amritsar, Punjab",
    qualification: "ITI/Diploma",
    aadhaarNumber: "0111 2545 4455",
  });

  const [sourceOfCandidates, setSourceOfCandidates] = useState("");

  const handleInputChange = (field: keyof Candidate, value: string) => {
    setCurrentCandidate((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="pt-2 p-10 bg-gray-50  font-Inter">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <button className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900  transition-colors cursor-pointer">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <span>Go Back</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Section - Add Candidate Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Candidate Form Card */}
          <div className="bg-white rounded-2xl shadow-md border border-gray-200 ">
            {/* Add Batch Details Card */}
            <div className="mb-6 bg-[#E7F0F7] p-6 rounded-t-2xl">
              <div className="flex items-center justify-between space-x-4">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Add Batch Details
                </h3>
                <button className="px-6 py-3 bg-[#F5F6FA] text-gray-900 rounded-xl  transition-colors flex items-center space-x-2 border border-gray-200 cursor-pointer">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                  <span>Upload with Excel</span>
                </button>
              </div>

              <div className="flex-1">
                <label className="block text-md font-medium text-gray-700 mb-2">
                  Source of Candidates
                </label>
                <select
                  value={sourceOfCandidates}
                  onChange={(e) => setSourceOfCandidates(e.target.value)}
                  className="w-full px-4 py-3 border bg-white border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent transition-colors"
                >
                  <option value="">Choose Source of Candidates</option>
                  <option value="referral">Referral</option>
                  <option value="job-portal">Job Portal</option>
                  <option value="social-media">Social Media</option>
                  <option value="campus">Campus Recruitment</option>
                  <option value="walk-in">Walk-in</option>
                </select>
              </div>
            </div>
            <div className="pt-0 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Candidate {currentCandidate.id}
              </h3>

              <div className="space-y-4">
                {/* Name Field */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={currentCandidate.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder="Enter candidate name"
                    />
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                        <svg
                          className="w-4 h-4 text-gray-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Age Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Age
                  </label>
                  <input
                    type="number"
                    value={currentCandidate.age}
                    onChange={(e) => handleInputChange("age", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Enter age"
                  />
                </div>

                {/* City Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City
                  </label>
                  <select
                    value={currentCandidate.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  >
                    <option value="">Select City</option>
                    <option value="Amritsar, Punjab">Amritsar, Punjab</option>
                    <option value="Delhi, NCR">Delhi, NCR</option>
                    <option value="Mumbai, Maharashtra">
                      Mumbai, Maharashtra
                    </option>
                    <option value="Bangalore, Karnataka">
                      Bangalore, Karnataka
                    </option>
                    <option value="Hyderabad, Telangana">
                      Hyderabad, Telangana
                    </option>
                    <option value="Ahmedabad, Gujarat">
                      Ahmedabad, Gujarat
                    </option>
                    <option value="Chennai, Tamil Nadu">
                      Chennai, Tamil Nadu
                    </option>
                    <option value="Pune, Maharashtra">Pune, Maharashtra</option>
                  </select>
                </div>

                {/* Qualification Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Qualification
                  </label>
                  <select
                    value={currentCandidate.qualification}
                    onChange={(e) =>
                      handleInputChange("qualification", e.target.value)
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  >
                    <option value="">Select Qualification</option>
                    <option value="10th Pass">10th Pass</option>
                    <option value="12th Pass">12th Pass</option>
                    <option value="ITI/Diploma">ITI/Diploma</option>
                    <option value="Graduation">Graduation</option>
                    <option value="Post Graduation">Post Graduation</option>
                  </select>
                </div>

                {/* Aadhaar Number Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Aadhaar Number
                  </label>
                  <input
                    type="text"
                    value={currentCandidate.aadhaarNumber}
                    onChange={(e) =>
                      handleInputChange("aadhaarNumber", e.target.value)
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Enter Aadhaar number"
                    maxLength={19}
                  />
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
            console.log("Selected candidate:", candidate);
          }}
          selectedCandidateId={currentCandidate.id}
        />
      </div>

      {/* Bottom Action Buttons */}
      <div className="fixed bottom-0 left-0 right-0 flex items-center justify-end space-x-4 border-t  border-gray-200 bg-white p-3 shadow-lg z-50">
        <button className="px-6 py-2  bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition-colors cursor-pointer">
          Save & Proceed
        </button>
        <button
          onClick={() => navigate('/dashboard/add-movement')}
          className="px-5 py-2 mr-15 bg-[#002B3E] text-white rounded-xl hover:bg-[#253b44] transition-colors flex items-center space-x-2 cursor-pointer"
        >
          <span>Add Next</span>
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default AddCandidates;
