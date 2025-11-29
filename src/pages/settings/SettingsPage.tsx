// src/pages/settings/SettingsPage.tsx
import { useState } from 'react';
import { User, Save, Building2, GraduationCap, Download, UploadCloud } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { useUIStore } from '../../store/useUIStore'; // 1. Import UI Store

export default function SettingsPage() {
  const { userName, userTitle, university, updateProfile } = useGameStore();
  const { showDialog } = useUIStore(); // 2. Init
  
  const [name, setName] = useState(userName);
  const [title, setTitle] = useState(userTitle);
  const [uni, setUni] = useState(university);
  const [isSaved, setIsSaved] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(name, title, uni);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
    showDialog({ title: 'Profil Tersimpan', message: 'Identitas baru Anda telah diperbarui di seluruh aplikasi.', type: 'success' });
  };

  const handleBackup = async () => {
    if (!window.api) return;
    setIsProcessing(true);
    try {
      const success = await window.api.backupData();
      if (success) {
        showDialog({ title: 'Backup Sukses', message: 'File database berhasil diamankan.', type: 'success' });
      }
    } catch (error) {
      showDialog({ title: 'Backup Gagal', message: 'Terjadi kesalahan saat menyimpan file.', type: 'danger' });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRestore = () => {
    if (!window.api) return;
    // Ganti confirm native dengan Isomer Dialog
    showDialog({
      title: 'Restore Data?',
      message: 'PERINGATAN: Semua data saat ini akan ditimpa dengan data dari file backup. Aplikasi akan restart otomatis.',
      type: 'danger',
      onConfirm: async () => {
        setIsProcessing(true);
        try {
          await window.api.restoreData();
        } catch (error) {
          showDialog({ title: 'Restore Gagal', message: 'File backup mungkin rusak atau tidak valid.', type: 'danger' });
          setIsProcessing(false);
        }
      }
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Pengaturan</h1>
        <p className="text-slate-500 mt-1">Kelola profil dan data aplikasi.</p>
      </div>

      <form onSubmit={handleSave} className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-yellow-400" />
        <h2 className="font-bold text-slate-900 border-b border-slate-100 pb-4">Profil Pengguna</h2>
        
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2"><User size={14} /> Nama Panggilan</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2"><GraduationCap size={14} /> Status / Gelar</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2"><Building2 size={14} /> Universitas</label>
          <input type="text" value={uni} onChange={(e) => setUni(e.target.value)} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
        </div>
        <div className="flex justify-end pt-4">
           <button type="submit" className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white transition-all shadow-lg shadow-blue-500/30 ${isSaved ? 'bg-green-500' : 'bg-blue-600 hover:bg-blue-700'}`}>
             <Save size={18} /> {isSaved ? 'Tersimpan!' : 'Simpan Profil'}
           </button>
        </div>
      </form>

      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-6">
        <h2 className="font-bold text-slate-900 border-b border-slate-100 pb-4">Manajemen Data</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 hover:border-blue-300 transition-colors">
            <div className="flex items-center gap-2 mb-2 text-slate-900 font-bold">
              <Download size={18} /> Backup Data
            </div>
            <p className="text-xs text-slate-500 mb-5 leading-relaxed">Simpan seluruh data (Semester, Tugas, Catatan) ke file .db yang aman.</p>
            <button 
              type="button" 
              onClick={handleBackup} 
              disabled={isProcessing}
              className="w-full py-2.5 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-bold hover:bg-white hover:text-blue-600 hover:border-blue-400 transition-all shadow-sm"
            >
              Download Backup
            </button>
          </div>

          <div className="p-5 bg-red-50/50 rounded-xl border border-red-100 hover:border-red-300 transition-colors">
            <div className="flex items-center gap-2 mb-2 text-red-900 font-bold">
              <UploadCloud size={18} /> Restore Data
            </div>
            <p className="text-xs text-red-700/70 mb-5 leading-relaxed">Kembalikan data dari file backup. Data saat ini akan tertimpa permanen.</p>
            <button 
              type="button" 
              onClick={handleRestore}
              disabled={isProcessing}
              className="w-full py-2.5 bg-white border border-red-200 text-red-600 rounded-lg text-sm font-bold hover:bg-red-50 transition-all shadow-sm"
            >
              Restore File
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}