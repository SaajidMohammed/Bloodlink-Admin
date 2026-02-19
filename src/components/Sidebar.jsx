import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Building2, Users, LogOut, ShieldCheck, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ activeTab }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  // Navigation items aligned with Admin capabilities [cite: 81, 135, 140]
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { id: 'hospitals', label: 'Hospitals', icon: Building2, path: '/hospitals' },
    { id: 'donors', label: 'Donors', icon: Users, path: '/donors' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <aside className="w-64 bg-slate-900 h-screen fixed left-0 top-0 text-white flex flex-col border-r border-slate-800">
      {/* Brand Header [cite: 1] */}
      <div className="p-6 flex items-center space-x-3 border-b border-slate-800">
        <ShieldCheck className="text-red-500" size={28} />
        <span className="text-xl font-bold tracking-tight">BloodLink Admin</span>
      </div>

      {/* Navigation Menu [cite: 135, 140] */}
      <nav className="flex-1 p-4 mt-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavigation(item.path)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${activeTab === item.id
                ? 'bg-red-600 text-white font-semibold'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
              }`}
          >
            <item.icon size={20} strokeWidth={activeTab === item.id ? 2.5 : 2} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Logout Action [cite: 161] */}
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={logout}
          className="w-full flex items-center space-x-3 px-4 py-3 text-slate-400 hover:bg-red-500/10 hover:text-red-500 rounded-xl transition-all"
        >
          <LogOut size={20} />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;