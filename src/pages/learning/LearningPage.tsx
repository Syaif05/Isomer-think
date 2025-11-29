// src/pages/learning/LearningPage.tsx
import { useEffect, useState } from 'react';
import { Search, StickyNote, BookOpen, Clock } from 'lucide-react';
import NoteEditor from '../../components/modules/NoteEditor';
import { useGameStore } from '../../store/useGameStore';
import { useUIStore } from '../../store/useUIStore';

// Tipe Data
interface NoteWithSubject {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
  subject: {
    title: string;
    color: string;
  };
}

export default function LearningPage() {
  const { addXP } = useGameStore();
  const { showDialog } = useUIStore();
  
  const [notes, setNotes] = useState<NoteWithSubject[]>([]);
  const [search, setSearch] = useState('');
  const [selectedNote, setSelectedNote] = useState<NoteWithSubject | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    if (window.api) {
      const data = await window.api.getAllNotes();
      setNotes(data);
    }
  };

  const handleSave = async (title: string, content: string, id?: string) => {
    if (!selectedNote || !window.api) return;
    await window.api.saveNote('ignore', title, content, id); 
    
    setIsEditing(false);
    loadNotes();
    showDialog({ title: 'Tersimpan', message: 'Perubahan catatan berhasil disimpan.', type: 'success' });
  };

  const handleDelete = (id: string) => {
    showDialog({
      title: 'Hapus Catatan?',
      message: 'Catatan akan dihapus permanen.',
      type: 'danger',
      onConfirm: async () => {
        if (window.api) {
          await window.api.deleteNote(id);
          setIsEditing(false);
          loadNotes();
        }
      }
    });
  };

  // Filter pencarian
  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(search.toLowerCase()) || 
    n.content.toLowerCase().includes(search.toLowerCase()) ||
    n.subject.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto h-full flex flex-col">
      {isEditing && selectedNote ? (
        <div className="flex-1 bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
           <NoteEditor 
             note={selectedNote} 
             onSave={handleSave} 
             onCancel={() => setIsEditing(false)} 
             onDelete={handleDelete}
           />
        </div>
      ) : (
        <>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Perpustakaan Catatan</h1>
              <p className="text-slate-500 mt-1">Kumpulan seluruh ilmu dan rangkuman belajarmu.</p>
            </div>
            
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={18} className="text-slate-400 group-focus-within:text-blue-500 transition-colors" />
              </div>
              <input 
                type="text" 
                placeholder="Cari catatan atau mata kuliah..." 
                className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm w-full md:w-80 focus:ring-2 focus:ring-blue-500 outline-none shadow-sm transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {notes.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50/50 m-4">
              <StickyNote size={64} className="mb-4 opacity-50" />
              <p className="text-lg font-medium text-slate-600">Belum ada catatan</p>
              {/* PERBAIKAN DI BAWAH INI: Menggunakan &gt; */}
              <p className="text-sm">Buat catatan melalui menu Akademik &gt; Mata Kuliah.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-10">
              {filteredNotes.map((note) => (
                <div 
                  key={note.id}
                  onClick={() => { setSelectedNote(note); setIsEditing(true); }}
                  className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 hover:-translate-y-1 transition-all cursor-pointer group flex flex-col h-56"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-blue-600 mb-3 uppercase tracking-wide">
                    <BookOpen size={14} />
                    <span className="truncate">{note.subject.title}</span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors">
                    {note.title}
                  </h3>
                  
                  <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 mb-4 flex-1">
                    {note.content || "Tidak ada konten..."}
                  </p>
                  
                  <div className="flex items-center gap-2 text-[10px] font-medium text-slate-400 pt-4 border-t border-slate-50">
                    <Clock size={12} />
                    <span>Diupdate {new Date(note.updatedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}