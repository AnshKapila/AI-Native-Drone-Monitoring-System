import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronUp, ChevronDown, Radio, Thermometer, Eye, Activity } from 'lucide-react';

export const SensorPanel = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const sensors = [
    { id: 'S-01', type: 'MOTION', status: 'ACTIVE', location: 'North Gate' },
    { id: 'S-02', type: 'THERMAL', status: 'ACTIVE', location: 'Perimeter A' },
    { id: 'S-03', type: 'OPTICAL', status: 'ACTIVE', location: 'Main Entrance' },
    { id: 'S-04', type: 'SEISMIC', status: 'STANDBY', location: 'Underground' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 flex flex-col items-center">
      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="bg-zinc-900 border-t border-x border-white/10 rounded-t-xl px-6 py-2 flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
      >
        {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        SENSOR ARRAY STATUS
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="w-full bg-zinc-900/95 backdrop-blur-md border-t border-white/10 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto p-6 grid grid-cols-4 gap-4">
              {sensors.map((sensor) => (
                <div key={sensor.id} className="bg-zinc-950/50 border border-white/5 p-4 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${sensor.status === 'ACTIVE' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-zinc-800 text-zinc-500'}`}>
                      {sensor.type === 'MOTION' && <Activity className="w-4 h-4" />}
                      {sensor.type === 'THERMAL' && <Thermometer className="w-4 h-4" />}
                      {sensor.type === 'OPTICAL' && <Eye className="w-4 h-4" />}
                      {sensor.type === 'SEISMIC' && <Radio className="w-4 h-4" />}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-zinc-300">{sensor.id} // {sensor.type}</div>
                      <div className="text-[10px] font-mono text-zinc-500">{sensor.location}</div>
                    </div>
                  </div>
                  <div className={`text-[10px] font-mono px-2 py-1 rounded ${sensor.status === 'ACTIVE' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-zinc-800 text-zinc-500'}`}>
                    {sensor.status}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
