// src/components/modules/academy/container/ShareSubjectModal.tsx
import { useState } from 'react';
import { Share2, CheckSquare, FileText, StickyNote, ListChecks } from 'lucide-react';
import { useGameStore } from '../../../../store/useGameStore';
import { useUIStore } from '../../../../store/useUIStore';

interface Props {
  subjectId: string;
  subjectName: string;
  onClose: () => void;
}

export default function ShareSubjectModal({ subjectId, subjectName, onClose }: Props) {
  const { userName } = useGameStore();
  const { showDialog } = useUIStore();
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [opts, setOpts] = useState({
    tasks: true,
    materials: true,
    notes: true,
    syllabus: true
  });

  const handleExport = async () => {
    if (!window.api) {
      alert("API Window tidak ditemukan. Silakan restart aplikasi.");
      return;
    }

    setIsProcessing(true);
    try {
      console.log("Mencoba export subject:", subjectId, "User:", userName, "Options:", opts);
      
      // Cek apakah handler ada (Debugging)
      if (!window.api.exportSubject) {
        throw new Error("Fungsi exportSubject tidak terdaftar di Preload. Restart terminal npm run dev.");
      }

      const success = await window.api.exportSubject(subjectId, userName, {
        includeTasks: opts.tasks,
        includeMaterials: opts.materials,
        includeNotes: opts.notes,
        includeSyllabus: opts.syllabus
      });

      if (success) {
        showDialog({ title: 'Export Sukses', message: `Template "${subjectName}" berhasil disimpan.`, type: 'success' });
        onClose();
      } else {
        // Jika user menekan tombol cancel di dialog save
        console.log("Export dibatalkan user");
      }
    } catch (error: any) {
      console.error("Export Error Full Log:", error);
      
      // TAMPILKAN PESAN ERROR ASLI DISINI
      const errorMessage = error.message || error.toString() || "Terjadi kesalahan tidak dikenal.";
      
      showDialog({ 
        title: 'Gagal Export', 
        message: `Detail Error: ${errorMessage}`, // Ini akan memberitahu kita penyebabnya
        type: 'danger' 
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
          <div className="flex items-center gap-2 mb-1 opacity-80 text-xs font-bold uppercase tracking-wider">
            <Share2 size={14} /> Share Template
          </div>
          <h2 className="text-xl font-bold">{subjectName}</h2>
        </div>
        
        <div className="p-6 space-y-4">
          <p className="text-sm text-slate-600 mb-4">Pilih data yang ingin disertakan dalam file template:</p>
          
          <label className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
            <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" checked={opts.syllabus} onChange={e => setOpts({...opts, syllabus: e.target.checked})} />
            <div className="flex items-center gap-2 text-sm font-bold text-slate-700"><ListChecks size={16} className="text-blue-500" /> Silabus & Jadwal</div>
          </label>

          <label className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
            <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" checked={opts.tasks} onChange={e => setOpts({...opts, tasks: e.target.checked})} />
            <div className="flex items-center gap-2 text-sm font-bold text-slate-700"><CheckSquare size={16} className="text-green-500" /> Daftar Tugas</div>
          </label>

          <label className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
            <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" checked={opts.materials} onChange={e => setOpts({...opts, materials: e.target.checked})} />
            <div className="flex items-center gap-2 text-sm font-bold text-slate-700"><FileText size={16} className="text-orange-500" /> Materi & File</div>
          </label>

          <label className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
            <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" checked={opts.notes} onChange={e => setOpts({...opts, notes: e.target.checked})} />
            <div className="flex items-center gap-2 text-sm font-bold text-slate-700"><StickyNote size={16} className="text-yellow-500" /> Catatan Pribadi</div>
          </label>
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
          <button onClick={onClose} disabled={isProcessing} className="px-4 py-2 text-sm font-bold text-slate-500 hover:bg-slate-200 rounded-lg">Batal</button>
          <button onClick={handleExport} disabled={isProcessing} className="px-5 py-2 text-sm font-bold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-lg">
            {isProcessing ? 'Memproses...' : 'Export File .istpl'}
          </button>
        </div>
      </div>
    </div>
  );
}