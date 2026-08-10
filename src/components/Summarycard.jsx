import React from 'react';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

export default function SummaryCard({ title, value, change, isPositive, icon: Icon, color }) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
      <div className="space-y-2">
        <span className="text-sm font-medium text-slate-400">{title}</span>
        <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{value}</h3>
        
        {/* Trend Indicator Fragment */}
        <div className="flex items-center gap-1.5 text-xs font-semibold">
          <span className={`flex items-center gap-0.5 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {isPositive ? <FiTrendingUp size={14} /> : <FiTrendingDown size={14} />}
            {change}
          </span>
          <span className="text-slate-400 font-normal">from last month</span>
        </div>
      </div>

      {/* Decorative Icon Container */}
      <div className={`h-12 w-12 rounded-2xl flex items-center justify-center text-white ${color}`}>
        <Icon size={22} />
      </div>
    </div>
  );
}
