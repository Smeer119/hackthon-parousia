"use client";

import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Table, GitCommitHorizontal, BarChart2, Zap, Moon, Sun } from 'lucide-react';
import DashboardTab from './components/DashboardTab';
import DataExplorerTab from './components/DataExplorerTab';
import PipelineTab from './components/PipelineTab';
import ModelCompTab from './components/ModelCompTab';
import LivePredictorTab from './components/LivePredictorTab';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [metricsData, setMetricsData] = useState<any>(null);

  useEffect(() => {
    // Check local storage for theme
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') setIsDarkMode(true);

    // Fetch backend data
    fetch('http://localhost:8000/api/metrics')
      .then(res => res.json())
      .then(data => setMetricsData(data))
      .catch(err => console.error("Failed to fetch metrics", err));
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'explorer', label: 'Data Explorer', icon: <Table size={18} /> },
    { id: 'pipeline', label: 'Pipeline', icon: <GitCommitHorizontal size={18} /> },
    { id: 'models', label: 'Model Comparison', icon: <BarChart2 size={18} /> },
    { id: 'predictor', label: 'Live Predictor', icon: <Zap size={18} /> }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Header */}
      <header className={`sticky top-0 z-50 border-b ${isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/80 border-slate-200'} backdrop-blur-md`}>
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-lg">T</div>
            <h1 className="font-bold text-xl tracking-tight hidden sm:block">Titanic ML Predictor</h1>
          </div>

          <nav className="flex-1 flex justify-center mx-4">
            <div className="flex space-x-1 sm:space-x-2">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-1 sm:space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap
                    ${activeTab === tab.id
                      ? (isDarkMode ? 'bg-slate-800 text-blue-400' : 'bg-blue-50 text-blue-700')
                      : (isDarkMode ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100')
                    }`}
                >
                  {tab.icon}
                  <span className="hidden md:block">{tab.label}</span>
                </button>
              ))}
            </div>
          </nav>

          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {!metricsData ? (
          <div className="flex items-center justify-center h-64">
            <div className={`animate-spin rounded-full h-12 w-12 border-b-2 ${isDarkMode ? 'border-blue-400' : 'border-blue-600'}`}></div>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {activeTab === 'dashboard' && <DashboardTab data={metricsData} isDark={isDarkMode} />}
            {activeTab === 'explorer' && <DataExplorerTab isDark={isDarkMode} />}
            {activeTab === 'pipeline' && <PipelineTab isDark={isDarkMode} />}
            {activeTab === 'models' && <ModelCompTab data={metricsData} isDark={isDarkMode} />}
            {activeTab === 'predictor' && <LivePredictorTab isDark={isDarkMode} />}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className={`border-t py-8 mt-12 ${isDarkMode ? 'border-slate-800 text-slate-500' : 'border-slate-200 text-slate-500'}`}>
        <div className="container mx-auto px-4 text-center text-sm">
          <p>Titanic ML Predictor &middot; PRD v1.0 &middot; Night Assignment 2025 &middot; Build something memorable</p>
        </div>
      </footer>
    </div>
  );
}
