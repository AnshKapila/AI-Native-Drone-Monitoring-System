import React, { useState, useEffect } from 'react';
import { Play, Pause, AlertTriangle, CheckCircle } from 'lucide-react';

interface TimelineScrubberProps {
  onProgressChange?: (progress: number) => void;
}

export const TimelineScrubber = ({ onProgressChange }: TimelineScrubberProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => {
          const next = prev + 0.5;
          if (next >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return next;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    onProgressChange?.(progress);
  }, [progress, onProgressChange]);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setProgress(val);
    setIsPlaying(false);
  };

  const jumpTo = (val: number) => {
    setProgress(val);
    setIsPlaying(false);
  };

  const formatTime = (p: number) => {
    const totalSeconds = 120; // 2 minute incident
    const currentSeconds = Math.floor((p / 100) * totalSeconds);
    const mins = Math.floor(currentSeconds / 60);
    const secs = currentSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full bg-zinc-900/50 border border-white/5 rounded-xl p-4 flex flex-col gap-3">
      {/* Controls & Time */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-500 hover:bg-blue-400 text-white transition-colors"
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
          </button>
          <div className="font-mono text-xl font-bold text-blue-400 w-16 text-center">
            {formatTime(progress)}
          </div>
        </div>
        
        <div className="flex gap-2">
           <button onClick={() => jumpTo(15)} className="px-2 py-1 bg-zinc-800 hover:bg-zinc-700 rounded text-[10px] font-mono text-zinc-400 flex items-center gap-1 transition-colors">
             <AlertTriangle className="w-3 h-3 text-yellow-500" />
             DETECTION
           </button>
           <button onClick={() => jumpTo(45)} className="px-2 py-1 bg-zinc-800 hover:bg-zinc-700 rounded text-[10px] font-mono text-zinc-400 flex items-center gap-1 transition-colors">
             <AlertTriangle className="w-3 h-3 text-red-500" />
             ESCALATION
           </button>
           <button onClick={() => jumpTo(85)} className="px-2 py-1 bg-zinc-800 hover:bg-zinc-700 rounded text-[10px] font-mono text-zinc-400 flex items-center gap-1 transition-colors">
             <CheckCircle className="w-3 h-3 text-emerald-500" />
             POLICE ARRIVAL
           </button>
        </div>
      </div>

      {/* Scrubber Track */}
      <div className="relative h-8 flex items-center group">
        {/* Background Track */}
        <div className="absolute inset-x-0 h-1 bg-zinc-800 rounded-full overflow-hidden">
          <div className="h-full bg-blue-500/30 w-full" />
        </div>
        
        {/* Progress Fill */}
        <div 
          className="absolute left-0 h-1 bg-blue-500 rounded-full pointer-events-none"
          style={{ width: `${progress}%` }}
        />

        {/* Markers */}
        <div className="absolute left-[15%] w-0.5 h-3 bg-yellow-500/50 top-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute left-[45%] w-0.5 h-3 bg-red-500/50 top-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute left-[85%] w-0.5 h-3 bg-emerald-500/50 top-1/2 -translate-y-1/2 pointer-events-none" />

        {/* Input Range */}
        <input 
          type="range" 
          min="0" 
          max="100" 
          step="0.1"
          value={progress}
          onChange={handleSeek}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        
        {/* Thumb (Visual Only) */}
        <div 
          className="absolute w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow pointer-events-none transition-transform group-hover:scale-125"
          style={{ left: `${progress}%`, transform: 'translateX(-50%)' }}
        />
      </div>
    </div>
  );
};
