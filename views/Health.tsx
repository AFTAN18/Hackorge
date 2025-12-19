import React from 'react';
import { PageTransition, Card } from '../components/Base';
import { ThingSpeakData } from '../types';
import { Server, Wifi, Activity, Cpu, CheckCircle2, AlertTriangle, XCircle, Clock } from 'lucide-react';
import { OFFLINE_THRESHOLD_MS } from '../constants';

interface HealthProps {
  data: ThingSpeakData | null;
}

const Health: React.FC<HealthProps> = ({ data }) => {
  const lastUpdate = data?.channel?.updated_at ? new Date(data.channel.updated_at).getTime() : 0;
  const now = Date.now();
  const timeSinceUpdate = now - lastUpdate;
  
  const isOnline = lastUpdate > 0 && timeSinceUpdate < OFFLINE_THRESHOLD_MS;
  const statusColor = isOnline ? 'emerald' : 'red';

  const HealthCard = ({ icon, label, status, value }: any) => (
    <Card className={`border-l-4 ${status === 'ok' ? 'border-l-emerald-500' : 'border-l-red-500'}`}>
        <div className="flex justify-between items-start">
            <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-zinc-800 ${status === 'ok' ? 'text-emerald-400' : 'text-red-400'}`}>
                    {icon}
                </div>
                <div>
                    <div className="text-xs font-mono text-zinc-500 uppercase">{label}</div>
                    <div className="font-bold text-white">{value}</div>
                </div>
            </div>
            {status === 'ok' ? <CheckCircle2 size={18} className="text-emerald-500" /> : <AlertTriangle size={18} className="text-red-500" />}
        </div>
    </Card>
  );

  return (
    <PageTransition>
      <div className="space-y-8">
        <div>
            <h2 className="text-2xl font-bold font-mono">System Diagnostics</h2>
            <p className="text-zinc-500">Hardware connectivity and latency metrics</p>
        </div>

        {/* Main Status Hero */}
        <Card className={`bg-gradient-to-r from-${statusColor}-900/10 to-transparent border-${statusColor}-500/20`}>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                    <div className="relative">
                        <div className={`w-24 h-24 rounded-full border-4 border-${statusColor}-500/20 flex items-center justify-center animate-pulse-glow`}>
                             <Activity size={40} className={`text-${statusColor}-500`} />
                        </div>
                        {isOnline && <div className="absolute top-1 right-1 w-6 h-6 bg-emerald-500 rounded-full border-4 border-[#18181b] animate-ping"></div>}
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-1">
                            {isOnline ? "SYSTEM ONLINE" : "SYSTEM OFFLINE"}
                        </h3>
                        <p className="text-zinc-400 text-sm">
                            {isOnline 
                                ? "ESP32 Controller is transmitting data normally." 
                                : "Connection lost. Please check ESP32 power and WiFi."}
                        </p>
                    </div>
                </div>
                
                <div className="text-right bg-black/20 p-4 rounded-xl border border-white/5">
                    <div className="text-xs text-zinc-500 font-mono uppercase mb-1">Last Heartbeat</div>
                    <div className="text-xl font-mono text-white">
                        {lastUpdate > 0 ? new Date(lastUpdate).toLocaleTimeString() : "NEVER"}
                    </div>
                    <div className={`text-xs font-mono mt-1 ${isOnline ? 'text-emerald-500' : 'text-red-500'}`}>
                        {lastUpdate > 0 ? `${Math.floor(timeSinceUpdate / 1000)}s ago` : "N/A"}
                    </div>
                </div>
            </div>
        </Card>

        {/* Sub Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <HealthCard 
                icon={<Wifi size={20} />} 
                label="ThingSpeak Cloud" 
                status={isOnline ? "ok" : "err"} 
                value={isOnline ? "Connected" : "Unreachable"} 
            />
            <HealthCard 
                icon={<Cpu size={20} />} 
                label="Sensor Array" 
                status={isOnline ? "ok" : "err"} 
                value={isOnline ? "Active" : "No Signal"} 
            />
            <HealthCard 
                icon={<Server size={20} />} 
                label="Latency" 
                status={timeSinceUpdate < 5000 ? "ok" : "err"} 
                value={timeSinceUpdate < 1000 ? "< 1s" : `${(timeSinceUpdate/1000).toFixed(1)}s`} 
            />
        </div>

        {/* Animated Visualizer */}
        <div className="border border-zinc-800 rounded-xl p-6 bg-black/40">
             <div className="flex items-center justify-between mb-4">
                 <h4 className="font-mono text-sm text-zinc-400 uppercase">Data Transmission Visualization</h4>
                 <div className="flex gap-1">
                     <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                     <span className="w-1.5 h-1.5 bg-zinc-700 rounded-full"></span>
                 </div>
             </div>
             <div className="flex gap-2 h-16 items-end">
                 {Array.from({length: 32}).map((_, i) => (
                     <div 
                        key={i} 
                        className={`flex-1 rounded-t-sm transition-all duration-300 ${isOnline ? 'bg-cyan-500/50' : 'bg-zinc-800'}`}
                        style={{ 
                            height: isOnline ? `${Math.random() * 100}%` : '5%',
                            animation: isOnline ? `pulse 1.5s infinite ${i * 0.05}s` : 'none'
                        }}
                     ></div>
                 ))}
             </div>
        </div>

      </div>
    </PageTransition>
  );
};

export default Health;
