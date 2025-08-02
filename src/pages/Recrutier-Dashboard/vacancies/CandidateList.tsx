import React from 'react';

interface Candidate {
  id: string;
  name: string;
  age: string;
  city: string;
  qualification: string;
  aadhaarNumber: string;
}

interface CandidateListProps {
  candidates: Candidate[];
  onCandidateClick?: (candidate: Candidate) => void;
  selectedCandidateId?: string;
}

const CandidateList: React.FC<CandidateListProps> = ({ 
  candidates, 
  onCandidateClick, 
  selectedCandidateId 
}) => {

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Candidates List</h3>
        <div className="flex items-center space-x-2">
          <span className="px-2 py-1 bg-blue-200 text-blue-700 border border-blue-300 text-sm font-medium rounded-full">ADE001</span>
        </div>
      </div>

      <div className="space-y-3 overflow-y-auto">
        {candidates.map((candidate) => (
          <div 
            key={candidate.id} 
            className={`flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors cursor-pointer ${
              selectedCandidateId === candidate.id ? 'ring-2 ring-blue-500 bg-blue-50' : ''
            }`}
            onClick={() => onCandidateClick?.(candidate)}
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <span className="font-medium text-gray-900">{candidate.name}</span>
            </div>
            <button className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded-lg transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      {candidates.length === 0 && (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
            </svg>
          </div>
          <p className="text-gray-500 text-sm">No candidates added yet</p>
          <p className="text-gray-400 text-xs mt-1">Add candidates using the form on the left</p>
        </div>
      )}
    </div>
  );
};

export default CandidateList;
