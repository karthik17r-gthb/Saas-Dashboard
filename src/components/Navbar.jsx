import React from 'react';
import { FiMenu, FiSearch, FiBell } from 'react-icons/fi';

export default function Navbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-100 bg-white px-4 md:px-6 lg:px-8">
      {/* Left Search Side */}
      <div className="flex items-center gap-4 flex-1 max-w-md">
        <button onClick={onMenuClick} className="text-slate-500 hover:text-slate-700 lg:hidden">
          <FiMenu size={22} />
        </button>
        
        <div className="relative w-full hidden sm:block">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search dashboard..." 
            className="w-full rounded-xl bg-slate-200 border-0 py-2 pl-10 pr-4 text-sm text-slate-900 placeholder-gray-400 focus:bg-white focus:ring-2 focus:ring-blue-500 transition-colors"
          />
        </div>
      </div>

      {/* Right User Side */}
      <div className="flex items-center gap-4">
        {/* Notification Icon */}
        <button className="relative p-2 text-slate-500 hover:text-slate-700 rounded-xl hover:bg-slate-50">
          <FiBell size={20} />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
        </button>

        {/* User Identity Divider */}
        <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>

        {/* User Profile */}
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-slate-900 leading-none">Sharmistha Kaur</p>
            <span className="text-xs text-slate-400 font-medium">Project Manager</span>
          </div>
          <img 
            src="/public/ppimage.png" 
            alt="User profile" 
            className="h-9 w-9 rounded-xl object-cover ring-2 ring-slate-100"
          />
        </div>
      </div>
    </header>
  );
}
