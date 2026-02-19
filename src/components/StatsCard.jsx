import React from 'react';

/**
 * StatsCard Component
 * @param {string} title - The label for the statistic (e.g., "Total Donors")
 * @param {number|string} value - The numerical data to display
 * @param {React.ElementType} icon - The Lucide icon component to render
 * @param {string} color - Tailwind text color class (e.g., "text-red-600")
 * @param {string} bg - Tailwind background color class (e.g., "bg-red-50")
 */
const StatsCard = ({ title, value, icon: Icon, color, bg }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4 transition-transform hover:scale-[1.02] duration-200">
      {/* Icon Container */}
      <div className={`p-4 rounded-xl ${bg} ${color}`}>
        <Icon size={24} strokeWidth={2.5} />
      </div>

      {/* Content Container */}
      <div className="flex-1">
        <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">
          {title}
        </p>
        <div className="flex items-baseline space-x-2">
          <h3 className="text-2xl font-bold text-slate-900">
            {value.toLocaleString()}
          </h3>
          {/* Optional: Add a subtle trend indicator if needed in the future */}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;