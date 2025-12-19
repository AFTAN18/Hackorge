import React from 'react';
import { ViewState } from '../types';
import { Button, PageTransition, TypingText } from '../components/Base';
import { ShieldCheck, ArrowRight, Activity, Users, Zap } from 'lucide-react';

interface LandingProps {
  onNavigate: (view: ViewState) => void;
}

const Landing: React.FC<LandingProps> = ({ onNavigate }) => {
  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[100px] animate-float"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-teal-500/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-5xl w-full px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="space-y-8 z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-widest animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              System Operational
            </div>

            <h1 className="text-5xl md:text-7xl font-bold font-mono leading-tight tracking-tight">
              SECURE.<br />
              <span className="text-gradient">INTELLIGENT.</span><br />
              ACCESS.
            </h1>

            <div className="h-16">
                 <TypingText 
                    text="Next-generation biometrics utilizing neural networks for 99.9% accuracy and real-time threat detection." 
                    className="text-zinc-400 text-lg md:text-xl leading-relaxed block"
                    speed={20}
                 />
            </div>

            <div className="flex flex-wrap gap-4 pt-4 animate-slide-up" style={{ animationDelay: '0.5s' }}>
              <Button onClick={() => onNavigate(ViewState.DASHBOARD)} icon={<ArrowRight size={18} />}>
                Launch Dashboard
              </Button>
              <Button variant="secondary" onClick={() => {}} icon={<Zap size={18} />}>
                View Documentation
              </Button>
            </div>
          </div>

          {/* Right Visual (Mocked 3D/Card Stack) */}
          <div className="relative h-[500px] flex items-center justify-center perspective-1000 animate-slide-up" style={{ animationDelay: '0.3s' }}>
             {/* Decorative Circles */}
             <div className="absolute w-[400px] h-[400px] border border-dashed border-zinc-800 rounded-full animate-[spin_60s_linear_infinite]"></div>
             <div className="absolute w-[280px] h-[280px] border border-zinc-800 rounded-full animate-[spin_40s_linear_infinite_reverse]"></div>

             {/* Floating Cards */}
             <div className="absolute z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 glass-card p-6 rounded-2xl animate-float">
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-green-500/10 rounded-lg text-green-400"><ShieldCheck size={24} /></div>
                    <div>
                        <div className="text-xs text-zinc-500 uppercase font-mono">Status</div>
                        <div className="font-bold text-white">Secure</div>
                    </div>
                </div>
                <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 w-[98%]"></div>
                </div>
             </div>

             <div className="absolute z-10 top-[20%] right-[10%] w-56 glass-card p-4 rounded-xl animate-float" style={{ animationDelay: '1.5s' }}>
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400"><Users size={20} /></div>
                    <div>
                        <div className="text-xs text-zinc-500 uppercase font-mono">Active Users</div>
                        <div className="font-bold text-white text-xl">1,248</div>
                    </div>
                </div>
             </div>

             <div className="absolute z-10 bottom-[20%] left-[5%] w-56 glass-card p-4 rounded-xl animate-float" style={{ animationDelay: '3s' }}>
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400"><Activity size={20} /></div>
                    <div>
                        <div className="text-xs text-zinc-500 uppercase font-mono">Total Scans</div>
                        <div className="font-bold text-white text-xl">45.2k</div>
                    </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </PageTransition>
  );
};

export default Landing;
