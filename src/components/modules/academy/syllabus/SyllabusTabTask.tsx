// src/components/modules/academy/syllabus/SyllabusTabTask.tsx
import { useState } from 'react';
import { Plus, Upload, X } from 'lucide-react';
import { useUIStore } from '../../../../store/useUIStore';

interface Props {
  subjectId: string;
  syllabusId: string;
  week: number;
}

export default function SyllabusTabTask({ subjectId, syllabusId, week }: Props) {
  const { showDialog } = useUIStore();
  
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [taskStart, setTaskStart] = useState(new Date().toISOString().split('T')[0]);
  const [taskDead, setTaskDead] = useState('');
  const [taskFile, setTaskFile] = useState<any>(null);

  const handleSelectTaskFile = async () => {
    if (!window.api) return;
    const file = await window.api.selectFile();
    if (file) setTaskFile(file);
  };

  const handleAddTask = async () => {
    if (!window.api || !taskTitle.trim()) return;
    
    const startObj = taskStart ? new Date(taskStart) : undefined;
    const deadObj = taskDead ? new Date(taskDead) : undefined;

    const task = await window.api.createTask(subjectId, taskTitle, syllabusId, taskDesc, startObj, deadObj);
    
    if (taskFile && task) {
      await window.api.addFile(subjectId, taskFile.path, taskFile.name, undefined, task.id);
    }

    setTaskTitle('');
    setTaskDesc('');
    setTaskDead('');
    setTaskFile(null);
    
    showDialog({ 
      title: 'Tugas Dibuat', 
      message: `Tugas berhasil ditambahkan ke Pertemuan ${week}. Cek tab Tugas untuk detailnya.`, 
      type: 'success' 
    });
  };

  return (
    <div className="space-y-3">
      <div>
        <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Nama Tugas</label>
        <input autoFocus type="text" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Contoh: Laporan Bab 1" value={taskTitle} onChange={e => setTaskTitle(e.target.value)} />
      </div>
      <div>
        <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Deskripsi (Opsional)</label>
        <textarea className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none h-20 resize-none" placeholder="Instruksi tugas..." value={taskDesc} onChange={e => setTaskDesc(e.target.value)} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Mulai</label>
          <input type="date" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={taskStart} onChange={e => setTaskStart(e.target.value)} />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Deadline</label>
          <input type="date" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={taskDead} onChange={e => setTaskDead(e.target.value)} />
        </div>
      </div>
      
      <div>
        <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Upload File (Opsional)</label>
        <div 
          onClick={handleSelectTaskFile}
          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white cursor-pointer hover:bg-slate-50 flex items-center gap-2"
        >
          <Upload size={14} className="text-slate-400" />
          <span className="truncate text-slate-600">{taskFile ? taskFile.name : "Pilih File Pendukung..."}</span>
          {taskFile && <X size={14} className="ml-auto text-slate-400 hover:text-red-500" onClick={(e) => { e.stopPropagation(); setTaskFile(null); }} />}
        </div>
      </div>

      <button onClick={handleAddTask} className="w-full bg-blue-600 text-white py-2.5 rounded-lg text-sm font-bold hover:bg-blue-700 transition-all shadow-md mt-2 flex items-center justify-center gap-2">
        <Plus size={16} /> Buat Tugas
      </button>
    </div>
  );
}