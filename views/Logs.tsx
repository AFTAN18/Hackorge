import React from 'react';
import { PageTransition, Card } from '../components/Base';
import { ThingSpeakData, ThingSpeakFeed } from '../types';
import { Clock, ArrowUpRight, ArrowDownLeft, Activity, User, Scan } from 'lucide-react';

interface ActivityProps {
  data: ThingSpeakData | null;
}

const ActivityView: React.FC<ActivityProps> = ({ data }) => {
  const feeds = data?.feeds ? [...data.feeds].reverse() : [];

  const getEventDetails = (feed: ThingSpeakFeed, prevFeed: ThingSpeakFeed | null) => {
    const entryChange = prevFeed ? parseInt(feed.field1 || '0') - parseInt(prevFeed.field1 || '0') : 0;
    const exitChange = prevFeed ? parseInt(feed.field2 || '0') - parseInt(prevFeed.field2 || '0') : 0;
    const isMotion = parseInt(feed.field4 || '0') === 1;

    let type = 'HEARTBEAT';
    let label = 'Routine Data Log';
    let icon = <Activity size={16} />;
    let color = 'text-zinc-500';

    if (entryChange > 0) {
        type = 'ENTRY';
        label = `Entry Detected (Total: ${feed.field1})`;
        icon = <ArrowUpRight size={16} />;
        color = 'text-emerald-400';
    } else if (exitChange > 0) {
        type = 'EXIT';
        label = `Exit Detected (Total: ${feed.field2})`;
        icon = <ArrowDownLeft size={16} />;
        color = 'text-amber-400';
    } else if (isMotion) {
        type = 'MOTION';
        label = 'Motion Triggered (PIR)';
        icon = <Scan size={16} />;
        color = 'text-red-400';
    }

    return { type, label, icon, color };
  };

  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
            <div>
                <h2 className="text-2xl font-bold font-mono">Activity Stream</h2>
                <p className="text-zinc-500">Live feed of raw sensor events</p>
            </div>
            <div className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-mono text-cyan-500 animate-pulse">
                RECEIVING LIVE DATA...
            </div>
        </div>

        <div className="space-y-0 relative">
            {/* Timeline Line */}
            <div className="absolute left-6 top-4 bottom-4 w-px bg-zinc-800 z-0"></div>

            {feeds.map((feed, index) => {
                const details = getEventDetails(feed, feeds[index + 1] || null);
                
                return (
                    <div key={feed.entry_id} className="relative z-10 pl-14 py-2 group">
                        {/* Timeline Dot */}
                        <div className={`absolute left-[21px] top-5 w-2.5 h-2.5 rounded-full border-2 border-[#09090b] ${details.type === 'HEARTBEAT' ? 'bg-zinc-700' : details.color.replace('text-', 'bg-')}`}></div>
                        
                        <div className="bg-zinc-900/40 border border-zinc-800/50 hover:bg-zinc-900/80 hover:border-zinc-700 p-4 rounded-xl transition-all duration-300 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={`p-2 rounded-lg bg-black/50 ${details.color}`}>
                                    {details.icon}
                                </div>
                                <div>
                                    <div className={`text-sm font-bold font-mono ${details.color}`}>{details.type}</div>
                                    <div className="text-sm text-zinc-300">{details.label}</div>
                                </div>
                            </div>
                            
                            <div className="text-right">
                                <div className="flex items-center gap-2 text-zinc-500 text-xs font-mono mb-1">
                                    <Clock size={12} />
                                    {new Date(feed.created_at).toLocaleTimeString()}
                                </div>
                                <div className="text-xs text-zinc-600 font-mono">ID: {feed.entry_id}</div>
                            </div>
                        </div>
                    </div>
                );
            })}

            {feeds.length === 0 && (
                <div className="text-center py-20 text-zinc-600 font-mono">
                    WAITING FOR EVENTS...
                </div>
            )}
        </div>
      </div>
    </PageTransition>
  );
};

export default ActivityView;
