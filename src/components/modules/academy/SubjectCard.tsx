// src/components/modules/academy/SubjectCard.tsx
import { useState } from 'react';
import { Book, MoreVertical, User, Clock, MapPin, Edit2, Trash2 } from 'lucide-react';

interface Subject {
  id: string;
  title: string;
  lecturer?: string;
  schedule?: string;
  room?: string;
  syllabus?: { isCompleted: boolean }[];
}

interface Props {
  subject: Subject;
  onClick: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

// WAJIB ADA 'export default' DI SINI
export default function SubjectCard({ subject, onClick, onEdit, onDelete }: Props) {
  const [showMenu, setShowMenu] = useState(false);

  const calculateProgress = () => {
    if (!subject.syllabus || subject.syllabus.length === 0) return 0;
    const completed = subject.syllabus.filter(s => s.isCompleted).length;
    return Math.round((completed / subject.syllabus.length) * 100);
  };

  const progress = calculateProgress();

  return (
    <div 
      onClick={onClick} 
      className="group bg-white border border-slate-200 rounded-2xl p-6 cursor-pointer hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/5 hover:-translate-y-1 transition-all relative overflow-visible flex flex-col h-full"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="flex justify-between items-start mb-5 relative">
        <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-sm">
          <Book size={20} />
        </div>
        
        <div className="relative" onClick={(e) => e.stopPropagation()}>
          <button 
            onClick={() => setShowMenu(!showMenu)} 
            className="text-slate-300 hover:text-slate-600 transition-colors p-1.5 rounded-md hover:bg-slate-100"
          >
            <MoreVertical size={18} />
          </button>

          {showMenu && (
            <div className="absolute right-0 top-8 w-36 bg-white border border-slate-200 rounded-xl shadow-xl z-20 overflow-hidden animate-in zoom-in-95">
              <button 
                onClick={() => { setShowMenu(false); onEdit(); }} 
                className="w-full text-left px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 flex items-center gap-2"
              >
                <Edit2 size={12} /> Edit Info
              </button>
              <button 
                onClick={() => { setShowMenu(false); onDelete(); }} 
                className="w-full text-left px-4 py-2.5 text-xs font-bold text-red-600 hover:bg-red-50 flex items-center gap-2"
              >
                <Trash2 size={12} /> Hapus
              </button>
            </div>
          )}
        </div>
        {showMenu && <div className="fixed inset-0 z-10" onClick={(e) => { e.stopPropagation(); setShowMenu(false); }} />}
      </div>
      
      <h3 className="text-lg font-bold text-slate-800 mb-4 line-clamp-2 min-h-[3.5rem] leading-tight group-hover:text-blue-600 transition-colors">
        {subject.title}
      </h3>
      
      <div className="space-y-2.5 pt-4 border-t border-slate-50 flex-1">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <User size={14} className="text-slate-400" />
          <span className="truncate">{subject.lecturer || "Dosen belum diatur"}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Clock size={14} className="text-slate-400" />
          <span className="truncate">{subject.schedule || "Jadwal belum diatur"}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <MapPin size={14} className="text-slate-400" />
          <span className="truncate">{subject.room || "Ruangan (-)"}</span>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex justify-between text-[10px] text-slate-400 mb-1 font-medium">
          <span>Silabus</span>
          <span className={progress === 100 ? 'text-green-600 font-bold' : ''}>{progress}%</span>
        </div>
        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-1000 ${progress === 100 ? 'bg-green-500' : 'bg-blue-600'}`} 
            style={{ width: `${progress}%` }} 
          />
        </div>
      </div>
    </div>
  );
}