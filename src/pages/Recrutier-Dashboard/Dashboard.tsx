import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const getCurrentPageTitle = () => {
    const path = location.pathname;
    if (path.includes('active-vacancies')) return 'Active Vacancies';
    if (path.includes('add-candidates')) return 'Add Candidates';
    if (path.includes('add-movement')) return 'Add Movement';
    if (path.includes('my-batches')) return 'My Batches';
    if (path.includes('my-candidates')) return 'My Candidates';
    if (path.includes('support')) return 'Support';
    if (path.includes('settings')) return 'Settings';
    return 'Active Vacancies';
  };

  const handleSidebarItemClick = (item: string) => {
    switch (item) {
      case 'Active Vacancies':
        navigate('/dashboard/active-vacancies');
        break;
      case 'Add Candidates':
        navigate('/dashboard/add-candidates');
        break;
      case 'Add Movement':
        navigate('/dashboard/add-movement');
        break;
      case 'My Batches':
        navigate('/dashboard/my-batches');
        break;
      case 'My Candidates':
        navigate('/dashboard/my-candidates');
        break;
      case 'Support':
        navigate('/dashboard/support');
        break;
      case 'Settings':
        navigate('/dashboard/settings');
        break;
      default:
        navigate('/dashboard/active-vacancies');
    }
  };

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className='flex h-screen bg-[#F5F6FA]'>
      {/* Sidebar */}
      <Sidebar 
        activeItem={getCurrentPageTitle()} 
        onItemClick={handleSidebarItemClick}
      />
      
      {/* Main Content Area */}
      <div className='flex-1 flex flex-col'>
        {/* Header */}
        <Header pageTitle={getCurrentPageTitle()} onLogout={handleLogout} />
        
        {/* Main Content */}
        <main className='flex-1 overflow-auto'>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
