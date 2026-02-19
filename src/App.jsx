import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Context & Security
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Layout & Components
import Sidebar from './components/Sidebar';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Hospitals from './pages/Hospitals';
import Donors from './pages/Donors';
import Settings from './pages/Settings';

/**
 * AdminLayout handles the shared UI (Sidebar/Header) [cite: 135, 140]
 * It uses <Outlet /> to render the specific page based on the URL.
 */
const AdminLayout = () => {
  const location = useLocation();
  const { logout } = useAuth();

  // Extract the current tab from the URL path (e.g., /hospitals -> hospitals)
  const activeTab = location.pathname.split('/')[1] || 'dashboard';

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar navigation for Admin [cite: 49, 135] */}
      <Sidebar activeTab={activeTab} />
      
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 capitalize">
              {activeTab.replace('-', ' ')} Control
            </h1>
            <p className="text-slate-500 text-sm">BloodLink Management System Panel [cite: 1, 80]</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-bold text-slate-700">System Admin [cite: 8]</p>
              <p className="text-xs text-green-600 font-medium">Online</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-red-600 flex items-center justify-center text-white font-bold">
              A
            </div>
          </div>
        </header>

        {/* This is where the Donor, Hospital, or Dashboard component renders */}
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
          <Outlet /> 
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-right" reverseOrder={false} />
        <Routes>
          {/* Public Login Route [cite: 82] */}
          <Route path="/login" element={<Login />} />

          {/* Protected Admin Routes [cite: 80, 81] */}
          <Route element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/hospitals" element={<Hospitals />} />
            <Route path="/donors" element={<Donors />} />
            <Route path="/settings" element={<Settings />} />
            {/* Redirect root to dashboard */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </Route>

          {/* Fallback for unknown routes */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;