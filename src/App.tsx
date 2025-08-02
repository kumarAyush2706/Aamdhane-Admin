
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css'
import Login from './pages/Login/Login'
import Dashboard from './pages/Recrutier-Dashboard/Dashboard'
import ActiveVacancies from './pages/Recrutier-Dashboard/vacancies/ActiveVacancies'
import AddCandidates from './pages/Recrutier-Dashboard/vacancies/AddCandidates'
import AddMovement from './pages/Recrutier-Dashboard/vacancies/AddMovement'

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes */}
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<ActiveVacancies />} />
          <Route path="active-vacancies" element={<ActiveVacancies />} />
          <Route path="add-candidates" element={<AddCandidates />} />
          <Route path="add-movement" element={<AddMovement />} />
          <Route path="my-batches" element={<div className="p-6"><div className="bg-white rounded-lg shadow-sm p-6"><h2 className="text-xl font-semibold text-gray-900 mb-4">My Batches</h2><p className="text-gray-600">Batch management content will be displayed here.</p></div></div>} />
          <Route path="my-candidates" element={<div className="p-6"><div className="bg-white rounded-lg shadow-sm p-6"><h2 className="text-xl font-semibold text-gray-900 mb-4">My Candidates</h2><p className="text-gray-600">Candidate management content will be displayed here.</p></div></div>} />
          <Route path="support" element={<div className="p-6"><div className="bg-white rounded-lg shadow-sm p-6"><h2 className="text-xl font-semibold text-gray-900 mb-4">Support</h2><p className="text-gray-600">Support and help content will be displayed here.</p></div></div>} />
          <Route path="settings" element={<div className="p-6"><div className="bg-white rounded-lg shadow-sm p-6"><h2 className="text-xl font-semibold text-gray-900 mb-4">Settings</h2><p className="text-gray-600">Settings and configuration content will be displayed here.</p></div></div>} />
        </Route>
        
        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  )
}

export default App
