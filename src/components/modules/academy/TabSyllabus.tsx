// src/components/modules/academy/TabSyllabus.tsx
import { useEffect, useState } from 'react';
import { CheckCircle2, Circle, Calendar, MapPin, Settings2 } from 'lucide-react';
import { useGameStore } from '../../../store/useGameStore';
import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import SyllabusEditModal from './syllabus/SyllabusEditModal';

interface SyllabusItem { id: string; week: number; topic: string; isCompleted: boolean; date: string | null; room: string | null; }
interface Props { subjectId: string; }

export default function TabSyllabus({ subjectId }: Props) {
  const { addXP } = useGameStore();
  const [syllabus, setSyllabus] = useState<SyllabusItem[]>([]);
  const [editingItem, setEditingItem] = useState<SyllabusItem | null>(null);

  useEffect(() => { load(); }, [subjectId]);

  const load = async () => {
    if (window.api) {
      const details = await window.api.getSubjectDetails(subjectId);
      if (details && details.syllabus) setSyllabus(details.syllabus);
    }
  };

  const handleToggle = async (item: SyllabusItem, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.api) return;
    const newState = !item.isCompleted;
    if (newState) addXP(5); else addXP(-5);
    setSyllabus(prev => prev.map(p => p.id === item.id ? { ...p, isCompleted: newState } : p));
    await window.api.toggleSyllabus(item.id, newState);
  };

  const handleSaveInfo = async (topic: string, dateStr: string, room: string) => {
    if (!editingItem || !window.api) return;
    const dateObj = dateStr ? new Date(dateStr) : null;
    await window.api.updateSyllabusDetail(editingItem.id, topic, dateObj, room);
    setEditingItem(null);
    load();
  };

  return (
    <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2 pb-10">
      <div className="space-y-2">
        {syllabus.map((item) => {
          const isExam = item.week === 8 || item.week === 14;
          const examLabel = item.week === 8 ? 'UTS' : item.week === 14 ? 'UAS' : '';
          const examColor = item.week === 8 ? 'bg-orange-50 border-orange-200' : 'bg-red-50 border-red-200';

          return (
            <div 
              key={item.id} 
              onClick={() => setEditingItem(item)}
              className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all group relative overflow-hidden ${
                isExam ? examColor : (item.isCompleted ? 'bg-green-50 border-green-100' : 'bg-white border-slate-100 hover:border-blue-300 hover:shadow-sm')
              }`}
            >
              {isExam && (
                <div className={`absolute right-0 top-0 px-2 py-1 rounded-bl-lg text-[10px] font-bold text-white ${item.week === 8 ? 'bg-orange-500' : 'bg-red-500'}`}>
                  {examLabel}
                </div>
              )}

              <button onClick={(e) => handleToggle(item, e)} className={`transition-colors ${item.isCompleted ? 'text-green-500' : 'text-slate-300 hover:text-blue-500'}`}>
                {item.isCompleted ? <CheckCircle2 size={24} className="fill-green-100" /> : <Circle size={24} />}
              </button>
              
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${item.isCompleted ? 'text-green-600' : 'text-slate-400'}`}>Pertemuan {item.week}</p>
                    {isExam && <span className="text-[10px] font-bold text-slate-500 bg-white/50 px-1.5 rounded border border-slate-200">Ujian</span>}
                  </div>
                  {item.date && (
                    <div className="flex items-center gap-1 text-[10px] bg-white/80 text-slate-500 px-2 py-0.5 rounded-full font-medium border border-slate-200">
                      <Calendar size={10} />
                      {format(new Date(item.date), 'dd MMM', { locale: idLocale })}
                    </div>
                  )}
                </div>
                <p className={`font-medium text-sm ${item.isCompleted ? 'text-green-800 line-through' : 'text-slate-700'}`}>{item.topic}</p>
                {item.room && (
                  <div className="flex items-center gap-1 text-[10px] text-blue-600 mt-1 font-bold bg-blue-50 inline-block px-2 py-0.5 rounded">
                    <MapPin size={10} /> {item.room}
                  </div>
                )}
              </div>
              <Settings2 size={16} className="text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          );
        })}
      </div>

      {editingItem && (
        <SyllabusEditModal 
          item={editingItem} 
          subjectId={subjectId} 
          onClose={() => setEditingItem(null)} 
          onSave={handleSaveInfo} 
        />
      )}
    </div>
  );
}