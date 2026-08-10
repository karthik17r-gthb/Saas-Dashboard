import React from 'react';
import { FiUserPlus, FiCheck, FiFileText, FiCreditCard } from 'react-icons/fi';

export default function ActivitiesList() {
  const activities = [
    { text: 'New user registered', time: '2 mins ago', icon: FiUserPlus, color: 'bg-blue-50 text-blue-600' },
    { text: 'Project completed', time: '1 hour ago', icon: FiCheck, color: 'bg-green-50 text-green-600' },
    { text: 'Task assigned to Team A', time: '4 hours ago', icon: FiFileText, color: 'bg-purple-50 text-purple-600' },
    { text: 'Payment received ($1,200)', time: '1 day ago', icon: FiCreditCard, color: 'bg-emerald-50 text-emerald-600' },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-slate-900">Recent Activities</h3>
      <div className="space-y-4">
        {activities.map((act, i) => {
          const Icon = act.icon;
          return (
            <div key={i} className="flex items-start gap-3">
              <div className={`p-2 rounded-xl shrink-0 ${act.color}`}>
                <Icon size={16} />
              </div>
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-slate-800 leading-none">{act.text}</p>
                <span className="text-xs text-slate-400 font-medium">{act.time}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
