import React from 'react';
import { FiHome, FiBarChart2, FiLayers, FiUsers, FiCheckSquare, FiMessageSquare, FiSettings, FiLogOut, FiX } from 'react-icons/fi';

export default function Sidebar({ isOpen, setIsOpen, activeItem, setActiveItem }) {
  const menuItems = [
    { name: 'Dashboard', icon: FiHome },
    { name: 'Analytics', icon: FiBarChart2 },
    { name: 'Projects', icon: FiLayers },
    { name: 'Team', icon: FiUsers },
    { name: 'Tasks', icon: FiCheckSquare },
    { name: 'Messages', icon: FiMessageSquare },
    { name: 'Settings', icon: FiSettings },
  ];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Containment Structure */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 flex flex-col w-64 bg-slate-900 text-slate-400 p-5 transform transition-transform duration-300 ease-in-out shrink-0
        lg:static lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Sidebar Brand Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-purple-800 flex items-center justify-center text-white font-bold text-lg">C</div>
            <span className="text-xl font-bold text-white tracking-tight">Canvas</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="lg:hidden text-slate-400 hover:text-white transition-colors">
            <FiX size={20} />
          </button>
        </div>

        {/* Dynamic Navigation Row Options Array */}
        <nav className="flex-1 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.name;
            return (
              <button
                key={item.name}
                onClick={() => {
                  setActiveItem(item.name); // Updates parent view layout block element
                  setIsOpen(false);         // Close overlay on smaller target panels automatically
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 group cursor-pointer
                  ${isActive 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' 
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'
                  }
                `}
              >
                <Icon 
                  size={18} 
                  className={`transition-colors duration-150 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`} 
                />
                {item.name}
              </button>
            );
          })}
        </nav>

        {/* Footer Base Panels */}
        <div className="border-t border-slate-800/80 pt-4 mt-4">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-900/10 hover:text-red-400 transition-all duration-150 cursor-pointer">
            <FiLogOut size={18} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
