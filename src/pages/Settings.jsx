import React from 'react';
import { Settings as SettingsIcon, Bell, Shield, Database, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const Settings = () => {
  const handleSave = () => {
    toast.success('System settings updated'); 
  };

  return (
    <div className="max-w-4xl space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <SettingsIcon className="text-red-600" />
          System Settings
        </h2> 
        <p className="text-slate-500">Configure global platform rules and security.</p>
      </header>

      <div className="grid gap-6">
        {/* Verification Settings */}
        <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Shield size={24} /></div>
            <div>
              <h3 className="font-bold text-slate-800">Hospital Verification</h3>
              <p className="text-sm text-slate-500">Control how new hospitals join the platform.</p>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
            <span>Require Admin approval for all new hospitals</span> 
            <input type="checkbox" defaultChecked className="w-5 h-5 accent-red-600" />
          </div>
        </section>

        {/* Database & Audit */}
        <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><Database size={24} /></div>
            <div>
              <h3 className="font-bold text-slate-800">Data & Auditing</h3>
              <p className="text-sm text-slate-500">Manage donor deletion and archive policies.</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-slate-100 rounded-xl">
              <div>
                <p className="font-medium">Soft Delete Retention</p>
                <p className="text-xs text-slate-400">Time to keep data in deleted_donors table before purge.</p> [cite: 131, 132]
              </div>
              <select className="bg-white border rounded-lg p-2 text-sm outline-none">
                <option>30 Days</option>
                <option>90 Days</option>
                <option>Indefinite</option>
              </select>
            </div>
          </div>
        </section>

        <button 
          onClick={handleSave}
          className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all self-start"
        >
          Save Configuration
        </button>
      </div>
    </div>
  );
};

export default Settings;