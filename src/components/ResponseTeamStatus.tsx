import React, { useState, useEffect } from 'react';
import { Siren, Users } from 'lucide-react';

interface ResponseTeamStatusProps {
  startTime: Date;
}

export const ResponseTeamStatus = ({ startTime }: ResponseTeamStatusProps) => {
  const [policeEta, setPoliceEta] = useState(260); // seconds
  const [alphaDist, setAlphaDist] = useState(2.1); // km

  useEffect(() => {
    const timer = setInterval(() => {
      setPoliceEta(prev => Math.max(0, prev - 1));
      setAlphaDist(prev => Math.max(0, prev - 0.01));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    if (seconds === 0) return "ON SITE";
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${s}s`;
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Police Status */}
      <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/20 rounded-full animate-pulse">
            <Siren className="w-4 h-4 text-blue-400" />
          </div>
          <div>
            <div className="text-xs text-blue-300 font-mono uppercase">Police Status</div>
            <div className="text-sm font-bold text-white font-mono">
              {policeEta === 0 ? "UNIT ARRIVED" : "EN ROUTE"}
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-zinc-400 font-mono">ETA</div>
          <div className="text-lg font-bold text-blue-400 font-mono tabular-nums">
            {formatTime(policeEta)}
          </div>
        </div>
      </div>

      {/* Alpha Team Status */}
      <div className="bg-emerald-900/20 border border-emerald-500/30 rounded-lg p-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-500/20 rounded-full">
            <Users className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <div className="text-xs text-emerald-300 font-mono uppercase">Alpha Team</div>
            <div className="text-sm font-bold text-white font-mono">
              {alphaDist === 0 ? "PERIMETER SECURE" : "INTERCEPTING"}
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-zinc-400 font-mono">DISTANCE</div>
          <div className="text-lg font-bold text-emerald-400 font-mono tabular-nums">
            {alphaDist.toFixed(1)} km
          </div>
        </div>
      </div>
    </div>
  );
};
