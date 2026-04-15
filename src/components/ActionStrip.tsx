import React, { useState, useEffect } from 'react';
import { AlertTriangle, ShieldAlert, X, CheckCircle, ChevronRight, Phone, Radio, FileText } from 'lucide-react';
import { SystemMode, ConfidenceLevel } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ActionStripProps {
  mode: SystemMode;
  confidence?: ConfidenceLevel;
  onModeChange: (mode: SystemMode, trigger?: string) => void;
}

export const ActionStrip = ({ mode, confidence, onModeChange }: ActionStripProps) => {
  const [showSafetyConfirm, setShowSafetyConfirm] = useState(false);
  const [safetyTimer, setSafetyTimer] = useState(5);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Auto-collapse in Incident mode
  useEffect(() => {
    if (mode === 'INCIDENT') {
      const timer = setTimeout(() => setIsCollapsed(true), 5000);
      return () => clearTimeout(timer);
    } else {
      setIsCollapsed(false);
    }
  }, [mode]);

  // Safety Timer Logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (showSafetyConfirm && safetyTimer > 0) {
      interval = setInterval(() => setSafetyTimer(prev => prev - 1), 1000);
    } else if (safetyTimer === 0) {
      handleConfirmEscalation();
    }
    return () => clearInterval(interval);
  }, [showSafetyConfirm, safetyTimer]);

  const handleEscalateClick = () => {
    setShowSafetyConfirm(true);
    setSafetyTimer(5);
  };

  const handleConfirmEscalation = () => {
    onModeChange('INCIDENT', 'Manual');
    setShowSafetyConfirm(false);
  };

  const handleCancelEscalation = () => {
    setShowSafetyConfirm(false);
    setSafetyTimer(5);
  };

  if (mode === 'CALM') return null;

  // Collapsed State (Incident Mode)
  if (isCollapsed && mode === 'INCIDENT') {
    return (
      <div className="w-full bg-zinc-950 border-t border-white/10 p-4 flex items-center justify-between relative z-50 shadow-2xl">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-emerald-500">
            <CheckCircle className="w-4 h-4" />
            <span className="font-mono text-sm font-bold tracking-wide">ESCALATION COMPLETE</span>
          </div>
          <div className="h-4 w-px bg-white/10" />
          <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
            <div className="flex items-center gap-2">
              <Phone className="w-3 h-3" />
              <span>POLICE NOTIFIED</span>
            </div>
            <div className="flex items-center gap-2">
              <Radio className="w-3 h-3" />
              <span>TEAMS DEPLOYED</span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => onModeChange('EVIDENCE')}
          className="bg-zinc-800 hover:bg-zinc-700 text-white text-xs px-4 py-2 rounded transition-colors font-mono border border-white/5 flex items-center gap-2"
        >
          <FileText className="w-3 h-3" />
          COMPILE & PROCESS EVIDENCE
        </button>
      </div>
    );
  }

  return (
    <div className="w-full bg-zinc-950 border-t border-white/10 p-4 flex items-center justify-between relative z-50 shadow-2xl">
      <div className="flex items-center gap-4">
        <div className={`p-2 rounded-lg ${mode === 'ALERT' ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-500'}`}>
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-white tracking-wide">
            {mode === 'ALERT' ? 'THREAT DETECTED' : 'INCIDENT ACTIVE'}
          </h3>
          <p className="text-xs text-zinc-400 font-mono">
            {mode === 'ALERT' ? 'Awaiting operator validation' : 'Response teams deployed'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <AnimatePresence mode="wait">
          {showSafetyConfirm ? (
            <motion.div 
              key="confirm"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex items-center gap-4 bg-red-900/20 border border-red-500/30 rounded-lg p-2 pr-4"
            >
              <div className="flex flex-col">
                <span className="text-xs font-bold text-red-400 uppercase tracking-wider">Confirm Escalation</span>
                <span className="text-[10px] text-red-400/70">Notifying Police in {safetyTimer}s...</span>
              </div>
              
              <div className="flex items-center gap-2">
                <button 
                  onClick={handleConfirmEscalation}
                  className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-4 py-2 rounded transition-colors"
                >
                  CONFIRM ESCALATION
                </button>
                <button 
                  onClick={handleCancelEscalation}
                  className="bg-transparent hover:bg-white/5 text-zinc-400 hover:text-white text-xs font-bold px-4 py-2 rounded transition-colors border border-white/10"
                >
                  DO NOT ESCALATE
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="actions"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex items-center gap-3"
            >
              {mode === 'ALERT' && (
                <>
                  <button 
                    className="px-4 py-2 rounded border border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 text-xs font-mono transition-colors"
                    onClick={() => onModeChange('CALM')}
                  >
                    FALSE ALARM
                  </button>
                  <button 
                    onClick={handleEscalateClick}
                    className="group flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-5 py-2 rounded font-bold text-xs tracking-wide transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:shadow-[0_0_30px_rgba(220,38,38,0.5)]"
                  >
                    <AlertTriangle className="w-4 h-4" />
                    ESCALATE NOW (30s)
                  </button>
                </>
              )}
              
              {mode === 'INCIDENT' && (
                <button 
                  onClick={() => onModeChange('EVIDENCE')}
                  className="bg-zinc-800 hover:bg-zinc-700 text-white px-5 py-2 rounded text-xs font-mono transition-colors border border-white/5 flex items-center gap-2"
                >
                  <FileText className="w-3 h-3" />
                  COMPILE & PROCESS EVIDENCE
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
