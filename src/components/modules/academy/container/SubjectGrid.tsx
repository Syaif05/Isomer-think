import { Book, User, Clock, MapPin, Share2, Edit2, Trash2, MoreVertical } from 'lucide-react';
import { useState } from 'react';

interface Subject {
  id: string; title: string; lecturer?: string; schedule?: string; room?: string; color?: string; syllabus?: { isCompleted: boolean }[];
}

interface Props {
  subjects: Subject[];
  onSelect: (s: Subject) => void;
  onShare: (s: Subject) => void;
  onEdit: (s: Subject) => void;
  onDelete: (s: Subject) => void;
}

const COLOR_MAP: any = {
  blue: { bg: 'bg-blue-50', text: 'text-blue-600', bar: 'bg-blue-500', grad: 'from-blue-500 to-cyan-500' },
  green: { bg: 'bg-emerald-50', text: 'text-emerald-600', bar: 'bg-emerald-500', grad: 'from-emerald-500 to-teal-500' },
  purple: { bg: 'bg-violet-50', text: 'text-violet-600', bar: 'bg-violet-500', grad: 'from-violet-500 to-fuchsia-500' },
  orange: { bg: 'bg-orange-50', text: 'text-orange-600', bar: 'bg-orange-500', grad: 'from-orange-500 to-amber-500' },
  red: { bg: 'bg-rose-50', text: 'text-rose-600', bar: 'bg-rose-500', grad: 'from-rose-500 to-pink-500' },
  slate: { bg: 'bg-slate-100', text: 'text-slate-600', bar: 'bg-slate-500', grad: 'from-slate-500 to-gray-500' },
  
  // NEW COLORS
  cyan: { bg: 'bg-cyan-50', text: 'text-cyan-600', bar: 'bg-cyan-500', grad: 'from-cyan-500 to-sky-500' },
  teal: { bg: 'bg-teal-50', text: 'text-teal-600', bar: 'bg-teal-500', grad: 'from-teal-500 to-green-500' },
  lime: { bg: 'bg-lime-50', text: 'text-lime-600', bar: 'bg-lime-500', grad: 'from-lime-500 to-green-500' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-600', bar: 'bg-amber-500', grad: 'from-amber-500 to-orange-500' },
  indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', bar: 'bg-indigo-500', grad: 'from-indigo-500 to-violet-500' },
  pink: { bg: 'bg-pink-50', text: 'text-pink-600', bar: 'bg-pink-500', grad: 'from-pink-500 to-rose-500' },
};

export default function SubjectGrid({ subjects, onSelect, onShare, onEdit, onDelete }: Props) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {subjects.map((subject) => {
        const theme = COLOR_MAP[subject.color || 'blue'] || COLOR_MAP['blue'];
        const progress = subject.syllabus && subject.syllabus.length > 0 
          ? Math.round((subject.syllabus.filter(s => s.isCompleted).length / subject.syllabus.length) * 100) 
          : 0;

        return (
          <div 
            key={subject.id} 
            onClick={() => onSelect(subject)}
            className="group bg-white border border-slate-200 rounded-2xl p-6 cursor-pointer hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all relative overflow-visible flex flex-col h-full"
          >
            <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${theme.grad} opacity-80 rounded-t-2xl`} />
            
            <div className="flex justify-between items-start mb-5 relative">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${theme.bg} ${theme.text}`}>
                <Book size={20} />
              </div>
              
              <div className="flex gap-1" onClick={e => e.stopPropagation()}>
                <button onClick={() => onShare(subject)} className="p-2 rounded-lg text-slate-300 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                  <Share2 size={16} />
                </button>
                
                <div className="relative">
                  <button onClick={() => setActiveMenu(activeMenu === subject.id ? null : subject.id)} className="p-2 rounded-lg text-slate-300 hover:text-slate-600 hover:bg-slate-100 transition-colors">
                    <MoreVertical size={16} />
                  </button>
                  
                  {activeMenu === subject.id && (
                    <div className="absolute right-0 top-8 w-32 bg-white border border-slate-200 rounded-xl shadow-xl z-20 overflow-hidden animate-in zoom-in-95">
                      <button onClick={() => { setActiveMenu(null); onEdit(subject); }} className="w-full text-left px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 flex items-center gap-2">
                        <Edit2 size={12} /> Edit
                      </button>
                      <button onClick={() => { setActiveMenu(null); onDelete(subject); }} className="w-full text-left px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 flex items-center gap-2">
                        <Trash2 size={12} /> Hapus
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {activeMenu === subject.id && <div className="fixed inset-0 z-10" onClick={(e) => { e.stopPropagation(); setActiveMenu(null); }} />}
            
            <h3 className="text-lg font-bold text-slate-800 mb-4 line-clamp-2 min-h-[3.5rem] leading-tight">{subject.title}</h3>
            
            <div className="space-y-2.5 pt-4 border-t border-slate-50 flex-1">
              <div className="flex items-center gap-2 text-xs text-slate-500"><User size={14} /><span className="truncate">{subject.lecturer || "Dosen (-)"}</span></div>
              <div className="flex items-center gap-2 text-xs text-slate-500"><Clock size={14} /><span className="truncate">{subject.schedule || "Jadwal (-)"}</span></div>
              <div className="flex items-center gap-2 text-xs text-slate-500"><MapPin size={14} /><span className="truncate">{subject.room || "Ruangan (-)"}</span></div>
            </div>

            <div className="mt-5">
              <div className="flex justify-between text-[10px] text-slate-400 mb-1 font-medium">
                <span>Progress</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full transition-all duration-1000 ${theme.bar}`} style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}