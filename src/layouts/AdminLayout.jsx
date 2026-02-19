import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const AdminLayout = () => {
  const location = useLocation();
  // Determine active tab based on the current URL path [cite: 49]
  const activeTab = location.pathname.split('/')[1] || 'dashboard';

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar stays fixed [cite: 135, 140] */}
      <Sidebar activeTab={activeTab} />
      
      <main className="flex-1 ml-64 p-8">
        <header className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800 capitalize">
            {activeTab} Management
          </h1>
        </header>

        {/* This is the MAGIC part: it renders the current Route's element */}
        <div className="animate-in fade-in duration-500">
          <Outlet /> 
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;