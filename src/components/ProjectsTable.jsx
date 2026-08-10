import React from 'react';
import { FiMoreVertical } from 'react-icons/fi';

export default function ProjectsTable() {
  const projects = [
    { name: 'Acme Mobile App', client: 'Acme Corp', status: 'In Progress', progress: 65, date: 'Aug 24, 2026', color: 'bg-blue-100 text-blue-700' },
    { name: 'SaaS Design System', client: 'Framer Studio', status: 'Completed', progress: 100, date: 'Aug 18, 2026', color: 'bg-green-100 text-green-700' },
    { name: 'E-Commerce Platform', client: 'Shopify Partner', status: 'Pending', progress: 12, date: 'Sep 02, 2026', color: 'bg-orange-100 text-orange-700' },
    { name: 'Marketing Website v2', client: 'Stripe Inc', status: 'In Progress', progress: 40, date: 'Aug 30, 2026', color: 'bg-blue-100 text-blue-700' },
  ];

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-slate-900">Recent Projects</h3>
        <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">View All</button>
      </div>

      <table className="w-full border-collapse text-left min-w-[500px]">
        <thead>
          <tr className="border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            <th className="pb-3 font-medium">Project Name</th>
            <th className="pb-3 font-medium">Client</th>
            <th className="pb-3 font-medium">Status</th>
            <th className="pb-3 font-medium">Progress</th>
            <th className="pb-3 font-medium">Due Date</th>
            <th className="pb-3 font-medium text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50 text-sm font-medium text-slate-700">
          {projects.map((proj, i) => (
            <tr key={i} className="hover:bg-slate-50/50 transition-colors">
              <td className="py-3.5 font-semibold text-slate-900">{proj.name}</td>
              <td className="py-3.5 text-slate-500">{proj.client}</td>
              <td className="py-3.5">
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold tracking-wide ${proj.color}`}>
                  {proj.status}
                </span>
              </td>
              <td className="py-3.5 w-1/5">
                <div className="flex items-center gap-2">
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div style={{ width: `${proj.progress}%` }} className="bg-blue-600 h-full rounded-full" />
                  </div>
                  <span className="text-xs text-slate-500 font-semibold">{proj.progress}%</span>
                </div>
              </td>
              <td className="py-3.5 text-slate-500">{proj.date}</td>
              <td className="py-3.5 text-right">
                <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100">
                  <FiMoreVertical size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
