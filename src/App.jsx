import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import SummaryCard from './components/SummaryCard';
import AnalyticsChart from './components/AnalyticsChart';
import ProjectsTable from './components/ProjectsTable';
import ActivitiesList from './components/ActivitiesList';
import TeamSection from './components/TeamSection';

import { FiDollarSign, FiUsers, FiFolder, FiCheckCircle } from 'react-icons/fi';

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  // Lift the active view state up to the parent component
  const [activeItem, setActiveItem] = useState('Dashboard');

  const stats = [
    { title: 'Total Revenue', value: '$48,259.50', change: '+12.5%', isPositive: true, icon: FiDollarSign, color: 'bg-blue-500' },
    { title: 'Total Users', value: '10,482', change: '+8.2%', isPositive: true, icon: FiUsers, color: 'bg-green-500' },
    { title: 'Active Projects', value: '24', change: '-2.4%', isPositive: false, icon: FiFolder, color: 'bg-purple-500' },
    { title: 'Pending Tasks', value: '7', change: '-10.5%', isPositive: true, icon: FiCheckCircle, color: 'bg-orange-500' },
  ];

  // Dynamic View Renderer Engine
  const renderContent = () => {
    switch (activeItem) {
      case 'Dashboard':
        return (
          <>
            {/* Metrics Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 w-full">
              {stats.map((stat, index) => (
                <SummaryCard key={index} {...stat} />
              ))}
            </div>

            {/* Performance Charts Layout */}
            <div className="w-full bg-white p-4 md:p-6 rounded-2xl border border-slate-100 shadow-sm block text-left">
              <AnalyticsChart />
            </div>

            {/* Two Column Table + Summary Data Block Split */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 w-full items-start">
              <div className="xl:col-span-2 bg-white p-4 md:p-6 rounded-2xl border border-slate-100 shadow-sm overflow-x-auto text-left w-full">
                <ProjectsTable />
              </div>
              <div className="space-y-6 w-full text-left">
                <div className="bg-white p-4 md:p-6 rounded-2xl border border-slate-100 shadow-sm block">
                  <ActivitiesList />
                </div>
                <div className="bg-white p-4 md:p-6 rounded-2xl border border-slate-100 shadow-sm block">
                  <TeamSection />
                </div>
              </div>
            </div>
          </>
        );

      case 'Analytics':
        return (
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm min-h-[400px]">
            <AnalyticsChart />
          </div>
        );

      case 'Projects':
        return (
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm overflow-x-auto">
            <ProjectsTable />
          </div>
        );

      case 'Team':
        return (
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm max-w-xl">
            <TeamSection />
          </div>
        );

      default:
        return (
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm text-center min-h-[300px] flex flex-col items-center justify-center">
            <h3 className="text-xl font-bold text-slate-900">{activeItem} Panel</h3>
            <p className="text-slate-400 text-sm mt-1">This specific interface module layout is currently under maintenance work.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen w-screen bg-neutral-400 font-sans text-slate-800 antialiased overflow-hidden">
      {/* Sidebar - Shared State down as props */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} activeItem={activeItem} setActiveItem={setActiveItem} />

      {/* Main Framework Content Container Layout */}
      <div className="flex flex-col flex-1 min-w-0 h-full overflow-y-auto">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="p-4 md:p-6 lg:p-8 space-y-6 w-full mx-auto max-w-[1600px] text-left">
          {/* Header Title Section Banner */}
          <div className="text-left w-full">
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl text-slate-900 block">{activeItem} View</h1>
            <p className="text-sm text-slate-500 mt-1 block">Managing platform instances and tracking metrics summaries workspace.</p>
          </div>

          {/* Conditional Layout Content Injection Hook */}
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
