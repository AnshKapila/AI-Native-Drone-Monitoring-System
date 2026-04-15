import React, { useState, useEffect } from 'react';
import { Battery, Signal, Target, ShieldCheck, Navigation, MousePointer2 } from 'lucide-react';
import { SystemMode } from '../types';

interface DroneListProps {
  mode: SystemMode;
  selectedId?: string;
  onSelect?: (id: string) => void;
}

export const DroneList = ({ mode, selectedId, onSelect }: DroneListProps) => {
  const [drones, setDrones] = useState([
    { id: '01', status: 'IDLE', battery: 92, distance: 0, coverage: 100 },
    { id: '02', status: 'PATROL', battery: 85, distance: 450, coverage: 100 },
    { id: '03', status: 'PATROL', battery: 78, distance: 820, coverage: 100 },
  ]);

  useEffect(() => {
    if (mode === 'ALERT' || mode === 'INCIDENT') {
      setDrones([
        { id: '01', status: 'TRACKING', battery: 91, distance: 120, coverage: 0 },
        { id: '02', status: 'FLANKING', battery: 84, distance: 210, coverage: 65 },
        { id: '03', status: 'SECURING', battery: 77, distance: 50, coverage: 85 },
      ]);
    } else if (mode === 'CALM') {
      setDrones([
        { id: '01', status: 'IDLE', battery: 92, distance: 0, coverage: 100 },
        { id: '02', status: 'PATROL', battery: 85, distance: 450, coverage: 100 },
        { id: '03', status: 'PATROL', battery: 78, distance: 820, coverage: 100 },
      ]);
    }
  }, [mode]);

  if (mode === 'EVIDENCE') {
    return (
      <div className="flex flex-col gap-3">
        <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-2 px-1">Units Involved</div>
        {[
          { id: '01', flightTime: '42m 15s', coverage: 85, batteryEnd: 12 },
          { id: '02', flightTime: '15m 30s', coverage: 40, batteryEnd: 68 },
          { id: '03', flightTime: '08m 45s', coverage: 25, batteryEnd: 82 },
        ].map((drone) => (
          <div 
            key={drone.id} 
            className="bg-zinc-900/30 border border-white/5 rounded-lg p-3 flex flex-col gap-2"
          >
            <div className="flex justify-between items-center w-full">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-zinc-500" />
                <span className="text-sm font-mono font-bold text-zinc-300">
                  DRONE-{drone.id}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-zinc-500 mt-1">
              <div>
                <span className="block text-zinc-600 uppercase tracking-wider">Flight Time</span>
                <span className="text-zinc-300">{drone.flightTime}</span>
              </div>
              <div>
                <span className="block text-zinc-600 uppercase tracking-wider">Coverage</span>
                <span className="text-zinc-300">{drone.coverage}%</span>
              </div>
              <div className="col-span-2">
                <span className="block text-zinc-600 uppercase tracking-wider">Battery at End</span>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${drone.batteryEnd < 20 ? 'bg-red-500' : 'bg-emerald-500'}`} 
                      style={{ width: `${drone.batteryEnd}%` }}
                    />
                  </div>
                  <span className="text-zinc-300">{drone.batteryEnd}%</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-2 px-1">Active Units</div>
      {drones.map((drone) => (
        <button 
          key={drone.id} 
          onClick={() => onSelect?.(drone.id)}
          className={`
            text-left relative group transition-all duration-200
            bg-zinc-900/50 border rounded-lg p-3 flex flex-col gap-2
            ${selectedId === drone.id 
              ? 'border-blue-500/50 bg-blue-500/10 shadow-[0_0_15px_rgba(59,130,246,0.1)]' 
              : 'border-white/5 hover:border-white/10 hover:bg-white/5'
            }
          `}
        >
          <div className="flex justify-between items-center w-full">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${
                drone.status === 'TRACKING' ? 'bg-red-500 animate-pulse' : 
                drone.status === 'IDLE' ? 'bg-zinc-500' : 'bg-emerald-500'
              }`} />
              <span className={`text-sm font-mono font-bold ${selectedId === drone.id ? 'text-blue-200' : 'text-zinc-200'}`}>
                DRONE-{drone.id}
              </span>
            </div>
            <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
              drone.status === 'TRACKING' ? 'bg-red-500/20 text-red-400' : 
              'bg-zinc-800 text-zinc-400'
            }`}>
              {drone.status}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono w-full">
            <Battery className="w-3 h-3" />
            <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full ${drone.battery < 20 ? 'bg-red-500' : 'bg-emerald-500'}`} 
                style={{ width: `${drone.battery}%` }}
              />
            </div>
            <span>{drone.battery}%</span>
          </div>

          {drone.status === 'TRACKING' && (
            <div className="flex items-center gap-2 text-xs text-blue-400 font-mono mt-1">
              <Target className="w-3 h-3" />
              <span>{drone.distance}m to Target</span>
            </div>
          )}

          {drone.status === 'SECURING' && (
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono mt-1">
              <ShieldCheck className="w-3 h-3" />
              <span>{drone.coverage}% Coverage</span>
            </div>
          )}
          
          {selectedId === drone.id && (
            <div className="absolute right-2 bottom-2">
              <MousePointer2 className="w-3 h-3 text-blue-500" />
            </div>
          )}
        </button>
      ))}
    </div>
  );
};
