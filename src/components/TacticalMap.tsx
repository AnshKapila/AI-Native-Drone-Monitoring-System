import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { SystemMode, ConfidenceLevel } from '../types';
import { Plus, Minus, RotateCcw, AlertTriangle } from 'lucide-react';

interface TacticalMapProps {
  mode: SystemMode;
  confidence?: ConfidenceLevel;
  className?: string;
  selectedDroneId?: string;
  playbackProgress?: number;
  viewType?: 'DRONE' | 'INTRUDER' | 'FULL';
  hideHeader?: boolean;
}

export const TacticalMap = ({ mode, confidence = 'LOW', className = "", selectedDroneId, playbackProgress = 0, viewType = 'FULL', hideHeader = false }: TacticalMapProps) => {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const isCalm = mode === 'CALM';
  const isAlert = mode === 'ALERT';
  const isIncident = mode === 'INCIDENT';
  const isEvidence = mode === 'EVIDENCE';

  // Reset view when mode changes
  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [mode]);

  // Center on selected drone
  useEffect(() => {
    if (selectedDroneId) {
      // Mock positions for drones
      const positions: Record<string, { x: number, y: number }> = {
        '01': { x: 100, y: 50 },
        '02': { x: -150, y: -80 },
        '03': { x: 200, y: 150 },
      };
      const pos = positions[selectedDroneId];
      if (pos) {
        setPan({ x: -pos.x, y: -pos.y });
        setZoom(1.5);
      }
    }
  }, [selectedDroneId]);

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.5, 4));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.5, 0.5));
  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  // Evidence Mode Replay Logic
  const getReplayPosition = (baseX: number, baseY: number, movementX: number, movementY: number) => {
    if (mode !== 'EVIDENCE') return { x: baseX, y: baseY };
    const progress = playbackProgress / 100;
    return {
      x: baseX + (movementX * progress),
      y: baseY + (movementY * progress)
    };
  };

  // Color based on confidence/mode
  const getAccentColor = () => {
    if (isCalm) return '#10b981'; // Emerald
    if (isEvidence) return '#3b82f6'; // Blue
    if (isAlert) {
      if (confidence === 'LOW') return '#eab308'; // Yellow
      if (confidence === 'MEDIUM') return '#f97316'; // Orange
      return '#ef4444'; // Red
    }
    return '#ef4444'; // Incident is Red
  };

  const accentColor = getAccentColor();

  return (
    <div className={`relative h-full w-full bg-zinc-900/50 rounded-2xl border border-white/5 overflow-hidden flex flex-col transition-all duration-500 group ${className}`} ref={containerRef}>
      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
        <button onClick={handleZoomIn} className="p-2 bg-zinc-800/80 text-white rounded-lg hover:bg-zinc-700 border border-white/10 backdrop-blur-sm">
          <Plus className="w-4 h-4" />
        </button>
        <button onClick={handleZoomOut} className="p-2 bg-zinc-800/80 text-white rounded-lg hover:bg-zinc-700 border border-white/10 backdrop-blur-sm">
          <Minus className="w-4 h-4" />
        </button>
        <button onClick={handleReset} className="p-2 bg-zinc-800/80 text-white rounded-lg hover:bg-zinc-700 border border-white/10 backdrop-blur-sm">
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Map Header - Relative to avoid overlap */}
      {!hideHeader && !isEvidence && (
        <div className="shrink-0 px-4 py-3 border-b border-white/5 bg-zinc-900/80 z-10">
          <h3 className="text-xs font-mono uppercase tracking-widest transition-colors duration-300 truncate" style={{ color: isCalm ? '#a1a1aa' : accentColor }}>
            {isCalm ? 'Sector 4: Perimeter Secure' : `Sector 4: ${confidence} Confidence Intrusion`}
          </h3>
        </div>
      )}

      {/* Alert Overlay - Bottom Left (Validation State) */}
      {isAlert && (
        <div className="absolute bottom-4 left-4 z-20 max-w-xs">
          <div className={`flex items-center gap-3 p-3 rounded-lg border backdrop-blur-md ${confidence === 'LOW' ? 'bg-yellow-900/80 border-yellow-500/50' : confidence === 'MEDIUM' ? 'bg-orange-900/80 border-orange-500/50' : 'bg-red-900/80 border-red-500/50'}`}>
            <AlertTriangle className={`w-5 h-5 ${confidence === 'LOW' ? 'text-yellow-500' : confidence === 'MEDIUM' ? 'text-orange-500' : 'text-red-500'}`} />
            <div>
              <div className="text-xs font-bold text-white uppercase tracking-wider">Potential Intrusion</div>
              <div className="text-[10px] text-white/70 font-mono">Sector 4 • Motion Detected</div>
            </div>
          </div>
        </div>
      )}
      
      {/* Map Content Container */}
      <motion.div 
        className="flex-1 relative opacity-90 cursor-grab active:cursor-grabbing"
        drag
        dragConstraints={containerRef}
        animate={{ scale: zoom, x: pan.x, y: pan.y }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onDragEnd={(_, info) => {
          setPan({ x: pan.x + info.offset.x, y: pan.y + info.offset.y });
        }}
      >
        <svg viewBox="0 0 800 600" className="w-full h-full preserve-3d">
          {/* Grid */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke={isCalm ? "rgba(255,255,255,0.05)" : `${accentColor}20`} strokeWidth="1"/>
            </pattern>
            <radialGradient id="droneCoverage" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor={accentColor} stopOpacity="0.2" />
              <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
            </radialGradient>
            <radialGradient id="intruderGradient" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" className="transition-colors duration-500" />

          {/* Building Outline */}
          <path 
            d="M 100 100 L 700 100 L 700 400 L 500 400 L 500 500 L 100 500 Z" 
            fill="rgba(255,255,255,0.02)" 
            stroke={isCalm ? "rgba(255,255,255,0.2)" : `${accentColor}50`}
            strokeWidth="2"
            className="transition-colors duration-500"
          />
          
          {/* Parking Rows / Context */}
          {[1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(0, ${100 + i * 60})`}>
              <line x1="120" y1="0" x2="680" y2="0" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 4" />
            </g>
          ))}

          {/* CALM MODE: Static Patrol Positions */}
          {isCalm && (
            <>
              {[
                { id: '01', x: 200, y: 250, label: 'PATROL' },
                { id: '02', x: 600, y: 200, label: 'PATROL' },
                { id: '03', x: 400, y: 450, label: 'IDLE' }
              ].map((drone) => (
                <g key={`drone-${drone.id}`}>
                  {/* Coverage */}
                  <circle cx={drone.x} cy={drone.y} r="120" fill="url(#droneCoverage)" />
                  {/* Drone Icon */}
                  <circle cx={drone.x} cy={drone.y} r="6" fill={selectedDroneId === drone.id ? '#3b82f6' : '#10b981'} />
                  <circle cx={drone.x} cy={drone.y} r="12" stroke={selectedDroneId === drone.id ? '#3b82f6' : '#10b981'} strokeWidth="1" opacity="0.5" />
                  {/* Label */}
                  <text x={drone.x + 15} y={drone.y} className={`text-[10px] font-mono ${selectedDroneId === drone.id ? 'fill-blue-400' : 'fill-zinc-400'}`}>DRONE-{drone.id}</text>
                  <text x={drone.x + 15} y={drone.y + 12} className="text-[8px] fill-zinc-500 font-mono">{drone.label} • 100% COV</text>
                </g>
              ))}
              <text x="400" y="550" textAnchor="middle" className="text-xs fill-emerald-500 font-mono tracking-widest">PERIMETER 100% SECURED</text>
            </>
          )}

          {/* ALERT & INCIDENT MODE */}
          {(isAlert || isIncident) && (
            <>
              {/* Drone Paths - Blue */}
              <motion.path
                d="M 600 150 Q 500 200 450 450"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2"
                strokeDasharray="5 5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.5 }}
              />

              {/* Active Tracking Drone */}
              <motion.g
                initial={{ x: 600, y: 150 }}
                animate={{ x: 450, y: 450 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              >
                {/* Coverage */}
                <circle r="100" fill="url(#droneCoverage)" className="animate-pulse" />
                {/* Drone */}
                <circle r="6" fill="#3b82f6" />
                {/* Distance Label */}
                <line x1="0" y1="0" x2="20" y2="20" stroke="#3b82f6" strokeWidth="1" />
                <text x="25" y="30" className="text-[10px] fill-blue-400 font-mono">120m to Target</text>
              </motion.g>

              {/* Secondary Drones */}
              <g transform="translate(200, 250)">
                 <circle r="80" fill="url(#droneCoverage)" opacity="0.5" />
                 <circle r="5" fill="#3b82f6" opacity="0.7" />
                 <text x="10" y="0" className="text-[8px] fill-blue-400 font-mono opacity-70">DRONE-02 FLANKING</text>
              </g>

              {/* Intruders - Red */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <circle cx="460" cy="460" r="60" fill="url(#intruderGradient)" />
                <circle cx="460" cy="460" r="5" fill="#ef4444" />
                <circle cx="440" cy="440" r="5" fill="#ef4444" />
                <text x="470" y="460" className="text-[10px] fill-red-500 font-mono">UNAUTHORIZED</text>
              </motion.g>
            </>
          )}

          {/* INCIDENT MODE EXTRAS */}
          {isIncident && (
             <>
               {/* Ground Team */}
               <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                 <rect x="150" y="450" width="10" height="10" fill="#10b981" transform="rotate(45 155 455)" />
                 <text x="170" y="460" className="text-[10px] fill-emerald-500 font-mono">ALPHA TEAM</text>
                 <line x1="160" y1="455" x2="430" y2="445" stroke="#10b981" strokeWidth="1" strokeDasharray="2 2" />
               </motion.g>
             </>
          )}

          {/* EVIDENCE MODE */}
          {isEvidence && (
            <>
              {/* Historical Path Replay - DRONE VIEW */}
              {(viewType === 'FULL' || viewType === 'DRONE') && (
                <>
                  <path d="M 600 150 Q 500 200 450 450 L 400 480" fill="none" stroke="#3b82f6" strokeWidth="2" opacity="0.5" />
                  <circle cx="600" cy="150" r="3" fill="#3b82f6" opacity="0.5" />
                  <circle cx="450" cy="450" r="3" fill="#3b82f6" opacity="0.5" />
                  
                  <motion.g animate={{ 
                    x: 600 + (450 - 600) * (playbackProgress / 100), 
                    y: 150 + (450 - 150) * (playbackProgress / 100) 
                  }}>
                    <circle r="6" fill="#3b82f6" />
                    <text x="10" y="0" className="text-[10px] fill-blue-400 font-mono">DRONE-01</text>
                  </motion.g>
                </>
              )}

              {/* Historical Path Replay - INTRUDER VIEW */}
              {(viewType === 'FULL' || viewType === 'INTRUDER') && (
                <>
                  <path d="M 460 460 L 400 500" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 4" opacity="0.5" />
                  <circle cx="450" cy="450" r="100" fill="url(#intruderGradient)" opacity="0.2" />
                  
                  <motion.g animate={{ 
                    x: 460 + (400 - 460) * (playbackProgress / 100), 
                    y: 460 + (500 - 460) * (playbackProgress / 100) 
                  }}>
                    <circle r="6" fill="#ef4444" />
                    <text x="10" y="0" className="text-[10px] fill-red-500 font-mono">INTRUDER</text>
                  </motion.g>
                </>
              )}
            </>
          )}

        </svg>
      </motion.div>
      
      {/* Footer Info */}
      <div className="mt-auto border-t border-white/10 p-4 bg-black/20 relative z-10">
        <div className="flex justify-between items-center text-xs font-mono text-zinc-500">
          <span>{isCalm ? 'ALL ZONES GREEN' : isEvidence ? 'PLAYBACK PAUSED' : 'ZONE 4 ACTIVE'}</span>
          <span style={{ color: isCalm ? '#10b981' : accentColor }} className={isAlert ? "animate-pulse" : ""}>
            {isCalm ? '3 DRONES PATROLLING' : 'DRONE-01 TRACKING'}
          </span>
        </div>
      </div>
    </div>
  );
};
