import React, { useState, useEffect } from 'react';
import { PageTransition, Card, Button } from '../components/Base';
import { validateConnection } from '../services/thingSpeak';
import { AppConfig } from '../types';
import { Wifi, Save, Database, AlertCircle, CheckCircle2, Lock } from 'lucide-react';

interface ConnectionProps {
  config: AppConfig;
  onSave: (config: AppConfig) => void;
}

const Connection: React.FC<ConnectionProps> = ({ config, onSave }) => {
  const [formData, setFormData] = useState<AppConfig>(config);
  const [status, setStatus] = useState<'idle' | 'validating' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSave = async () => {
    setStatus('validating');
    setErrorMsg('');
    
    try {
        const isValid = await validateConnection(formData.channelId, formData.readApiKey);
        if (isValid) {
            setStatus('success');
            onSave(formData);
            setTimeout(() => setStatus('idle'), 2000);
        } else {
            setStatus('error');
            setErrorMsg('Invalid Channel ID or API Key. Unable to fetch feed.');
        }
    } catch (e) {
        setStatus('error');
        setErrorMsg('Network error. Please check your connection.');
    }
  };

  return (
    <PageTransition>
      <div className="flex flex-col items-center justify-center h-full min-h-[500px]">
        <Card className="w-full max-w-lg relative overflow-hidden border-cyan-500/20">
          
          {/* Decorative Header Background */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-teal-500 to-cyan-500 animate-scan"></div>
          <div className="absolute top-0 right-0 p-3 opacity-20 text-cyan-500">
             <Wifi size={120} />
          </div>

          <div className="relative z-10 space-y-6">
            <div>
                <h2 className="text-2xl font-bold font-mono flex items-center gap-2">
                    <Database className="text-cyan-400" size={24} />
                    Cloud Configuration
                </h2>
                <p className="text-zinc-400 text-sm mt-1">Connect the interface to your ThingSpeak IoT Channel.</p>
            </div>

            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="text-xs font-mono text-zinc-500 uppercase tracking-widest">ThingSpeak Channel ID</label>
                    <input 
                        type="text" 
                        value={formData.channelId}
                        onChange={(e) => setFormData({...formData, channelId: e.target.value})}
                        className="w-full bg-zinc-900/50 border border-zinc-700 rounded-lg px-4 py-3 text-white font-mono focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-zinc-700"
                        placeholder="e.g. 123456"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Read API Key</label>
                    <div className="relative">
                        <input 
                            type="password" 
                            value={formData.readApiKey}
                            onChange={(e) => setFormData({...formData, readApiKey: e.target.value})}
                            className="w-full bg-zinc-900/50 border border-zinc-700 rounded-lg px-4 py-3 text-white font-mono focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all placeholder:text-zinc-700 pr-10"
                            placeholder="e.g. ABC123XYZ"
                        />
                        <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
                    </div>
                </div>
            </div>

            {status === 'error' && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-3 text-red-400 text-sm animate-fade-in">
                    <AlertCircle size={18} />
                    {errorMsg}
                </div>
            )}

            {status === 'success' && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-center gap-3 text-emerald-400 text-sm animate-fade-in">
                    <CheckCircle2 size={18} />
                    Connection established successfully.
                </div>
            )}

            <Button 
                onClick={handleSave} 
                isLoading={status === 'validating'}
                className="w-full mt-4"
                icon={<Save size={18} />}
                disabled={!formData.channelId || !formData.readApiKey}
            >
                {status === 'success' ? 'Settings Saved' : 'Connect & Validate'}
            </Button>

            <div className="text-center pt-4 border-t border-zinc-800">
                <p className="text-xs text-zinc-600">
                    This interface operates in Read-Only mode. <br/>
                    No data is written to your channel.
                </p>
            </div>
          </div>
        </Card>
      </div>
    </PageTransition>
  );
};

export default Connection;
