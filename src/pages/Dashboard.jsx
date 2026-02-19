import React, { useEffect, useState } from 'react';
import { getStats } from '../api/adminApi';
import { Users, Building2, Activity, Droplet, ShieldAlert, ChevronRight, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import StatsCard from '../components/StatsCard';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalDonors: 0,
    totalHospitals: 0,
    activeRequests: 0,
    completedRequests: 0,
    totalUnits: 0,
    pendingVerifications: 0 // Added to track verification needs
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetches system statistics from Admin Controller
        const { data } = await getStats();
        setStats(data);
      } catch (error) {
        toast.error('Failed to load dashboard statistics');
        console.error('Stats fetch error:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  // Updated configuration to include hospital verification status
  const cardData = [
    { 
      title: 'Total Donors', 
      value: stats.totalDonors, 
      icon: Users, 
      color: 'text-red-600', 
      bg: 'bg-red-50' 
    },
    { 
      title: 'Total Hospitals', 
      value: stats.totalHospitals, 
      icon: Building2, 
      color: 'text-blue-600', 
      bg: 'bg-blue-50' 
    },
    { 
      title: 'Active Requests', 
      value: stats.activeRequests, 
      icon: Activity, 
      color: 'text-amber-600', 
      bg: 'bg-amber-50' 
    },
    { 
      title: 'Completed Requests', 
      value: stats.completedRequests, 
      icon: CheckCircle, 
      color: 'text-purple-600', 
      bg: 'bg-purple-50' 
    },
    { 
      title: 'Units Available', 
      value: stats.totalUnits, 
      icon: Droplet, 
      color: 'text-emerald-600', 
      bg: 'bg-emerald-50' 
    }
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
        <p className="text-slate-500 font-medium animate-pulse">Syncing Admin Records...</p>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500 space-y-8">
      {/* 1. Header with Verification Alert */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">System Dashboard</h1>
          <p className="text-slate-500 text-sm">Real-time overview of BloodLink infrastructure</p>
        </div>
        
        {/* Verification Notification Action */}
        <button 
          onClick={() => navigate('/hospitals')}
          className="flex items-center gap-3 px-5 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md hover:border-red-200 transition-all group"
        >
          <div className="bg-red-50 p-2 rounded-lg text-red-600">
            <ShieldAlert size={20} />
          </div>
          <div className="text-left">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pending Verification</p>
            <p className="text-sm font-bold text-slate-700">Review {stats.pendingVerifications || 0} Facilities</p>
          </div>
          <ChevronRight size={18} className="text-slate-300 group-hover:text-red-400 group-hover:translate-x-1 transition-all" />
        </button>
      </div>

      {/* 2. Stat Cards Grid - */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cardData.map((stat, index) => (
          <StatsCard
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            color={stat.color}
            bg={stat.bg}
          />
        ))}
      </div>

      {/* 3. Analytics Visualization & Security Section - */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-bold text-slate-800">System Activity</h2>
            <span className="text-[10px] font-black px-2 py-1 bg-emerald-50 text-emerald-600 rounded-md uppercase tracking-wider">
              Live Monitoring
            </span>
          </div>
          <div className="h-64 flex flex-col items-center justify-center border-2 border-dashed border-slate-100 rounded-2xl bg-slate-50/50">
            <Activity className="text-slate-200 mb-4" size={48} />
            <p className="text-slate-400 font-semibold">Interaction Logs Processing</p>
            <p className="text-xs text-slate-300 mt-1">Monitoring donor-hospital requests</p>
          </div>
        </div>

        {/* Informational Card */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <ShieldAlert className="text-red-500 mb-6" size={32} />
            <h3 className="text-xl font-bold mb-3">Moderation Protocol</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Verify all hospital credentials before granting broadcast permissions. Verified status is required for data integrity.
            </p>
          </div>
          <div className="mt-8 relative z-10 pt-6 border-t border-slate-800">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <p className="text-xs font-bold text-slate-400 uppercase">Audit System Online</p>
            </div>
          </div>
          <div className="absolute -bottom-10 -right-10 h-40 w-40 bg-red-600/10 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;