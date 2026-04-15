import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Scan, Target, Battery, Signal, Eye, Thermometer, Activity, Moon } from 'lucide-react';
import { SystemMode, ConfidenceLevel } from '../types';

interface DroneFeedProps {
  mode: SystemMode;
  confidence?: ConfidenceLevel;
  className?: string;
  selectedDroneId?: string;
}

type CameraView = 'STANDARD' | 'THERMAL' | 'HEATMAP' | 'NIGHT_VISION';

export const DroneFeed = ({ mode, confidence = 'LOW', className = "", selectedDroneId }: DroneFeedProps) => {
  const [cameraView, setCameraView] = useState<CameraView>('STANDARD');
  
  const isAlert = mode === 'ALERT';
  const isIncident = mode === 'INCIDENT';
  const isEvidence = mode === 'EVIDENCE';

  // In Calm mode, we might not show the feed or show it minimized/standby
  if (mode === 'CALM') return null;

  const droneId = selectedDroneId || 'DRONE-A';

  const getBorderColor = () => {
    if (isAlert) {
      if (confidence === 'LOW') return 'border-yellow-500/30';
      if (confidence === 'MEDIUM') return 'border-orange-500/30';
      return 'border-red-500/30 shadow-[0_0_50px_rgba(239,68,68,0.1)]';
    }
    return 'border-zinc-800';
  };

  const getFeedFilter = () => {
    switch (cameraView) {
      case 'THERMAL': return 'contrast-125 brightness-110 hue-rotate-180 invert';
      case 'HEATMAP': return 'contrast-150 saturate-200 hue-rotate-90';
      case 'NIGHT_VISION': return 'grayscale contrast-125 brightness-75 sepia-[.5] hue-rotate-[50deg] saturate-[3]';
      default: 
        // Match the user's B&W security footage style for Alert/Validation mode
        if (isAlert) return 'grayscale contrast-125 brightness-90';
        return isEvidence ? 'opacity-40 grayscale' : 'opacity-90';
    }
  };

  return (
    <div className={`flex flex-col h-full gap-2 ${className}`}>
      <div className={`relative flex-1 w-full bg-black rounded-2xl overflow-hidden border transition-all duration-500 ${getBorderColor()}`}>
        {/* Background Image / Feed */}
        <div className="absolute inset-0">
          <img 
            // Realistic mock image of individuals breaking into a luxury car showroom
            src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2670&auto=format&fit=crop" 
            alt="Security Feed: Intrusion Detected - 3 Subjects" 
            className={`w-full h-full object-cover transition-all duration-700 ${getFeedFilter()}`}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
          
          {/* Scanlines - only in live modes */}
          {!isEvidence && (
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_2px,3px_100%] pointer-events-none" />
          )}
        </div>

        {/* HUD Overlay */}
        <div className="absolute inset-0 z-20 p-6 flex flex-col justify-between">
          {/* Top HUD */}
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-4">
              <div className={`backdrop-blur-md border px-3 py-1 rounded font-mono text-xs font-bold flex items-center gap-2 ${isEvidence ? 'bg-zinc-800/50 border-zinc-700 text-zinc-400' : 'bg-red-500/20 border-red-500/50 text-red-500 animate-pulse'}`}>
                <div className={`w-2 h-2 rounded-full ${isEvidence ? 'bg-zinc-500' : 'bg-red-500'}`} />
                {isEvidence ? `PLAYBACK // ${droneId}` : `LIVE FEED // ${droneId}`}
              </div>
              {!isEvidence && (
                <div className="font-mono text-xs text-zinc-400">
                  ISO 12800 • F/1.8 • 24mm
                </div>
              )}
            </div>
            <div className="flex items-center gap-6 font-mono text-xs text-zinc-400">
               <div className="flex items-center gap-2">
                  <Battery className="w-4 h-4" /> 84%
               </div>
               <div className="flex items-center gap-2">
                  <Signal className="w-4 h-4" /> 5G
               </div>
            </div>
          </div>

          {/* Center Target Reticle - Only in Alert/Incident */}
          {(isAlert || isIncident) && (
            <div className="absolute inset-0 pointer-events-none">
              {/* Main Target */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0.5 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
                  className="relative"
                >
                  <Target className={`w-32 h-32 stroke-1 ${confidence === 'LOW' ? 'text-yellow-500/40' : confidence === 'MEDIUM' ? 'text-orange-500/40' : 'text-red-500/40'}`} />
                  <div className={`absolute top-0 right-0 -mr-4 -mt-4 font-mono text-xs ${confidence === 'LOW' ? 'text-yellow-500' : confidence === 'MEDIUM' ? 'text-orange-500' : 'text-red-500'}`}>
                    {droneId} TRACKING
                  </div>
                  
                  {/* Bounding Box 1 (Center) */}
                  <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-64 border-2 rounded-lg ${confidence === 'LOW' ? 'border-yellow-500/50' : confidence === 'MEDIUM' ? 'border-orange-500/50' : 'border-red-500/50'}`} />
                </motion.div>
              </div>

              {/* Secondary Target (Left) */}
              <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2">
                 <div className={`w-40 h-60 border border-dashed rounded-lg opacity-50 ${confidence === 'LOW' ? 'border-yellow-500/30' : confidence === 'MEDIUM' ? 'border-orange-500/30' : 'border-red-500/30'}`} />
                 <span className="text-[10px] font-mono text-red-500/70 absolute -top-4 left-0">SUBJECT 02</span>
              </div>

              {/* Secondary Target (Right) */}
              <div className="absolute top-1/2 right-1/3 translate-x-1/2 -translate-y-1/2">
                 <div className={`w-40 h-56 border border-dashed rounded-lg opacity-50 ${confidence === 'LOW' ? 'border-yellow-500/30' : confidence === 'MEDIUM' ? 'border-orange-500/30' : 'border-red-500/30'}`} />
                 <span className="text-[10px] font-mono text-red-500/70 absolute -top-4 left-0">SUBJECT 03</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Camera View Toggles - Compact Preview Strip */}
      {!isEvidence && (
        <div className="flex gap-2 mt-2 overflow-x-auto pb-1 custom-scrollbar shrink-0">
          {[
            { id: 'STANDARD', label: 'Standard', color: 'bg-blue-500' },
            { id: 'THERMAL', label: 'Thermal', color: 'bg-orange-500' },
            { id: 'HEATMAP', label: 'Heatmap', color: 'bg-red-500' },
            { id: 'NIGHT_VISION', label: 'Night Vis', color: 'bg-emerald-500' }
          ].map((view) => (
            <button 
              key={view.id}
              onClick={() => setCameraView(view.id as any)}
              className={`
                flex flex-col items-center gap-1 min-w-[60px] p-1 rounded-lg border transition-all
                ${cameraView === view.id 
                  ? 'bg-zinc-800 border-zinc-600' 
                  : 'bg-zinc-900/50 border-transparent hover:bg-zinc-800/50'
                }
              `}
            >
              {/* Thumbnail Preview */}
              <div className={`w-full aspect-video rounded overflow-hidden relative border ${cameraView === view.id ? 'border-white/20' : 'border-white/5'}`}>
                <div className={`absolute inset-0 opacity-50 ${view.color}`} />
                {/* Mini Grid/Pattern overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.1)_50%,transparent_75%,transparent_100%)] bg-[length:4px_4px]" />
              </div>
              {/* Label */}
              <span className={`text-[9px] font-mono uppercase tracking-tight ${cameraView === view.id ? 'text-white' : 'text-zinc-500'}`}>
                {view.label}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
