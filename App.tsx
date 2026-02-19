import React, { useState } from 'react';
import OnboardingForm from './components/OnboardingForm';
import ArchitectureGuide from './components/ArchitectureGuide';
import { TabView } from './types';
import { Code, PlayCircle } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabView>('prototype');

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Top Navigation Bar */}
      <nav className="bg-slate-900 text-white shadow-lg z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-500 p-1.5 rounded-lg">
                <PlayCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-bold text-lg tracking-tight">Power Architect</span>
                <span className="text-xs text-gray-400 block -mt-1">VetClinic IT Solutions</span>
              </div>
            </div>
            
            <div className="flex space-x-1 bg-slate-800 p-1 rounded-lg">
              <button
                onClick={() => setActiveTab('prototype')}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200
                  ${activeTab === 'prototype' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-gray-300 hover:text-white hover:bg-slate-700'}`}
              >
                <PlayCircle className="w-4 h-4" />
                Prototipo App
              </button>
              <button
                onClick={() => setActiveTab('guide')}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200
                  ${activeTab === 'guide' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-gray-300 hover:text-white hover:bg-slate-700'}`}
              >
                <Code className="w-4 h-4" />
                Guía Técnica
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden relative">
        <div className="absolute inset-0 max-w-7xl mx-auto p-4 md:p-6">
          {activeTab === 'prototype' ? (
            <div className="h-full animate-in fade-in slide-in-from-bottom-2 duration-300">
              <OnboardingForm />
            </div>
          ) : (
            <div className="h-full animate-in fade-in slide-in-from-bottom-2 duration-300">
              <ArchitectureGuide />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;