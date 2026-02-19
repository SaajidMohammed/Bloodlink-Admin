import React, { useEffect, useState } from 'react';
import { getAllHospitals, verifyHospital, unverifyHospital } from '../api/adminApi';
import HospitalTable from '../components/HospitalTable';
import { Building2, Search, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

const Hospitals = () => {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchHospitals = async () => {
    setLoading(true);
    try {
      // Fetches all registered hospitals with their latest verification status
      const { data } = await getAllHospitals();
      setHospitals(data);
    } catch (error) {
      toast.error('Failed to load hospitals list');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Toggles the verification status of a hospital.
   * Calls either verifyHospital or unverifyHospital based on current state.
   */
  const handleToggleVerification = async (hospitalId, isCurrentlyVerified) => {
    const toastId = toast.loading(isCurrentlyVerified ? 'Unverifying...' : 'Verifying...');
    try {
      if (isCurrentlyVerified) {
        // Logic to set is_verified to FALSE in PostgreSQL
        await unverifyHospital({ hospitalId });
        toast.success('Hospital status set to Pending', { id: toastId });
      } else {
        // Logic to set is_verified to TRUE in PostgreSQL
        await verifyHospital({ hospitalId });
        toast.success('Hospital Verified successfully', { id: toastId });
      }
      
      // Refresh the list to ensure the UI matches the Database source of truth
      await fetchHospitals();
    } catch (error) {
      toast.error('Failed to update verification status', { id: toastId });
    }
  };

  useEffect(() => {
    fetchHospitals();
  }, []);

  const filteredHospitals = hospitals.filter(hospital =>
    hospital.hospital_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hospital.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Building2 className="text-red-600" size={28} />
            Hospital Management
          </h2>
          <p className="text-slate-500 text-sm">Monitor system-wide facility verification and activity.</p>
        </div>
        
        <button 
          onClick={fetchHospitals}
          disabled={loading}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-all shadow-sm disabled:opacity-50"
        >
          <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
          Sync Records
        </button>
      </header>

      <div className="relative group">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-red-500 transition-colors" size={20} />
        <input
          type="text"
          placeholder="Search by hospital name or city..."
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all shadow-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl p-12 border border-slate-100 flex flex-col items-center justify-center space-y-4">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-red-600"></div>
          <p className="text-slate-500 font-medium">Updating facility registry...</p>
        </div>
      ) : (
        <HospitalTable 
          hospitals={filteredHospitals} 
          onToggleVerify={handleToggleVerification} 
        />
      )}

      {!loading && filteredHospitals.length === 0 && (
        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
          <Building2 className="mx-auto text-slate-200 mb-4" size={48} />
          <p className="text-slate-500 font-medium">No facility records match your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default Hospitals;