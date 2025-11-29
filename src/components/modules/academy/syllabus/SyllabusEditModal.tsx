// src/components/modules/academy/syllabus/SyllabusEditModal.tsx
import { useState } from 'react';
import { Settings2, Save } from 'lucide-react';
import SyllabusTabInfo from './SyllabusTabInfo';
import SyllabusTabMaterial from './SyllabusTabMaterial';
import SyllabusTabTask from './SyllabusTabTask';
import SyllabusTabFlashcard from './SyllabusTabFlashcard';

interface SyllabusItem { id: string; week: number; topic: string; date: string | null; room: string | null; }

interface Props {
  item: SyllabusItem;
  subjectId: string;
  onClose: () => void;
  onSave: (topic: string, date: string, room: string) => void;
}

export default function SyllabusEditModal({ item, subjectId, onClose, onSave }: Props) {
  const [popupTab, setPopupTab] = useState<'info' | 'material' | 'task' | 'flashcard'>('info');
  
  // Local state for Info Tab
  const [topic, setTopic] = useState(item.topic);
  const [date, setDate] = useState(item.date ? new Date(item.date).toISOString().split('T')[0] : '');
  const [room, setRoom] = useState(item.room || '');

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />
      <div className="bg-white border border-slate-200 shadow-2xl rounded-2xl w-full max-w-lg relative z-[110] animate-in zoom-in-95 overflow-hidden flex flex-col max-h-[85vh]">
        
        <div className="bg-slate-50 border-b border-slate-100 p-4 flex justify-between items-center">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <Settings2 size={18} /> Pertemuan {item.week}
          </h3>
          <div className="flex gap-1 bg-white border border-slate-200 rounded-lg p-1 overflow-x-auto scrollbar-hide">
            <button onClick={() => setPopupTab('info')} className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all whitespace-nowrap ${popupTab === 'info' ? 'bg-blue-100 text-blue-700' : 'text-slate-500 hover:bg-slate-50'}`}>Info</button>
            <button onClick={() => setPopupTab('material')} className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all whitespace-nowrap ${popupTab === 'material' ? 'bg-blue-100 text-blue-700' : 'text-slate-500 hover:bg-slate-50'}`}>Materi</button>
            <button onClick={() => setPopupTab('task')} className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all whitespace-nowrap ${popupTab === 'task' ? 'bg-blue-100 text-blue-700' : 'text-slate-500 hover:bg-slate-50'}`}>Tugas</button>
            <button onClick={() => setPopupTab('flashcard')} className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all whitespace-nowrap ${popupTab === 'flashcard' ? 'bg-blue-100 text-blue-700' : 'text-slate-500 hover:bg-slate-50'}`}>Hafalan</button>
          </div>
        </div>
        
        <div className="p-6 overflow-y-auto">
          {popupTab === 'info' && (
            <SyllabusTabInfo 
              topic={topic} setTopic={setTopic} 
              date={date} setDate={setDate} 
              room={room} setRoom={setRoom} 
            />
          )}
          {popupTab === 'material' && <SyllabusTabMaterial subjectId={subjectId} syllabusId={item.id} week={item.week} />}
          {popupTab === 'task' && <SyllabusTabTask subjectId={subjectId} syllabusId={item.id} week={item.week} />}
          {popupTab === 'flashcard' && <SyllabusTabFlashcard subjectId={subjectId} syllabusId={item.id} week={item.week} />}
        </div>

        <div className="flex justify-end gap-2 p-4 border-t border-slate-100 bg-slate-50">
          <button onClick={onClose} className="px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-200 rounded-lg transition-colors">Tutup</button>
          {popupTab === 'info' && (
            <button onClick={() => onSave(topic, date, room)} className="px-4 py-2 text-sm font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 shadow-lg shadow-blue-500/20 transition-all">
              <Save size={14} /> Simpan Info
            </button>
          )}
        </div>
      </div>
    </div>
  );
}