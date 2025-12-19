import React, { useState, useEffect } from 'react';
import { ViewState, ThingSpeakData, AppConfig } from './types';
import { DEFAULT_CONFIG, POLLING_INTERVAL } from './constants';
import { fetchThingSpeakData } from './services/thingSpeak';
import Landing from './views/Landing';
import Dashboard from './views/Dashboard';
import ActivityView from './views/Logs';
import Connection from './views/Enrollment';
import Health from './views/Health';
import { LayoutDashboard, Radio, Settings, Activity, LogOut, Menu } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.LANDING);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // App State
  const [config, setConfig] = useState<AppConfig>(() => {
    const saved = localStorage.getItem('sentinel_config');
    return saved ? JSON.parse(saved) : DEFAULT_CONFIG;
  });
  
  const [tsData, setTsData] = useState<ThingSpeakData | null>(null);
  const [loading, setLoading] = useState(false);

  // Polling Effect
  useEffect(() => {
    if (!config.channelId || !config.readApiKey) return;

    const poll = async () => {
      // Only set loading on first fetch to avoid flicker
      if (!tsData) setLoading(true);
      
      const data = await fetchThingSpeakData(config.channelId, config.readApiKey);
      if (data) setTsData(data);
      
      setLoading(false);
    };

    poll(); // Initial fetch
    const interval = setInterval(poll, POLLING_INTERVAL);
    return () => clearInterval(interval);
  }, [config, tsData]);

  const handleConfigSave = (newConfig: AppConfig) => {
    setConfig(newConfig);
    localStorage.setItem('sentinel_config', JSON.stringify(newConfig));
  };

  const navItems = [
    { id: ViewState.DASHBOARD, label: 'Live Monitor', icon: <LayoutDashboard size={20} /> },
    { id: ViewState.ACTIVITY, label: 'Activity Feed', icon: <Radio size={20} /> },
    { id: ViewState.HEALTH, label: 'System Health', icon: <Activity size={20} /> },
    { id: ViewState.CONNECTION, label: 'Connection', icon: <Settings size={20} /> },
  ];

  const handleNav = (view: ViewState) => {
    setCurrentView(view);
    setIsSidebarOpen(false);
  };

  // If not configured, force connection screen (unless on Landing)
  const isConfigured = !!config.channelId && !!config.readApiKey;

  if (currentView === ViewState.LANDING) {
    return <Landing onNavigate={(v) => setCurrentView(isConfigured ? v : ViewState.CONNECTION)} />;
  }

  return (
    <div className="min-h-screen bg-background text-zinc-100 flex overflow-hidden font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 md:hidden animate-fade-in" onClick={() => setIsSidebarOpen(false)}></div>
      )}

      {/* Sidebar Navigation */}
      <aside className={`
        fixed md:relative z-50 h-screen w-64 bg-surface border-r border-zinc-800 flex flex-col transition-transform duration-300 ease-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 flex items-center gap-3 border-b border-zinc-800/50">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-600 to-teal-600 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <span className="font-mono font-bold text-white text-lg">S</span>
          </div>
          <span className="font-mono font-bold text-xl tracking-tight text-white">SENTINEL<span className="text-cyan-500">.AI</span></span>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden
                ${currentView === item.id 
                  ? 'bg-gradient-to-r from-cyan-900/20 to-teal-900/20 text-cyan-400 border border-cyan-500/20 shadow-[0_0_20px_rgba(6,182,212,0.1)]' 
                  : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-white'}
              `}
            >
              {currentView === item.id && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-500 rounded-full"></div>
              )}
              <div className={`${currentView === item.id ? 'animate-pulse' : ''}`}>{item.icon}</div>
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-zinc-800/50">
          <button 
            onClick={() => setCurrentView(ViewState.LANDING)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-500 hover:bg-red-500/10 hover:text-red-400 transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium text-sm">Exit Monitor</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Top Mobile Bar */}
        <header className="md:hidden h-16 border-b border-zinc-800 flex items-center justify-between px-4 bg-surface/80 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-2">
             <span className="font-mono font-bold text-lg">SENTINEL</span>
          </div>
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-zinc-400 hover:text-white">
            <Menu size={24} />
          </button>
        </header>

        {/* Content Scroll Area */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-8 relative">
           {/* Abstract Background Blurs for Content Area */}
           <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none -z-10 translate-x-1/2 -translate-y-1/2"></div>
           
           <div className="max-w-7xl mx-auto pb-12">
             {currentView === ViewState.DASHBOARD && <Dashboard data={tsData} loading={loading} />}
             {currentView === ViewState.ACTIVITY && <ActivityView data={tsData} />}
             {currentView === ViewState.HEALTH && <Health data={tsData} />}
             {currentView === ViewState.CONNECTION && <Connection config={config} onSave={handleConfigSave} />}
           </div>
        </div>
      </main>
    </div>
  );
};

export default App;
