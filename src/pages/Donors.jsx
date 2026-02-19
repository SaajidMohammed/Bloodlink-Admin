import React, { useEffect, useState } from 'react';
import { getAllDonors } from '../api/adminApi';
import { Users, Search, Droplet, Phone, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';

const Donors = () => {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchDonors = async () => {
    setLoading(true);
    try {
      // Fetches all donors and their profile data 
      const { data } = await getAllDonors();
      setDonors(data);
    } catch (error) {
      toast.error('Failed to load donors list');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonors();
  }, []);

  // Filter by name, blood group, or location 
  const filteredDonors = donors.filter(donor =>
    donor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    donor.blood_group.toLowerCase().includes(searchTerm.toLowerCase()) ||
    donor.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-red-600"></div>
      <p className="text-slate-500">Loading donor database...</p>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Users className="text-red-600" />
            Donor Directory
          </h2>
          <p className="text-slate-500 text-sm">View and manage all registered blood donors.</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input
          type="text"
          placeholder="Search by name, blood group (e.g. A+), or city..."
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all shadow-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Donor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDonors.map((donor) => (
          <div key={donor.donor_id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:border-red-600 transition-colors group">
            <div className="flex justify-between items-start mb-4">
              <div className="h-12 w-12 bg-red-50 rounded-full flex items-center justify-center text-red-600 font-bold text-lg group-hover:bg-red-600 group-hover:text-white transition-colors">
                {donor.name.charAt(0)}
              </div>
              <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-lg flex items-center gap-1">
                <Droplet size={12} fill="currentColor" />
                {donor.blood_group}
              </span>
            </div>

            <h3 className="text-lg font-bold text-slate-800 mb-1">{donor.name}</h3>
            <p className="text-slate-400 text-xs mb-4">Member since {new Date(donor.created_at).toLocaleDateString()}</p>

            <div className="space-y-2">
              <div className="flex items-center gap-3 text-slate-600 text-sm">
                <Phone size={16} className="text-slate-400" />
                <span>{donor.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600 text-sm">
                <MapPin size={16} className="text-slate-400" />
                <span>{donor.location}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredDonors.length === 0 && (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-200">
          <Users className="mx-auto text-slate-200 mb-4" size={48} />
          <p className="text-slate-400 font-medium">No donors found matching your search.</p>
        </div>
      )}
    </div>
  );
};

export default Donors;