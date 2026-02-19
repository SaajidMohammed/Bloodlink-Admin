import React from 'react';
import { CheckCircle, XCircle, ShieldCheck, Mail, MapPin } from 'lucide-react';

const HospitalTable = ({ hospitals, onToggleVerify }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-700">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-50 border-b border-slate-100">
          <tr>
            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Hospital Details</th>
            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Location</th>
            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
            <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {hospitals.map((hospital) => (
            <tr key={hospital.hospital_id} className="hover:bg-slate-50/50 transition-colors group">
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="font-bold text-slate-800 group-hover:text-red-600 transition-colors">
                    {hospital.hospital_name}
                  </span>
                  <div className="flex items-center gap-1.5 text-slate-400 text-xs mt-1">
                    <Mail size={12} />
                    <span>{hospital.email}</span>
                  </div>
                </div>
              </td>
              
              <td className="px-6 py-4">
                <div className="flex items-center gap-1.5 text-slate-600 text-sm font-medium">
                  <MapPin size={14} className="text-slate-300" />
                  {hospital.city}
                </div>
              </td>
              
              <td className="px-6 py-4">
                <div className="flex items-center">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tight ${
                    hospital.is_verified 
                      ? 'bg-green-50 text-green-600' 
                      : 'bg-amber-50 text-amber-600'
                  }`}>
                    {hospital.is_verified ? (
                      <><ShieldCheck size={12} /> Verified</>
                    ) : (
                      'Pending Review'
                    )}
                  </span>
                </div>
              </td>
              
              <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => onToggleVerify(hospital.hospital_id, hospital.is_verified)}
                    className={`p-2 rounded-xl transition-all active:scale-95 ${
                      hospital.is_verified 
                        ? 'text-amber-500 bg-amber-50 hover:bg-amber-100' 
                        : 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100'
                    }`}
                    title={hospital.is_verified ? "Unverify Facility" : "Approve Facility"}
                  >
                    {hospital.is_verified ? (
                      <XCircle size={20} strokeWidth={2.5} />
                    ) : (
                      <CheckCircle size={20} strokeWidth={2.5} />
                    )}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default HospitalTable;