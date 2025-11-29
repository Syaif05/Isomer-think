// src/components/modules/academy/TabTasks.tsx
import { useEffect, useState } from 'react';
import { CheckSquare, Trash2, Loader2, Calendar, FileText, Download, Clock, AlertTriangle, Upload, X } from 'lucide-react';
import { useGameStore } from '../../../store/useGameStore';
import { useUIStore } from '../../../store/useUIStore';
import { format, differenceInDays, differenceInHours } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';

interface Props { subjectId: string; }

export default function TabTasks({ subjectId }: Props) {
  const { addXP, incrementTaskCount } = useGameStore();
  const { showDialog } = useUIStore();
  const [tasks, setTasks] = useState<any[]>([]);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  
  // State Form Tambah Tugas
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [deadline, setDeadline] = useState('');
  const [fileToUpload, setFileToUpload] = useState<any>(null); // Menyimpan info file sementara

  // State Detail Modal
  const [selectedTask, setSelectedTask] = useState<any>(null);

  useEffect(() => { load(); }, [subjectId]);
  
  const load = async () => window.api && setTasks(await window.api.getTasks(subjectId));

  // --- LOGIC ---

  const handleSelectFile = async () => {
    if (!window.api) return;
    const file = await window.api.selectFile();
    if (file) setFileToUpload(file);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !window.api) return;

    const deadObj = deadline ? new Date(deadline) : undefined;
    
    // 1. Buat Tugas
    const newTask = await window.api.createTask(subjectId, title, undefined, desc, undefined, deadObj);
    
    // 2. Upload File (Jika ada) - Mengaitkan file ke taskId yang baru dibuat
    if (fileToUpload && newTask) {
      await window.api.addFile(subjectId, fileToUpload.path, fileToUpload.name, undefined, newTask.id);
    }

    // Reset Form
    setTitle('');
    setDesc('');
    setDeadline('');
    setFileToUpload(null);
    setIsAdding(false);
    load();
    showDialog({ title: 'Tugas Dibuat', message: 'Tugas baru berhasil ditambahkan.', type: 'success' });
  };

  const handleToggle = async (task: any, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.api || loadingId) return;
    
    const targetStatus = task.status === 'TODO' ? 'DONE' : 'TODO';
    setLoadingId(task.id); 

    try {
      await window.api.updateTaskStatus(task.id, targetStatus);
      if (targetStatus === 'DONE') {
        addXP(15);
        incrementTaskCount();
      } else {
        addXP(-15); 
      }
      await load();
      // Update selectedTask juga jika sedang dibuka
      if (selectedTask && selectedTask.id === task.id) {
        setSelectedTask({ ...selectedTask, status: targetStatus });
      }
    } catch (error) {
      console.error("Gagal update task", error);
    } finally {
      setLoadingId(null);
    }
  };

  const handleDelete = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    showDialog({
      title: 'Hapus Tugas', message: 'Hapus permanen?', type: 'danger',
      onConfirm: async () => { await window.api.deleteTask(id); load(); setSelectedTask(null); }
    });
  };

  // Helper untuk Warna Countdown
  const getDeadlineInfo = (deadlineStr: string) => {
    const now = new Date();
    const dead = new Date(deadlineStr);
    const hoursLeft = differenceInHours(dead, now);
    const daysLeft = differenceInDays(dead, now);

    if (hoursLeft < 0) return { text: 'Terlewat', color: 'text-red-600 bg-red-50 border-red-100', icon: AlertTriangle };
    if (hoursLeft < 24) return { text: `${hoursLeft} Jam Lagi`, color: 'text-red-600 bg-red-50 border-red-100 animate-pulse', icon: Clock };
    if (daysLeft < 3) return { text: `${daysLeft} Hari Lagi`, color: 'text-orange-600 bg-orange-50 border-orange-100', icon: Clock };
    return { text: `${daysLeft} Hari Lagi`, color: 'text-green-600 bg-green-50 border-green-100', icon: Calendar };
  };

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 pb-20">
      
      {/* Tombol Buat Tugas */}
      {!isAdding ? (
        <button onClick={() => setIsAdding(true)} className="w-full py-3 border-2 border-dashed border-slate-300 rounded-xl text-slate-500 font-bold hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all flex items-center justify-center gap-2">
          <CheckSquare size={18} /> Tambah Tugas Baru
        </button>
      ) : (
        <form onSubmit={handleAdd} className="bg-slate-50 p-4 rounded-xl border border-slate-200 animate-in slide-in-from-top-2">
          <div className="space-y-3">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase">Judul Tugas</label>
              <input autoFocus required type="text" className="w-full mt-1 px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={title} onChange={e => setTitle(e.target.value)} placeholder="Contoh: Laporan Akhir" />
            </div>
            
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase">Deskripsi (Opsional)</label>
              <textarea className="w-full mt-1 px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none h-20 resize-none" value={desc} onChange={e => setDesc(e.target.value)} placeholder="Catatan tambahan..." />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Deadline</label>
                <input type="date" className="w-full mt-1 px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={deadline} onChange={e => setDeadline(e.target.value)} />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Lampiran File</label>
                <div 
                  onClick={handleSelectFile}
                  className="mt-1 w-full px-3 py-2 border bg-white rounded-lg text-sm cursor-pointer hover:bg-slate-100 flex items-center gap-2 truncate"
                >
                  <Upload size={14} className="text-slate-400" />
                  <span className="truncate text-slate-600">{fileToUpload ? fileToUpload.name : "Pilih File..."}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-slate-200">
            <button type="button" onClick={() => setIsAdding(false)} className="px-3 py-2 text-sm font-bold text-slate-500 hover:bg-slate-200 rounded-lg">Batal</button>
            <button type="submit" className="px-4 py-2 text-sm font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-lg">Simpan Tugas</button>
          </div>
        </form>
      )}
      
      {/* List Tasks */}
      <div className="space-y-3">
        {tasks.map((task) => {
          const deadlineInfo = task.deadline && task.status !== 'DONE' ? getDeadlineInfo(task.deadline) : null;

          return (
            <div 
              key={task.id} 
              onClick={() => setSelectedTask(task)}
              className={`relative flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all hover:shadow-md group ${
                task.status === 'DONE' ? 'bg-slate-50 border-slate-100 opacity-60' : 'bg-white border-slate-200 hover:border-blue-300'
              }`}
            >
              <button 
                onClick={(e) => handleToggle(task, e)} 
                disabled={loadingId === task.id}
                className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-colors flex-shrink-0 ${
                  task.status === 'DONE' ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 hover:border-blue-500'
                }`}
              >
                {loadingId === task.id ? <Loader2 size={12} className="animate-spin text-slate-400" /> : (task.status === 'DONE' && <CheckSquare size={14} />)}
              </button>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className={`text-sm font-bold truncate ${task.status === 'DONE' ? 'line-through text-slate-400' : 'text-slate-800'}`}>{task.title}</p>
                  {task.syllabusItem && (
                    <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded border border-slate-200 font-bold flex-shrink-0">
                      P{task.syllabusItem.week}
                    </span>
                  )}
                </div>
                
                {/* Countdown Badge */}
                {deadlineInfo && (
                  <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold border ${deadlineInfo.color}`}>
                    <deadlineInfo.icon size={10} />
                    {deadlineInfo.text}
                  </div>
                )}
              </div>
              
              <button onClick={(e) => handleDelete(task.id, e)} className="text-slate-300 hover:text-red-500 p-2 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                <Trash2 size={18} />
              </button>
            </div>
          );
        })}
        
        {tasks.length === 0 && !isAdding && (
          <div className="text-center py-10 opacity-50">
            <CheckSquare size={48} className="mx-auto mb-2 text-slate-300" />
            <p className="text-sm font-medium text-slate-500">Belum ada tugas.</p>
          </div>
        )}
      </div>

      {/* MODAL DETAIL TUGAS */}
      {selectedTask && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedTask(null)} />
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative z-[160] animate-in zoom-in-95 overflow-hidden flex flex-col max-h-[80vh]">
            
            <div className="p-6 border-b border-slate-100 bg-slate-50">
              <div className="flex justify-between items-start mb-2">
                <h3 className={`text-xl font-bold leading-tight ${selectedTask.status === 'DONE' ? 'text-slate-400 line-through' : 'text-slate-900'}`}>{selectedTask.title}</h3>
                <button onClick={() => setSelectedTask(null)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-3">
                {selectedTask.syllabusItem && (
                  <span className="text-xs bg-white text-slate-600 px-2 py-1 rounded-lg font-bold border border-slate-200">
                    Pertemuan {selectedTask.syllabusItem.week}
                  </span>
                )}
                {selectedTask.deadline && (
                  <span className="text-xs bg-white text-slate-600 px-2 py-1 rounded-lg font-bold border border-slate-200 flex items-center gap-1">
                    <Clock size={12} /> Deadline: {format(new Date(selectedTask.deadline), 'dd MMM yyyy', { locale: idLocale })}
                  </span>
                )}
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Deskripsi</h4>
                <div className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 whitespace-pre-wrap">
                  {selectedTask.description || "Tidak ada deskripsi tambahan."}
                </div>
              </div>

              {selectedTask.files && selectedTask.files.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Lampiran File</h4>
                  <div className="space-y-2">
                    {selectedTask.files.map((file: any) => (
                      <div key={file.id} className="flex items-center justify-between p-3 border border-slate-200 rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-all cursor-pointer group" onClick={() => window.api?.openFile(file.path)}>
                        <div className="flex items-center gap-3 overflow-hidden">
                          <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold text-[10px] uppercase">{file.type}</div>
                          <span className="text-sm font-bold text-slate-700 truncate">{file.name}</span>
                        </div>
                        <Download size={18} className="text-slate-400 group-hover:text-blue-600" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 bg-white border-t border-slate-100 flex justify-between items-center">
              <button onClick={(e) => { handleDelete(selectedTask.id, e); }} className="text-red-500 hover:bg-red-50 px-3 py-2 rounded-lg text-sm font-bold transition-colors">
                Hapus Tugas
              </button>
              
              <button 
                onClick={(e) => handleToggle(selectedTask, e)}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold text-white shadow-lg transition-all flex items-center gap-2 ${
                  selectedTask.status === 'DONE' ? 'bg-green-500 hover:bg-green-600' : 'bg-slate-900 hover:bg-slate-800'
                }`}
              >
                {selectedTask.status === 'DONE' ? <><CheckSquare size={16} /> Selesai</> : 'Tandai Selesai'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}