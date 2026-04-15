import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Activity, FileText, CheckCircle } from 'lucide-react';
import { SystemMode } from '../types';

interface LandingScreenProps {
  onSelectMode: (mode: SystemMode) => void;
}

export const LandingScreen = ({ onSelectMode }: LandingScreenProps) => {
  return (
    <div className="h-screen w-full bg-zinc-950 flex flex-col items-center justify-center p-8 gap-12">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-white tracking-tight">AI-Native Drone Security System</h1>
        <p className="text-zinc-500 font-mono uppercase tracking-widest text-sm">State Overview Dashboard</p>
      </div>

      <div className="grid grid-cols-4 gap-6 w-full max-w-7xl">
        {/* Calm Mode */}
        <button 
          onClick={() => onSelectMode('CALM')}
          className="group relative bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 rounded-2xl p-6 text-left transition-all hover:bg-zinc-900/80 flex flex-col gap-4"
        >
          <div className="w-full aspect-video bg-zinc-950 rounded-lg border border-zinc-800 group-hover:border-emerald-500/20 overflow-hidden relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-zinc-700 group-hover:text-emerald-500 transition-colors" />
            </div>
            {/* Mini UI Preview */}
            <div className="absolute inset-4 border border-zinc-800 rounded-full" />
            <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-zinc-800 rounded-full -translate-x-1/2 -translate-y-1/2" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">Calm Mode</h3>
            <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
              System monitoring. Sensor array status and drone patrol visualization.
            </p>
          </div>
        </button>

        {/* Validation State */}
        <button 
          onClick={() => onSelectMode('ALERT')}
          className="group relative bg-zinc-900 border border-zinc-800 hover:border-red-500/50 rounded-2xl p-6 text-left transition-all hover:bg-zinc-900/80 flex flex-col gap-4"
        >
          <div className="w-full aspect-video bg-zinc-950 rounded-lg border border-zinc-800 group-hover:border-red-500/20 overflow-hidden relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <ShieldAlert className="w-12 h-12 text-zinc-700 group-hover:text-red-500 transition-colors" />
            </div>
            {/* Mini UI Preview */}
            <div className="absolute top-2 right-2 w-16 h-4 bg-zinc-800 rounded" />
            <div className="absolute bottom-2 left-2 right-2 h-8 bg-zinc-800 rounded" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white group-hover:text-red-400 transition-colors">Validation State</h3>
            <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
              Operator validates AI detection. Live video feed is primary. Auto-escalation timer active.
            </p>
          </div>
        </button>

        {/* Incident Active State */}
        <button 
          onClick={() => onSelectMode('INCIDENT')}
          className="group relative bg-zinc-900 border border-zinc-800 hover:border-orange-500/50 rounded-2xl p-6 text-left transition-all hover:bg-zinc-900/80 flex flex-col gap-4"
        >
          <div className="w-full aspect-video bg-zinc-950 rounded-lg border border-zinc-800 group-hover:border-orange-500/20 overflow-hidden relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <Activity className="w-12 h-12 text-zinc-700 group-hover:text-orange-500 transition-colors" />
            </div>
            {/* Mini UI Preview */}
            <div className="absolute inset-2 border border-zinc-800 rounded" />
            <div className="absolute right-2 top-2 bottom-2 w-1/3 bg-zinc-800/50 rounded" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white group-hover:text-orange-400 transition-colors">Incident Active</h3>
            <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
              Full tactical response. Map becomes primary. Real-time tracking of ground teams and police ETA.
            </p>
          </div>
        </button>

        {/* Evidence Review State */}
        <button 
          onClick={() => onSelectMode('EVIDENCE')}
          className="group relative bg-zinc-900 border border-zinc-800 hover:border-blue-500/50 rounded-2xl p-6 text-left transition-all hover:bg-zinc-900/80 flex flex-col gap-4"
        >
          <div className="w-full aspect-video bg-zinc-950 rounded-lg border border-zinc-800 group-hover:border-blue-500/20 overflow-hidden relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <FileText className="w-12 h-12 text-zinc-700 group-hover:text-blue-500 transition-colors" />
            </div>
            {/* Mini UI Preview */}
            <div className="absolute bottom-2 left-2 right-2 h-6 bg-zinc-800 rounded" />
            <div className="absolute top-2 left-2 right-2 bottom-10 bg-zinc-800/30 rounded" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">Evidence Review</h3>
            <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
              Post-incident analysis. Timeline scrubber, automated logs, and PDF export functionality.
            </p>
          </div>
        </button>
      </div>
    </div>
  );
};
