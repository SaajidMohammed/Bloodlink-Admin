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
    <div className="flex min-h-screen bg-slate-50 font-sans antialiased text-slate-900">
      {/* Sidebar navigation for Admin [cite: 49, 135] */}
      <Sidebar activeTab={activeTab} />

      <main className="flex-1 ml-64 p-10">
        <header className="flex justify-between items-center mb-10 pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight capitalize">
              {activeTab.replace('-', ' ')}
            </h1>
            <p className="text-slate-500 text-sm mt-1">Management Panel & System Controls</p>
          </div>

          <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-right">
              <p className="text-sm font-bold text-slate-700 leading-tight">System Admin</p>
              <div className="flex items-center justify-end gap-1.5 mt-0.5">
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-500"></div>
                <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">Online</p>
              </div>
            </div>
            <div className="h-10 w-10 rounded-xl bg-slate-900 flex items-center justify-center text-white font-bold border border-slate-800">
              A
            </div>
          </div>
        </header>

        {/* This is where the Donor, Hospital, or Dashboard component renders */}
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-400">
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