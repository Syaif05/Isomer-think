// src/pages/dashboard/DashboardPage.tsx
import { Zap, CheckCircle, Clock, Trophy } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';

export default function DashboardPage() {
  const { level, xp, totalTasksCompleted, totalFocusMinutes, userName } = useGameStore();

  const xpNeeded = level * 100;
  const progress = Math.min((xp / xpNeeded) * 100, 100);
  const totalXpEarned = xp + ((level - 1) * 100);

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-10">
      <div className="bg-blue-600 rounded-3xl p-8 md:p-10 text-white shadow-xl shadow-blue-600/20 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight">Selamat Datang, {userName}!</h1>
            <p className="text-blue-100 max-w-xl text-lg leading-relaxed">
              Siap untuk produktif hari ini? Selesaikan tugas dan jaga fokusmu untuk mencapai level berikutnya.
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 min-w-[280px] border border-white/20">
            <div className="flex justify-between items-end mb-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-blue-200">Current Level</span>
                <div className="text-3xl font-bold flex items-center gap-2 mt-1">
                  <Trophy size={28} className="text-yellow-300 fill-yellow-300" />
                  {level}
                </div>
              </div>
              <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-lg">{xp} / {xpNeeded} XP</span>
            </div>
            <div className="h-3 w-full bg-black/20 rounded-full overflow-hidden backdrop-blur-sm">
              <div 
                className="h-full bg-yellow-400 transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(250,204,21,0.6)]" 
                style={{ width: `${progress}%` }} 
              />
            </div>
          </div>
        </div>
        
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-900/20 rounded-full translate-y-1/3 -translate-x-1/4 blur-3xl" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Clock size={24} />
          </div>
          <h3 className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Total Fokus</h3>
          <p className="text-4xl font-bold text-slate-800 tracking-tight">{totalFocusMinutes} <span className="text-base font-normal text-slate-400">Menit</span></p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <CheckCircle size={24} />
          </div>
          <h3 className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Tugas Selesai</h3>
          <p className="text-4xl font-bold text-slate-800 tracking-tight">{totalTasksCompleted} <span className="text-base font-normal text-slate-400">Tugas</span></p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
          <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Zap size={24} />
          </div>
          <h3 className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Total XP</h3>
          <p className="text-4xl font-bold text-slate-800 tracking-tight">{totalXpEarned} <span className="text-base font-normal text-slate-400">XP</span></p>
        </div>
      </div>
    </div>
  );
}