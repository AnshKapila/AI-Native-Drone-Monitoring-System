import React, { useState, useEffect } from 'react';
import { DroneFeed } from './components/DroneFeed';
import { TacticalMap } from './components/TacticalMap';
import { StatusPanel } from './components/StatusPanel';
import { ActionStrip } from './components/ActionStrip';
import { TimelineScrubber } from './components/TimelineScrubber';
import { LandingScreen } from './components/LandingScreen';
import { DroneList } from './components/DroneList';
import { SensorPanel } from './components/SensorPanel';
import { SystemMode, ConfidenceLevel, IncidentLog } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, CheckCircle, Activity, Radio, Menu, X, GripVertical } from 'lucide-react';
import { Panel, Group as PanelGroup, Separator as PanelResizeHandle } from 'react-resizable-panels';

export default function App() {
  const [time, setTime] = useState(new Date());
  const [mode, setMode] = useState<SystemMode | 'LANDING'>('LANDING');
  const [confidence, setConfidence] = useState<ConfidenceLevel>('LOW');
  const [incidentLog, setIncidentLog] = useState<IncidentLog | undefined>({
    startTime: '02:14:15 AM',
    confidence: 'HIGH',
    trigger: 'Automatic',
    safetyConfirmationUsed: false,
    policeNotifiedTime: '02:14:41 AM',
    duration: '00:12:30'
  });
  const [selectedDroneId, setSelectedDroneId] = useState<string | undefined>();
  const [playbackProgress, setPlaybackProgress] = useState(0);
  const [isBannerCollapsed, setIsBannerCollapsed] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleModeChange = (newMode: SystemMode, trigger: string = 'Manual') => {
    if (newMode === 'INCIDENT') {
      const now = new Date();
      setIncidentLog({
        startTime: now.toLocaleTimeString(),
        confidence: confidence,
        trigger: trigger,
        safetyConfirmationUsed: trigger === 'Manual',
        policeNotifiedTime: new Date(now.getTime() + 5000).toLocaleTimeString(),
        duration: '00:00:00'
      });
      setIsBannerCollapsed(false);
    }
    setMode(newMode);
  };

  const triggerAlert = (level: ConfidenceLevel) => {
    setConfidence(level);
    setMode('ALERT');
  };

  const getHeaderColor = () => {
    switch (mode) {
      case 'CALM': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
      case 'ALERT': 
        if (confidence === 'LOW') return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
        if (confidence === 'MEDIUM') return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
        return 'text-red-500 bg-red-500/10 border-red-500/20 animate-pulse';
      case 'INCIDENT': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'EVIDENCE': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
      default: return 'text-zinc-500 bg-zinc-500/10 border-zinc-500/20';
    }
  };

  const getStatusText = () => {
    switch (mode) {
      case 'CALM': return 'ALL SYSTEMS NORMAL';
      case 'ALERT': return `ALERT: ${confidence} CONFIDENCE`;
      case 'INCIDENT': return 'INCIDENT IN PROGRESS';
      case 'EVIDENCE': return 'EVIDENCE REVIEW';
      default: return 'SYSTEM STANDBY';
    }
  };

  if (mode === 'LANDING') {
    return <LandingScreen onSelectMode={(m) => {
      setMode(m);
      if (m === 'ALERT') setConfidence('MEDIUM');
    }} />;
  }

  const ResizeHandle = ({ className = "" }: { className?: string }) => (
    <PanelResizeHandle className={`w-2 bg-zinc-950 hover:bg-blue-500/20 transition-colors flex items-center justify-center group shrink-0 ${className}`}>
      <div className="w-0.5 h-8 bg-zinc-800 group-hover:bg-blue-500/50 rounded-full transition-colors" />
    </PanelResizeHandle>
  );

  const HorizontalResizeHandle = () => (
    <PanelResizeHandle className="h-2 bg-zinc-950 hover:bg-blue-500/20 transition-colors flex items-center justify-center group shrink-0">
      <div className="h-0.5 w-8 bg-zinc-800 group-hover:bg-blue-500/50 rounded-full transition-colors" />
    </PanelResizeHandle>
  );

  return (
    <div className="h-screen w-full bg-zinc-950 text-white flex flex-col font-sans selection:bg-red-500/30 overflow-hidden">
      {/* Top Bar */}
      <header className={`h-14 shrink-0 border-b border-white/5 flex items-center justify-between px-6 bg-black/80 backdrop-blur-md transition-all duration-500 ${mode === 'ALERT' ? 'border-red-500/20' : ''}`}>
        <div className="flex items-center gap-4">
           <button onClick={() => setMode('LANDING')} className="p-2 hover:bg-white/5 rounded-lg transition-colors">
             <Menu className="w-5 h-5 text-zinc-400" />
           </button>
           <div className="flex items-center gap-2">
             <div className={`w-2 h-2 rounded-full transition-colors duration-500 ${mode === 'CALM' ? 'bg-emerald-500' : mode === 'EVIDENCE' ? 'bg-blue-500' : 'bg-red-500 animate-pulse'}`} />
             <h1 className="font-mono text-sm font-bold tracking-widest text-zinc-300">DRONEGUARD AI <span className="text-zinc-600">//</span> {mode} MODE</h1>
           </div>
           
           {mode === 'CALM' && (
             <div className="hidden md:flex items-center gap-4 ml-8 border-l border-white/10 pl-4">
               <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                 <Activity className="w-3 h-3 text-emerald-500" />
                 <span>DRONES ACTIVE: 3</span>
               </div>
               <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                 <Radio className="w-3 h-3 text-emerald-500" />
                 <span>SENSORS ONLINE: 12</span>
               </div>
             </div>
           )}
        </div>

        <div className="flex items-center gap-6">
          <div className="font-mono text-xs text-zinc-500 hidden sm:block">
            SYS_TIME: <span className="text-zinc-300">{time.toLocaleTimeString('en-US', { hour12: false })}</span>
          </div>
          <div className={`font-mono text-xs px-3 py-1.5 rounded border transition-all duration-500 font-bold tracking-wider ${getHeaderColor()}`}>
            {getStatusText()}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* Global Sidebar for CALM/ALERT only */}
        {(mode === 'CALM' || mode === 'ALERT') && (
          <div className="w-64 shrink-0 border-r border-white/5 bg-black/20 p-4 flex flex-col h-full overflow-hidden">
            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
              <DroneList mode={mode} selectedId={selectedDroneId} onSelect={setSelectedDroneId} />
            </div>
          </div>
        )}

        <main className="flex-1 relative min-w-0 flex flex-col h-full overflow-hidden">
          <AnimatePresence mode="wait">
            {/* CALM MODE */}
            {mode === 'CALM' && (
              <motion.div 
                key="calm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col relative p-4"
              >
                <div className="flex-1 relative min-h-0 rounded-2xl overflow-hidden border border-white/5">
                  <TacticalMap mode="CALM" selectedDroneId={selectedDroneId} />
                  
                  <div className="absolute bottom-8 right-8 flex flex-col gap-2 z-30">
                    <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-1 text-right">Simulate Intrusion</div>
                    <div className="flex gap-2">
                      <button onClick={() => triggerAlert('LOW')} className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-xs px-4 py-2 rounded hover:bg-yellow-500/20 transition-colors font-mono">LOW</button>
                      <button onClick={() => triggerAlert('MEDIUM')} className="bg-orange-500/10 border border-orange-500/20 text-orange-500 text-xs px-4 py-2 rounded hover:bg-orange-500/20 transition-colors font-mono">MEDIUM</button>
                      <button onClick={() => triggerAlert('HIGH')} className="bg-red-500/10 border border-red-500/20 text-red-500 text-xs px-4 py-2 rounded hover:bg-red-500/20 transition-colors font-mono">HIGH</button>
                    </div>
                  </div>
                  
                  <SensorPanel />
                </div>
              </motion.div>
            )}

            {/* ALERT MODE */}
            {mode === 'ALERT' && (
              <motion.div 
                key="alert"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 p-4 h-full"
              >
                <PanelGroup direction="horizontal">
                  <Panel defaultSize={25} minSize={20}>
                    <div className="h-full rounded-2xl overflow-hidden border border-white/5">
                      <TacticalMap mode="ALERT" confidence={confidence} selectedDroneId={selectedDroneId} />
                    </div>
                  </Panel>
                  <ResizeHandle />
                  <Panel defaultSize={50} minSize={30}>
                    <div className="h-full rounded-2xl overflow-hidden border border-white/5">
                      <DroneFeed mode="ALERT" confidence={confidence} selectedDroneId={selectedDroneId} />
                    </div>
                  </Panel>
                  <ResizeHandle />
                  <Panel defaultSize={25} minSize={20}>
                    <div className="h-full bg-zinc-900/30 rounded-2xl border border-white/5 p-4 overflow-hidden">
                      <StatusPanel mode="ALERT" confidence={confidence} />
                    </div>
                  </Panel>
                </PanelGroup>
              </motion.div>
            )}

            {/* INCIDENT MODE */}
            {mode === 'INCIDENT' && (
              <motion.div 
                key="incident"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col h-full"
              >
                {/* Collapsible Attribution Banner */}
                <AnimatePresence>
                  {!isBannerCollapsed && (
                    <motion.div 
                      initial={{ height: 'auto', opacity: 1, marginBottom: 16 }}
                      exit={{ height: 0, opacity: 0, marginBottom: 0 }}
                      className="shrink-0 overflow-hidden px-4 pt-4"
                    >
                      <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-lg flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <AlertTriangle className="w-5 h-5 text-red-500" />
                          <span className="text-red-200 font-mono text-sm">
                            {incidentLog?.trigger === 'Automatic' 
                              ? 'AUTO-ESCALATED - NO OPERATOR RESPONSE' 
                              : `ESCALATED BY OPERATOR - ${incidentLog?.startTime}`}
                          </span>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2 text-red-400 text-xs font-mono">
                            <CheckCircle className="w-4 h-4" />
                            POLICE NOTIFIED
                          </div>
                          <button 
                            onClick={() => setIsBannerCollapsed(true)}
                            className="p-1 hover:bg-red-500/20 rounded text-red-400 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex-1 min-h-0 p-4 pt-0">
                  <PanelGroup direction="horizontal">
                    <Panel defaultSize={25} minSize={20} maxSize={35}>
                      <div className="h-full bg-zinc-900/30 rounded-2xl border border-white/5 p-4 overflow-hidden">
                        <DroneList mode={mode} selectedId={selectedDroneId} onSelect={setSelectedDroneId} />
                      </div>
                    </Panel>
                    <ResizeHandle />
                    <Panel defaultSize={25} minSize={20}>
                      <div className="h-full rounded-2xl overflow-hidden border border-white/5 relative">
                        <TacticalMap mode="INCIDENT" confidence={confidence} selectedDroneId={selectedDroneId} />
                      </div>
                    </Panel>
                    <ResizeHandle />
                    <Panel defaultSize={25} minSize={20}>
                      <div className="h-full rounded-2xl overflow-hidden border border-white/5">
                        <DroneFeed mode="INCIDENT" confidence={confidence} selectedDroneId={selectedDroneId} />
                      </div>
                    </Panel>
                    <ResizeHandle />
                    <Panel defaultSize={25} minSize={20}>
                      <div className="h-full bg-zinc-900/30 rounded-2xl border border-white/5 p-4 overflow-hidden">
                        <StatusPanel mode="INCIDENT" confidence={confidence} incidentLog={incidentLog} />
                      </div>
                    </Panel>
                  </PanelGroup>
                </div>
              </motion.div>
            )}

            {/* EVIDENCE MODE */}
            {mode === 'EVIDENCE' && (
              <motion.div 
                key="evidence"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 p-4 h-full"
              >
                <PanelGroup direction="horizontal">
                  {/* Left: Units Involved */}
                  <Panel defaultSize={25} minSize={20} maxSize={35}>
                    <div className="h-full bg-zinc-900/30 rounded-2xl border border-white/5 p-4 overflow-hidden overflow-y-auto custom-scrollbar">
                       <DroneList mode="EVIDENCE" />
                    </div>
                  </Panel>
                  
                  <ResizeHandle />

                  {/* Center: Dual Replay Area */}
                  <Panel defaultSize={45} minSize={30}>
                    <PanelGroup direction="vertical">
                      <Panel defaultSize={50} minSize={20}>
                        <div className="h-full rounded-2xl overflow-hidden border border-white/5 relative flex flex-col">
                           <div className="shrink-0 bg-zinc-900/80 border-b border-white/5 px-3 py-2 flex items-center justify-between">
                             <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">Drone Path Replay</span>
                             <span className="text-[10px] font-mono text-blue-400">MAP VIEW</span>
                           </div>
                           <div className="flex-1 relative min-h-0">
                             <TacticalMap mode="EVIDENCE" viewType="DRONE" playbackProgress={playbackProgress} hideHeader />
                           </div>
                        </div>
                      </Panel>
                      <HorizontalResizeHandle />
                      <Panel defaultSize={50} minSize={20}>
                        <div className="h-full rounded-2xl overflow-hidden border border-white/5 relative flex flex-col">
                           <div className="shrink-0 bg-zinc-900/80 border-b border-white/5 px-3 py-2 flex items-center justify-between">
                             <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">Intruder Movement</span>
                             <span className="text-[10px] font-mono text-red-400">VIDEO FEED REPLAY</span>
                           </div>
                           <div className="flex-1 relative min-h-0">
                             <DroneFeed mode="EVIDENCE" />
                           </div>
                           <div className="shrink-0 bg-zinc-900/90 border-t border-white/5 p-2">
                              <TimelineScrubber onProgressChange={setPlaybackProgress} />
                           </div>
                        </div>
                      </Panel>
                    </PanelGroup>
                  </Panel>
                  
                  <ResizeHandle />
                  
                  {/* Right: Evidence Summary */}
                  <Panel defaultSize={30} minSize={20}>
                    <div className="h-full bg-zinc-900/30 rounded-2xl border border-white/5 p-4 overflow-hidden">
                      <StatusPanel mode="EVIDENCE" incidentLog={incidentLog} />
                    </div>
                  </Panel>
                </PanelGroup>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Bottom Action Strip */}
      <AnimatePresence>
        {mode !== 'CALM' && (
          <motion.footer 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="shrink-0 z-50"
          >
            <ActionStrip mode={mode} confidence={confidence} onModeChange={handleModeChange} />
          </motion.footer>
        )}
      </AnimatePresence>
    </div>
  );
}
