// src/components/layout/Sidebar.tsx
import { NavLink } from "react-router-dom";
import { LayoutDashboard, BookOpen, BrainCircuit, Briefcase, BarChart2, Settings, User, Zap, Hexagon } from "lucide-react";
import { cn } from "../../utils/cn";
import { useGameStore } from "../../store/useGameStore";

export default function Sidebar() {
  const { level, xp, setFocusing, userName, userTitle } = useGameStore();
  const xpNeeded = level * 100;
  const progressPercent = Math.min((xp / xpNeeded) * 100, 100);

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/" },
    { icon: BookOpen, label: "Akademik", path: "/academy" },
    { icon: BrainCircuit, label: "Catatan", path: "/learning" },
    { icon: Briefcase, label: "Karir", path: "/career" },
    { icon: BarChart2, label: "Statistik", path: "/stats" },
  ];

  return (
    <aside className="w-72 h-screen bg-white border-r border-slate-100 flex flex-col flex-shrink-0 z-30 shadow-xl shadow-blue-900/5">
      
      {/* Brand Header */}
      <div className="p-8 pb-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/30">
            <Hexagon size={24} fill="currentColor" />
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight text-slate-900 leading-none">Isomer</h1>
            <span className="text-xs text-blue-600 font-bold tracking-[0.2em] uppercase">think</span>
          </div>
        </div>

        {/* Kartu User (Desain Baru: Minimalis) */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400">
               <User size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-800 truncate">{userName}</p>
              <p className="text-[10px] text-slate-500 truncate font-medium uppercase tracking-wide text-blue-600">{userTitle}</p>
            </div>
          </div>
          
          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px] text-slate-500 font-bold">
              <span>LVL {level}</span>
              <span>{Math.floor(progressPercent)}%</span>
            </div>
            <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-blue-600 transition-all duration-500 rounded-full" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>
        </div>

        {/* Tombol Fokus (High Contrast) */}
        <button 
          onClick={() => setFocusing(true)} 
          className="w-full group relative overflow-hidden rounded-xl bg-slate-900 text-white p-[1px] transition-transform active:scale-95 shadow-lg shadow-slate-900/20"
        >
          <div className="relative flex items-center justify-center gap-2 bg-slate-900 h-full px-4 py-3 rounded-xl">
            <Zap size={18} className="text-yellow-400 fill-yellow-400 animate-pulse" /> 
            <span className="text-sm font-bold">Mulai Fokus</span>
          </div>
        </button>
      </div>

      {/* Navigasi Utama */}
      <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
        <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Menu Utama</p>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-bold transition-all duration-200",
              isActive 
                ? "bg-blue-50 text-blue-700 shadow-sm ring-1 ring-blue-100" 
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            {({ isActive }) => (
              <>
                <item.icon 
                  size={20} 
                  className={cn("transition-colors", isActive ? "text-blue-600" : "text-slate-400 group-hover:text-slate-600")} 
                  strokeWidth={isActive ? 2.5 : 2}
                />
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 mt-auto border-t border-slate-100">
        <NavLink to="/settings" className={({ isActive }) => cn(
          "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all", 
          isActive ? "bg-slate-100 text-slate-900" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
        )}>
          <Settings size={18} />
          <span>Pengaturan</span>
        </NavLink>
      </div>
    </aside>
  );
}