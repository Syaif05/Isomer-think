// src/pages/academy/SemesterCard.tsx
import { Folder, GraduationCap, ChevronRight, Share2, Loader2, MoreVertical, Trash2, Edit2 } from 'lucide-react';
import { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { useUIStore } from '../../store/useUIStore';

interface Props {
  id: string; title: string; subjectCount: number; type: string;
  onClick: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function SemesterCard({ id, title, subjectCount, type, onClick, onEdit, onDelete }: Props) {
  const { userName } = useGameStore();
  const { showDialog } = useUIStore();
  const [isExporting, setIsExporting] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const handleExport = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.api || isExporting) return;
    setIsExporting(true);
    try {
      const success = await window.api.exportSemester(id, userName);
      if (success) showDialog({ title: 'Export Berhasil', message: `Template "${title}" berhasil disimpan.`, type: 'success' });
    } catch (error) {
      showDialog({ title: 'Export Gagal', message: 'Terjadi kesalahan.', type: 'danger' });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div onClick={onClick} className="group relative bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-xl hover:shadow-blue-900/5 hover:-translate-y-1 transition-all cursor-pointer overflow-visible">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="flex justify-between items-start mb-5 relative">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${type === 'SEMESTER' ? 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white' : 'bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white'}`}>
          {type === 'SEMESTER' ? <GraduationCap size={24} /> : <Folder size={24} />}
        </div>
        
        <div className="flex gap-2 relative" onClick={e => e.stopPropagation()}>
          <div className="bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200 h-fit">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{type}</span>
          </div>
          
          <button onClick={handleExport} disabled={isExporting} className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors" title="Share Template">
            {isExporting ? <Loader2 size={18} className="animate-spin" /> : <Share2 size={18} />}
          </button>

          {/* Menu Dropdown */}
          <div className="relative">
            <button onClick={() => setShowMenu(!showMenu)} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors">
              <MoreVertical size={18} />
            </button>
            
            {showMenu && (
              <div className="absolute right-0 top-8 w-32 bg-white border border-slate-200 rounded-xl shadow-xl z-20 overflow-hidden animate-in zoom-in-95">
                <button onClick={() => { setShowMenu(false); onEdit(); }} className="w-full text-left px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 flex items-center gap-2">
                  <Edit2 size={12} /> Edit Nama
                </button>
                <button onClick={() => { setShowMenu(false); onDelete(); }} className="w-full text-left px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 flex items-center gap-2">
                  <Trash2 size={12} /> Hapus
                </button>
              </div>
            )}
          </div>
          {/* Overlay to close menu */}
          {showMenu && <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />}
        </div>
      </div>
      
      <h3 className="font-bold text-slate-900 text-xl mb-1 truncate">{title}</h3>
      <p className="text-sm text-slate-500 mb-6 font-medium">{subjectCount} Mata Kuliah</p>
      
      <div className="flex items-center text-sm font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300">
        Buka Detail <ChevronRight size={16} className="ml-1" />
      </div>
    </div>
  );
}