import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface Vacancy {
  id: string;
  title: string;
  company: string;
  location: string;
  totalVacancy: string;
  salary: string;
  scheme: string;
  deadline: string;
  requirements: {
    qualification: string;
    experience: string;
    gender: string;
    ageGroup: string;
  };
  skills: string[];
}

const ActiveVacancies: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const vacancies: Vacancy[] = [
    {
      id: '1',
      title: 'Line Operator',
      company: 'Yazaki India Limited',
      location: 'Gujarat',
      totalVacancy: '50 Males & Females',
      salary: '₹15-18000/month',
      scheme: 'NAPS',
      deadline: '20th March, 2025',
      requirements: {
        qualification: '10th Pass',
        experience: '1-2 Years',
        gender: 'Males Only',
        ageGroup: '18-30 Years'
      },
      skills: [
        'Basic Communication Skills',
        'Basic English',
        'Effective Listening Techniques'
      ]
    },
    {
      id: '2',
      title: 'Line Operator',
      company: 'Yazaki India Limited',
      location: 'Gujarat',
      totalVacancy: '50 Males & Females',
      salary: '₹15-18000/month',
      scheme: 'NAPS',
      deadline: '20th March, 2025',
      requirements: {
        qualification: '10th Pass',
        experience: '1-2 Years',
        gender: 'Males Only',
        ageGroup: '18-30 Years'
      },
      skills: [
        'Basic Communication Skills',
        'Basic English',
        'Effective Listening Techniques'
      ]
    },
    {
      id: '3',
      title: 'Line Operator',
      company: 'Yazaki India Limited',
      location: 'Gujarat',
      totalVacancy: '50 Males & Females',
      salary: '₹15-18000/month',
      scheme: 'NAPS',
      deadline: '20th March, 2025',
      requirements: {
        qualification: '10th Pass',
        experience: '1-2 Years',
        gender: 'Males Only',
        ageGroup: '18-30 Years'
      },
      skills: [
        'Basic Communication Skills',
        'Basic English',
        'Effective Listening Techniques'
      ]
    }
  ];

  const handleDownloadJD = (vacancyId: string) => {
    console.log('Downloading JD for vacancy:', vacancyId);
    // Handle download logic here
  };

  const handleApplyNow = (vacancyId: string) => {
    console.log('Applying for vacancy:', vacancyId);
    // Navigate to AddCandidates component
    navigate('/dashboard/add-candidates');
  };

  const filteredVacancies = vacancies.filter(vacancy =>
    vacancy.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vacancy.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vacancy.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-12 bg-gray-50 min-h-screen font-Inter pt-6">
      {/* Search Bar */}
      <div className="mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Vacancies"
              className="w-[300px] pl-10 pr-4 py-2 border border-gray-300 rounded-3xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            />
          </div>
          
        </div>
      </div>

      {/* Vacancies List */}
      <div className="space-y-6">
        {filteredVacancies.map((vacancy) => (
          <div key={vacancy.id} className="bg-white rounded-3xl p-4 shadow-md border border-gray-200 overflow-hidden">
            {/* Card Header */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">{vacancy.title}</h2>
                  <p className="text-gray-600 text-lg">{vacancy.company}, {vacancy.location}</p>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => handleDownloadJD(vacancy.id)}
                    className="px-4 py-2 bg-[#F5F6FA] text-gray-700 rounded-xl hover:bg-gray-200 transition-colors flex items-center space-x-2 border border-gray-200 cursor-pointer"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span>Download JD</span>
                  </button>
                  <button
                    onClick={() => handleApplyNow(vacancy.id)}
                    className="px-6 py-2 bg-[#002B3E] text-white rounded-xl hover:bg-[#253b44] transition-colors shadow-sm cursor-pointer"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            </div>

            {/* Key Information Grid */}
            <div className="px-6 py-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-gray-50 rounded-2xl p-3 border border-gray-200">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-8 h-8 bg-blue-100 rounded-xl flex items-center justify-center">
                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-gray-700">Total Vacancy</span>
                  </div>
                  <p className="text-gray-900 font-semibold text-lg">{vacancy.totalVacancy}</p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-3 border border-gray-200">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-gray-700">Salary Range</span>
                  </div>
                  <p className="text-gray-900 font-semibold text-lg">{vacancy.salary}</p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-3 border border-gray-200">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-gray-700">Scheme</span>
                  </div>
                  <p className="text-gray-900 font-semibold text-lg">{vacancy.scheme}</p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-3 border border-gray-200">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-gray-700">Deadline</span>
                  </div>
                  <p className="text-gray-900 font-semibold text-lg">{vacancy.deadline}</p>
                </div>
              </div>

              {/* Requirements Section */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Requirements</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4  ">
                  <div className="flex items-center space-x-3 p-2 bg-gray-50 rounded-2xl border border-gray-200">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-medium">Qualification</p>
                      <p className="text-sm font-semibold text-gray-900">{vacancy.requirements.qualification}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-2 bg-gray-50 rounded-2xl border border-gray-200">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-medium">Experience</p>
                      <p className="text-sm font-semibold text-gray-900">{vacancy.requirements.experience}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-2 bg-gray-50 rounded-2xl border border-gray-200">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-medium">Gender</p>
                      <p className="text-sm font-semibold text-gray-900">{vacancy.requirements.gender}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-2 bg-gray-50 rounded-2xl border border-gray-200">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-medium">Age Group</p>
                      <p className="text-sm font-semibold text-gray-900">{vacancy.requirements.ageGroup}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Skills Required Section */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Skills Required</h3>
                <div className="flex flex-wrap gap-3">
                  {vacancy.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium border border-gray-200 hover:bg-gray-200 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredVacancies.length === 0 && (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No vacancies found</h3>
          <p className="text-gray-600 mb-6">Try adjusting your search criteria.</p>
          <button 
            onClick={() => setSearchQuery('')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Clear Search
          </button>
        </div>
      )}
    </div>
  );
};

export default ActiveVacancies;
