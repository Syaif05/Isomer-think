// src/components/modules/FocusTimerModal.tsx
import { useState, useEffect } from 'react';
import { X, Play, Pause, Square, Zap } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';

export default function FocusTimerModal() {
  const { isFocusing, setFocusing, addXP, addFocusMinutes } = useGameStore();
  const [duration, setDuration] = useState(25);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    setTimeLeft(duration * 60);
  }, [duration]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((p) => p - 1), 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      handleFinish();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const handleFinish = async () => {
    const xpGained = Math.floor(duration * 2); // 2 XP per menit
    
    addXP(xpGained);
    addFocusMinutes(duration);
    
    if (window.api) {
      await window.api.logSession(duration);
    }

    alert(`Fokus Selesai! +${xpGained} XP 🚀`);
    setFocusing(false);
    setIsActive(false);
    setDuration(25);
  };

  const stopTimer = () => {
    if (confirm("Yakin berhenti? Progress akan hilang.")) {
      setIsActive(false);
      setFocusing(false);
      setDuration(25);
    }
  };

  const handleManualChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    if (!isNaN(val) && val > 0 && val <= 180) {
      setDuration(val);
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  if (!isFocusing) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-zinc-900/95 flex flex-col items-center justify-center text-white animate-in fade-in duration-300">
      <div className="absolute top-8 right-8">
        <button onClick={stopTimer} className="p-3 hover:bg-white/10 rounded-full transition-colors"><X size={24} /></button>
      </div>

      <div className="mb-8 flex items-center gap-3 bg-blue-500/20 px-4 py-2 rounded-full border border-blue-500/30 text-blue-300">
        <Zap size={18} /> <span className="font-medium tracking-wide text-sm">FOCUS MODE</span>
      </div>

      <div className="text-[120px] font-bold font-mono tracking-tighter leading-none mb-8 transition-all">
        {formatTime(timeLeft)}
      </div>

      {!isActive && (
        <div className="flex flex-col items-center gap-6 mb-10 w-full max-w-sm">
          <div className="flex gap-3 justify-center w-full">
            {[15, 25, 50].map((m) => (
              <button
                key={m}
                onClick={() => setDuration(m)}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                  duration === m 
                    ? 'bg-blue-600 border-blue-600 text-white' 
                    : 'border-zinc-700 text-zinc-400 hover:border-zinc-500'
                }`}
              >
                {m}m
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 w-full px-8">
            <div className="h-px bg-zinc-800 flex-1" />
            <span className="text-xs text-zinc-500 font-medium uppercase">Manual</span>
            <div className="h-px bg-zinc-800 flex-1" />
          </div>

          <div className="flex items-center gap-3 bg-zinc-800/50 px-4 py-2 rounded-xl border border-zinc-700/50">
            <span className="text-sm text-zinc-400">Atur Durasi:</span>
            <input 
              type="number" 
              min="1" 
              max="180"
              value={duration}
              onChange={handleManualChange}
              className="w-16 bg-transparent text-center font-bold text-white border-b border-zinc-500 focus:border-blue-500 focus:outline-none py-1"
            />
            <span className="text-sm text-zinc-400">Menit</span>
          </div>
        </div>
      )}

      <div className="flex items-center gap-6">
        <button 
          onClick={() => setIsActive(!isActive)} 
          className="w-16 h-16 bg-white text-zinc-900 rounded-full flex items-center justify-center hover:scale-105 transition-transform"
        >
          {isActive ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
        </button>
        
        {isActive && (
          <button 
            onClick={stopTimer} 
            className="w-16 h-16 bg-red-500/20 text-red-400 border border-red-500/30 rounded-full flex items-center justify-center hover:bg-red-500/30 transition-colors"
          >
            <Square size={24} fill="currentColor" />
          </button>
        )}
      </div>

      <p className="mt-12 text-zinc-500 text-sm animate-pulse">
        {isActive ? "Tetap fokus. Jangan buka aplikasi lain." : "Pilih durasi dan tekan Play."}
      </p>
    </div>
  );
}