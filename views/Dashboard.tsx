import React from 'react';
import { Card, PageTransition, AnimatedCounter, StatusIndicator } from '../components/Base';
import { ThingSpeakData } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, LogIn, LogOut, Activity, Radar, Signal, Info, Wifi } from 'lucide-react';

interface DashboardProps {
  data: ThingSpeakData | null;
  loading: boolean;
}

// Explicit Color Mapping to prevent Tailwind purging
const COLOR_MAP: Record<string, { bg: string, text: string, ring: string, iconBg: string, iconColor: string }> = {
  emerald: {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-400',
    ring: 'ring-emerald-500/20',
    iconBg: 'bg-emerald-500/20',
    iconColor: 'text-emerald-400'
  },
  cyan: {
    bg: 'bg-cyan-500/10',
    text: 'text-cyan-400',
    ring: 'ring-cyan-500/20',
    iconBg: 'bg-cyan-500/20',
    iconColor: 'text-cyan-400'
  },
  amber: {
    bg: 'bg-amber-500/10',
    text: 'text-amber-400',
    ring: 'ring-amber-500/20',
    iconBg: 'bg-amber-500/20',
    iconColor: 'text-amber-400'
  },
  teal: {
    bg: 'bg-teal-500/10',
    text: 'text-teal-400',
    ring: 'ring-teal-500/20',
    iconBg: 'bg-teal-500/20',
    iconColor: 'text-teal-400'
  },
  red: {
    bg: 'bg-red-500/10',
    text: 'text-red-400',
    ring: 'ring-red-500/20',
    iconBg: 'bg-red-500/20',
    iconColor: 'text-red-400'
  }
};

const Dashboard: React.FC<DashboardProps> = ({ data, loading }) => {
  const latestFeed = data?.feeds?.[data.feeds.length - 1] || null;

  // Helper to safely parse strings to numbers, defaulting to 0
  const val = (field: string | null | undefined) => parseInt(field || '0', 10);
  
  // Mapped Data
  const entryCount = val(latestFeed?.field1);
  const exitCount = val(latestFeed?.field2);
  const occupancy = val(latestFeed?.field3);
  const pirStatus = val(latestFeed?.field4); // 1 = Motion, 0 = No Motion
  const distance = val(latestFeed?.field5); // cm

  // Chart Data Formatting (Take last 20 feeds)
  const chartData = data?.feeds?.slice(-20).map(feed => ({
    time: new Date(feed.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    occupancy: parseInt(feed.field3 || '0', 10),
    distance: parseInt(feed.field5 || '0', 10)
  })) || [];

  const StatCard = ({ title, value, unit, icon, delay, colorType, active }: { title: string, value: number, unit?: string, icon: any, delay: number, colorType: string, active?: boolean }) => {
    const colors = COLOR_MAP[colorType] || COLOR_MAP['cyan'];
    
    return (
      <Card delay={delay} className={`relative overflow-hidden group border transition-all duration-300 ${active ? 'border-cyan-500/40 shadow-[0_0_20px_rgba(6,182,212,0.15)]' : 'border-white/10'}`} active={active}>
        <div className={`absolute -right-6 -bottom-6 opacity-[0.07] group-hover:opacity-10 transition-opacity rotate-12 ${colors.text}`}>
          {React.cloneElement(icon, { size: 120 })}
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
              <div className={`p-2.5 rounded-xl ${colors.iconBg} ${colors.iconColor} ring-1 inset ring-white/10 shadow-inner`}>
                {React.cloneElement(icon, { size: 20 })}
              </div>
              <h3 className="text-zinc-400 text-xs font-mono uppercase tracking-widest font-semibold">{title}</h3>
          </div>
          <div className="flex items-baseline gap-2">
              <div className="text-4xl md:text-5xl font-bold text-white font-mono tracking-tighter">
                  <AnimatedCounter value={value} />
              </div>
              {unit && <span className="text-sm text-zinc-500 font-mono mb-1">{unit}</span>}
          </div>
        </div>
      </Card>
    );
  };

  if (!data && !loading) {
    return (
        <div className="flex flex-col items-center justify-center h-[60vh] text-zinc-500 animate-fade-in">
            <div className="p-6 rounded-full bg-zinc-900/50 border border-zinc-800 mb-6">
              <Wifi size={48} className="text-zinc-700" />
            </div>
            <h3 className="text-xl font-mono font-bold text-zinc-300 mb-2">No Signal Detected</h3>
            <p className="text-sm text-zinc-500">Configure your Cloud Connection to visualize live stream.</p>
        </div>
    );
  }

  return (
    <PageTransition>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800/50 pb-6">
            <div>
                <h2 className="text-3xl font-bold font-mono text-white flex items-center gap-3">
                    <Activity className="text-cyan-400" size={28} />
                    LIVE MONITOR
                </h2>
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 mt-2 bg-zinc-900/50 w-fit px-3 py-1 rounded-full border border-zinc-800">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]"></span>
                    READING STREAM: <span className="text-cyan-400">{data?.channel?.name || 'UNKNOWN CHANNEL'}</span>
                </div>
            </div>
            
            <div className="flex items-center gap-4">
                <div className="px-4 py-2 rounded-lg bg-zinc-900/80 border border-zinc-700/50 text-xs font-mono text-zinc-400 flex items-center gap-2 shadow-sm">
                    LAST UPDATE: 
                    <span className="text-emerald-400 font-bold">{latestFeed ? new Date(latestFeed.created_at).toLocaleTimeString() : '--:--:--'}</span>
                </div>
            </div>
        </div>

        {/* Primary Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          <StatCard title="Total Entries" value={entryCount} icon={<LogIn />} delay={0} colorType="emerald" />
          <StatCard title="Total Exits" value={exitCount} icon={<LogOut />} delay={100} colorType="cyan" />
          
          <StatCard 
            title="Occupancy" 
            value={occupancy} 
            unit="PERS"
            icon={<Users />} 
            delay={200} 
            colorType={occupancy > 10 ? 'amber' : 'teal'} 
            active={true}
          />

          {/* PIR Status Card */}
          <Card delay={300} className={`lg:col-span-1 flex flex-col justify-between border-t-2 ${pirStatus === 1 ? 'border-t-red-500 bg-red-900/5' : 'border-t-zinc-700'}`}>
             <div className="flex items-center justify-between mb-2">
                 <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest font-semibold">PIR Motion</div>
                 <Radar size={18} className={pirStatus === 1 ? "text-red-500 animate-pulse drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]" : "text-zinc-700"} />
             </div>
             <div>
                 <div className={`text-2xl font-bold font-mono tracking-tight ${pirStatus === 1 ? "text-red-400 drop-shadow-sm" : "text-zinc-600"}`}>
                     {pirStatus === 1 ? "DETECTED" : "NO MOTION"}
                 </div>
                 <div className={`text-[10px] font-mono mt-1 ${pirStatus === 1 ? "text-red-500 animate-pulse" : "text-zinc-700"}`}>
                    {pirStatus === 1 ? "⚠️ ACTIVITY IN SENSOR ZONE" : "AREA CLEAR"}
                 </div>
             </div>
          </Card>
          
          {/* Ultrasonic Card */}
          <Card delay={400} className="flex flex-col justify-between">
             <div className="flex items-center justify-between mb-2">
                 <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest font-semibold">Proximity</div>
                 <Signal size={18} className="text-cyan-500" />
             </div>
             <div>
                 <div className="flex items-baseline gap-1">
                     <span className="text-3xl font-bold text-white font-mono">{distance}</span>
                     <span className="text-xs text-zinc-500 font-mono">cm</span>
                 </div>
                 {/* Progress Bar */}
                 <div className="w-full bg-zinc-800 h-1.5 rounded-full mt-3 overflow-hidden border border-white/5">
                     <div 
                        className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)] transition-all duration-700 ease-out" 
                        style={{ width: `${Math.min((distance / 200) * 100, 100)}%` }} // Assuming 200cm max for visualization
                     ></div>
                 </div>
             </div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Occupancy Timeline */}
          <Card className="lg:col-span-2 h-[400px]" delay={500}>
            <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="font-mono text-sm font-bold text-zinc-300 uppercase tracking-widest flex items-center gap-2">
                    <Activity size={16} className="text-cyan-500" />
                    Live Occupancy Trend
                  </h3>
                  <p className="text-xs text-zinc-600 mt-1 font-mono">Real-time population density over time</p>
                </div>
                <div className="flex gap-2">
                     <StatusIndicator status="pending" label="LIVE" />
                </div>
            </div>
            <ResponsiveContainer width="100%" height="80%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="gradOcc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} opacity={0.5} />
                <XAxis 
                    dataKey="time" 
                    stroke="#52525b" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false} 
                    dy={10}
                    fontFamily="Rajdhani"
                />
                <YAxis 
                    stroke="#52525b" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false} 
                    fontFamily="Rajdhani"
                />
                <Tooltip 
                    contentStyle={{ 
                        backgroundColor: 'rgba(24, 24, 27, 0.9)', 
                        borderColor: 'rgba(255,255,255,0.1)', 
                        backdropFilter: 'blur(4px)',
                        borderRadius: '8px', 
                        color: '#fff', 
                        fontFamily: 'Rajdhani' 
                    }}
                    itemStyle={{ color: '#22d3ee' }}
                    cursor={{ stroke: '#22d3ee', strokeWidth: 1, strokeDasharray: '4 4' }}
                    formatter={(value: any) => [value, 'People']}
                />
                <Area 
                    type="monotone" 
                    dataKey="occupancy" 
                    stroke="#22d3ee" 
                    strokeWidth={3} 
                    fillOpacity={1} 
                    fill="url(#gradOcc)" 
                    isAnimationActive={false} // Disable internal animation for smoother polling updates
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          {/* Distance / Proximity */}
          <Card className="h-[400px]" delay={600}>
            <div className="mb-8">
                <h3 className="font-mono text-sm font-bold text-zinc-300 uppercase tracking-widest flex items-center gap-2">
                    <Signal size={16} className="text-teal-500" />
                    Distance History
                </h3>
                <p className="text-xs text-zinc-600 mt-1 font-mono">Ultrasonic sensor history (cm)</p>
            </div>
            <ResponsiveContainer width="100%" height="80%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="gradDist" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} opacity={0.5} />
                <XAxis dataKey="time" hide />
                <YAxis 
                    stroke="#52525b" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false} 
                    reversed 
                    fontFamily="Rajdhani"
                />
                <Tooltip 
                    contentStyle={{ 
                        backgroundColor: 'rgba(24, 24, 27, 0.9)', 
                        borderColor: 'rgba(255,255,255,0.1)', 
                        backdropFilter: 'blur(4px)',
                        borderRadius: '8px', 
                        color: '#fff', 
                        fontFamily: 'Rajdhani' 
                    }}
                    itemStyle={{ color: '#14b8a6' }}
                    cursor={{ stroke: '#14b8a6', strokeWidth: 1 }}
                    formatter={(value: any) => [value, 'cm']}
                />
                <Area 
                    type="step" 
                    dataKey="distance" 
                    stroke="#14b8a6" 
                    strokeWidth={3} 
                    fillOpacity={1} 
                    fill="url(#gradDist)" 
                    isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </div>
      </div>
    </PageTransition>
  );
};

export default Dashboard;