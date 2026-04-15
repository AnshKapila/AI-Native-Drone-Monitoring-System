import React from 'react';
import { ShieldAlert, Radio, CheckCircle, Clock, FileText, Download, Share2, AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react';
import { SystemMode, ConfidenceLevel, IncidentLog } from '../types';
import { ResponseTeamStatus } from './ResponseTeamStatus';

interface StatusPanelProps {
  mode: SystemMode;
  confidence?: ConfidenceLevel;
  incidentLog?: IncidentLog;
}

export const StatusPanel = ({ mode, confidence = 'LOW', incidentLog }: StatusPanelProps) => {
  const [isExpanded, setIsExpanded] = React.useState(true);

  if (mode === 'CALM') return null;

  return (
    <div className="h-full flex flex-col gap-4 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between text-zinc-400 border-b border-white/10 pb-4 shrink-0">
        <div className="flex items-center gap-3">
          {mode === 'EVIDENCE' ? (
            <FileText className="w-4 h-4 text-blue-400" />
          ) : (
            <Radio className={`w-4 h-4 ${mode === 'ALERT' ? 'animate-pulse text-red-500' : 'text-orange-500'}`} />
          )}
          <span className="font-mono text-xs tracking-widest uppercase">
            {mode === 'EVIDENCE' ? 'Evidence Summary' : 'Live Incident Log'}
          </span>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
        {/* ALERT MODE CONTENT */}
        {mode === 'ALERT' && (
          <div className="space-y-6">
            {confidence !== 'LOW' && (
              <div className="relative pl-6 border-l border-red-500/30">
                <div className="absolute -left-1.5 top-0 w-3 h-3 bg-red-500 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                <h4 className="text-red-400 font-mono text-xs mb-1">T-MINUS 00:26</h4>
                <p className="text-white text-sm font-medium">Police Auto-Notify Sequence</p>
                <p className="text-zinc-500 text-xs mt-1">Dispatching to 911 via API gateway.</p>
              </div>
            )}

            <div className="bg-zinc-900/50 border border-white/5 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3 text-blue-400">
                <ShieldAlert className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">AI Assessment</span>
              </div>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  2 individuals detected
                </li>
                <li className="flex items-center gap-2 text-sm text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                  Movement toward high-value section
                </li>
                <li className="flex items-center gap-2 text-sm text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                  No authorized badge match
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* INCIDENT MODE CONTENT */}
        {mode === 'INCIDENT' && (
          <div className="space-y-4 flex flex-col h-full">
            <ResponseTeamStatus startTime={new Date()} />

            <div className="bg-zinc-800/50 rounded-lg p-4 border border-white/5 mt-auto">
               <div className="flex justify-between items-center mb-2">
                <span className="text-zinc-400 text-xs font-mono uppercase">Perimeter</span>
                <span className="text-blue-400 text-xs font-bold">82% SECURE</span>
              </div>
              <div className="w-full bg-zinc-700 h-1 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full w-[82%]" />
              </div>
            </div>
          </div>
        )}

        {/* EVIDENCE MODE CONTENT */}
        {mode === 'EVIDENCE' && incidentLog && (
          <div className="space-y-6 flex-1 flex flex-col h-full">
            {/* Evidence Summary Panel */}
            <div className="bg-zinc-900/50 border border-white/10 rounded-xl overflow-hidden flex-1 flex flex-col">
               <div className="p-4 border-b border-white/5 bg-zinc-900/80">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xs">AI</div>
                   <div>
                     <div className="text-white text-base font-medium">Incident Report #8829-X</div>
                     <div className="text-zinc-500 text-xs">Confidence Score: <span className="text-blue-400">{incidentLog.confidence}</span></div>
                   </div>
                 </div>
               </div>
               
               <div className="p-6 space-y-6 overflow-y-auto custom-scrollbar">
                  <div className="grid grid-cols-1 gap-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-zinc-500 text-[10px] uppercase tracking-wider block mb-1">Start Time</span>
                        <span className="text-zinc-300 font-mono text-sm">{incidentLog.startTime}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 text-[10px] uppercase tracking-wider block mb-1">Total Duration</span>
                        <span className="text-zinc-300 font-mono text-sm">{incidentLog.duration}</span>
                      </div>
                    </div>

                    <div className="h-px bg-white/5" />

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-zinc-500 text-[10px] uppercase tracking-wider block mb-1">Trigger</span>
                        <span className="text-zinc-300 font-mono text-sm uppercase">{incidentLog.trigger}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 text-[10px] uppercase tracking-wider block mb-1">Escalation Type</span>
                        <span className="text-zinc-300 font-mono text-sm uppercase">{incidentLog.trigger === 'Automatic' ? 'AUTO' : 'MANUAL'}</span>
                      </div>
                    </div>

                    <div className="h-px bg-white/5" />

                    <div>
                      <span className="text-zinc-500 text-[10px] uppercase tracking-wider block mb-1">Operator</span>
                      <span className="text-zinc-300 font-mono text-sm">Raj Verma (ID: OP-442)</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-zinc-500 text-[10px] uppercase tracking-wider block mb-1">Safety Conf.</span>
                        <span className={`font-mono text-sm ${incidentLog.safetyConfirmationUsed ? 'text-emerald-400' : 'text-zinc-500'}`}>
                          {incidentLog.safetyConfirmationUsed ? 'CONFIRMED' : 'N/A'}
                        </span>
                      </div>
                      <div>
                        <span className="text-zinc-500 text-[10px] uppercase tracking-wider block mb-1">Police Notified</span>
                        <span className="text-zinc-300 font-mono text-sm">{incidentLog.policeNotifiedTime}</span>
                      </div>
                    </div>

                    <div className="h-px bg-white/5" />

                    <div>
                      <span className="text-zinc-500 text-[10px] uppercase tracking-wider block mb-1">Response Team Arrival</span>
                      <span className="text-zinc-300 font-mono text-sm">EST. 00:04:30</span>
                    </div>
                  </div>
               </div>
            </div>

            <div className="mt-auto pt-4 border-t border-white/10 space-y-3 shrink-0">
              <button 
                onClick={() => alert("Downloading Evidence Package (PDF)...")}
                className="w-full flex items-center justify-center gap-2 py-3 bg-white text-black hover:bg-zinc-200 rounded-lg text-sm font-bold transition-colors"
              >
                <Download className="w-4 h-4" />
                Export Evidence (PDF)
              </button>
              <button 
                onClick={() => alert("Downloading Flight Logs (CSV)...")}
                className="w-full flex items-center justify-center gap-2 py-3 bg-zinc-800 text-zinc-300 hover:bg-zinc-700 rounded-lg text-sm font-medium transition-colors"
              >
                <Share2 className="w-4 h-4" />
                Download Drone Logs
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
