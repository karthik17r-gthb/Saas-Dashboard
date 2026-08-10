import React from 'react';

export default function AnalyticsChart() {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Revenue & Analytics Overview</h3>
          <p className="text-xs text-slate-400">Monthly statistics overview of platform performance.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <span className="h-2 w-2 rounded-full bg-blue-600"></span> Current Year
          </span>
          <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <span className="h-2 w-2 rounded-full bg-slate-300"></span> Previous Year
          </span>
        </div>
      </div>

      {/* Structured Visual Placeholder for Charts */}
      <div className="h-64 w-full bg-slate-50 rounded-xl flex items-end justify-between p-4 gap-2 md:gap-4">
        {[40, 55, 45, 60, 75, 90, 65, 85, 95, 100, 80, 95].map((val, idx) => (
          <div key={idx} className="w-full flex flex-col items-center gap-2 group">
            {/* Visual Bar representation */}
            <div className="w-full bg-slate-200 group-hover:bg-blue-100 rounded-t-md transition-colors relative flex items-end h-48">
              <div 
                style={{ height: `${val}%` }} 
                className="w-full bg-blue-600 rounded-t-md transition-all duration-500 relative group-hover:bg-blue-500"
              >
                {/* Tooltip on Hover */}
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] py-1 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 font-bold">
                  ${val}k
                </span>
              </div>
            </div>
            <span className="text-[10px] font-semibold text-slate-400 uppercase">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][idx]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
