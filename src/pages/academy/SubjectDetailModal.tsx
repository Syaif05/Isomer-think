// src/pages/academy/SubjectDetailModal.tsx
import { useEffect, useState } from 'react';
import { X, FileText, Upload, ExternalLink, CheckSquare, Trash2, StickyNote, Plus } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { useUIStore } from '../../store/useUIStore'; // 1. Import UI Store
import NoteEditor from '../../components/modules/NoteEditor';

// --- Definisi Tipe Data Manual ---
interface Subject { id: string; title: string; color: string; lecturer?: string; room?: string; schedule?: string; }
interface FileRecord { id: string; name: string; path: string; type: string; }
interface TaskRecord { id: string; title: string; status: string; deadline?: string; }
interface NoteRecord { id: string; title: string; content: string; updatedAt: string; }
// --------------------------------

interface Props {
  subject: Subject;
  onClose: () => void;
}

export default function SubjectDetailModal({ subject, onClose }: Props) {
  const { addXP, incrementTaskCount } = useGameStore();
  const { showDialog } = useUIStore(); // 2. Init Dialog
  
  const [activeTab, setActiveTab] = useState<'files' | 'tasks' | 'notes'>('files');
  const [files, setFiles] = useState<FileRecord[]>([]);
  const [tasks, setTasks] = useState<TaskRecord[]>([]);
  const [notes, setNotes] = useState<NoteRecord[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [selectedNote, setSelectedNote] = useState<NoteRecord | undefined>(undefined);

  useEffect(() => {
    if (activeTab === 'files') loadFiles();
    if (activeTab === 'tasks') loadTasks();
    if (activeTab === 'notes') loadNotes();
  }, [subject.id, activeTab]);

  const loadFiles = async () => window.api && setFiles(await window.api.getFiles(subject.id));
  const loadTasks = async () => window.api && setTasks(await window.api.getTasks(subject.id));
  const loadNotes = async () => window.api && setNotes(await window.api.getNotes(subject.id));

  const handleUpload = async () => {
    if (!window.api) return;
    const file = await window.api.selectFile();
    if (file) {
      await window.api.addFile(subject.id, file.path, file.name);
      loadFiles();
    }
  };
  const handleOpenFile = async (path: string) => window.api?.openFile(path);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim() || !window.api) return;
    await window.api.createTask(subject.id, newTaskTitle);
    setNewTaskTitle('');
    loadTasks();
  };

  const handleToggleTask = async (task: TaskRecord) => {
    if (!window.api) return;
    if (task.status === 'TODO') {
        addXP(15);
        incrementTaskCount();
    }
    await window.api.toggleTask(task.id, task.status);
    loadTasks();
  };

  const handleDeleteTask = (taskId: string) => {
    // Ganti confirm biasa dengan Isomer Dialog
    showDialog({
      title: 'Hapus Tugas?',
      message: 'Tugas ini akan dihapus permanen dari daftar.',
      type: 'danger',
      onConfirm: async () => {
        if (window.api) {
          await window.api.deleteTask(taskId);
          loadTasks();
        }
      }
    });
  };

  const handleSaveNote = async (title: string, content: string, id?: string) => {
    if (!window.api) return;
    await window.api.saveNote(subject.id, title, content, id);
    if (!id) {
        addXP(10);
        showDialog({ title: 'Catatan Disimpan', message: 'Teruslah mencatat untuk memperkuat ingatan!', type: 'success' });
    }
    setIsEditingNote(false);
    loadNotes();
  };

  const handleDeleteNote = (id: string) => {
    showDialog({
      title: 'Hapus Catatan?',
      message: 'Catatan yang dihapus tidak dapat dikembalikan.',
      type: 'danger',
      onConfirm: async () => {
        if (window.api) {
          await window.api.deleteNote(id);
          setIsEditingNote(false);
          loadNotes();
        }
      }
    });
  };

  const openEditor = (note?: NoteRecord) => {
    setSelectedNote(note);
    setIsEditingNote(true);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl h-[600px] flex flex-col overflow-hidden relative border border-white/20">
        
        {isEditingNote ? (
          <NoteEditor note={selectedNote} onSave={handleSaveNote} onCancel={() => setIsEditingNote(false)} onDelete={handleDeleteNote} />
        ) : (
          <>
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white">
              <div>
                <h2 className="text-xl font-bold text-slate-900">{subject.title}</h2>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">Detail Mata Kuliah</p>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>

            <div className="flex border-b border-slate-100 px-6">
              {[
                { id: 'files', label: 'Materi', icon: FileText },
                { id: 'tasks', label: 'Tugas', icon: CheckSquare },
                { id: 'notes', label: 'Catatan', icon: StickyNote },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-5 py-4 text-sm font-bold border-b-2 transition-colors ${
                    activeTab === tab.id ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <tab.icon size={16} /> {tab.label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50">
              
              {activeTab === 'files' && (
                <div className="space-y-3">
                  {files.map((file) => (
                    <div key={file.id} className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:shadow-md transition-all group">
                      <div className="flex items-center gap-4 overflow-hidden">
                        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center font-bold text-xs uppercase shadow-sm">{file.type}</div>
                        <span className="text-sm font-medium text-slate-700 truncate">{file.name}</span>
                      </div>
                      <button onClick={() => handleOpenFile(file.path)} className="opacity-0 group-hover:opacity-100 p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-all">
                        <ExternalLink size={18} />
                      </button>
                    </div>
                  ))}
                  <button onClick={handleUpload} className="w-full mt-2 flex items-center justify-center gap-2 border-2 border-dashed border-slate-300 py-4 rounded-xl text-sm font-bold text-slate-400 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/50 transition-all">
                    <Upload size={18} /> Upload Materi Baru
                  </button>
                </div>
              )}

              {activeTab === 'tasks' && (
                <div className="space-y-4">
                  <form onSubmit={handleCreateTask} className="flex gap-3">
                    <input type="text" placeholder="Tulis tugas baru..." className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none shadow-sm" value={newTaskTitle} onChange={(e) => setNewTaskTitle(e.target.value)} />
                    <button type="submit" className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all">Tambah</button>
                  </form>
                  <div className="space-y-2">
                    {tasks.map((task) => (
                      <div key={task.id} className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${task.status === 'DONE' ? 'bg-slate-100 border-slate-100 opacity-60' : 'bg-white border-slate-200 hover:border-blue-300'}`}>
                        <button onClick={() => handleToggleTask(task)} className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-colors ${task.status === 'DONE' ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 hover:border-blue-500'}`}>
                          {task.status === 'DONE' && <CheckSquare size={14} />}
                        </button>
                        <p className={`text-sm font-medium flex-1 ${task.status === 'DONE' ? 'line-through text-slate-400' : 'text-slate-700'}`}>{task.title}</p>
                        <button onClick={() => handleDeleteTask(task.id)} className="text-slate-300 hover:text-red-500 p-2 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'notes' && (
                <div className="space-y-4">
                  <button onClick={() => openEditor()} className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-xl text-sm font-bold hover:bg-slate-800 shadow-lg shadow-slate-900/10 transition-all">
                    <Plus size={18} /> Buat Catatan Baru
                  </button>
                  <div className="grid grid-cols-2 gap-4">
                    {notes.map((note) => (
                      <div key={note.id} onClick={() => openEditor(note)} className="p-5 border border-slate-200 rounded-2xl hover:border-blue-400 hover:shadow-lg hover:-translate-y-1 cursor-pointer transition-all bg-white group h-40 flex flex-col">
                        <h4 className="font-bold text-slate-800 mb-2 truncate">{note.title}</h4>
                        <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed flex-1">{note.content || "Tidak ada konten..."}</p>
                        <p className="text-[10px] font-medium text-slate-400 mt-2 text-right">{new Date(note.updatedAt).toLocaleDateString()}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </>
        )}
      </div>
    </div>
  );
}