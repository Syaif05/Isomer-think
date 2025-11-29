// src/components/modules/academy/TabNotes.tsx
import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import NoteEditor from '../NoteEditor';
import { useGameStore } from '../../../store/useGameStore';
import { useUIStore } from '../../../store/useUIStore';

interface Props { subjectId: string; subjectTitle: string; }

export default function TabNotes({ subjectId, subjectTitle }: Props) {
  const { addXP } = useGameStore();
  const { showDialog } = useUIStore();
  const [notes, setNotes] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedNote, setSelectedNote] = useState<any>(undefined);

  useEffect(() => { load(); }, [subjectId]);
  const load = async () => window.api && setNotes(await window.api.getNotes(subjectId));

  const handleSave = async (title: string, content: string, id?: string) => {
    if (!window.api) return;
    await window.api.saveNote(subjectId, title, content, id);
    if (!id) addXP(10);
    setIsEditing(false); load();
  };

  const handleDelete = (id: string) => {
    showDialog({
      title: 'Hapus Catatan', message: 'Tidak bisa dikembalikan.', type: 'danger',
      onConfirm: async () => { await window.api.deleteNote(id); setIsEditing(false); load(); }
    });
  };

  if (isEditing) return <NoteEditor note={selectedNote} onSave={handleSave} onCancel={() => setIsEditing(false)} onDelete={handleDelete} />;

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
      <button onClick={() => { setSelectedNote(undefined); setIsEditing(true); }} className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-xl text-sm font-bold hover:bg-slate-800 shadow-lg shadow-slate-900/10">
        <Plus size={18} /> Buat Catatan Baru
      </button>
      <div className="grid grid-cols-2 gap-4">
        {notes.map((note) => (
          <div key={note.id} onClick={() => { setSelectedNote(note); setIsEditing(true); }} className="p-5 border border-slate-200 rounded-2xl hover:border-blue-400 hover:shadow-lg cursor-pointer transition-all bg-white h-40 flex flex-col">
            <h4 className="font-bold text-slate-800 mb-2 truncate">{note.title}</h4>
            <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed flex-1">{note.content || "Kosong..."}</p>
            <p className="text-[10px] font-medium text-slate-400 mt-2 text-right">{new Date(note.updatedAt).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}