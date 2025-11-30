// src/pages/settings/SettingsPage.tsx
import { useState, useEffect } from 'react';
import { User, Save, Building2, GraduationCap, Download, UploadCloud, FileInput, Share2, Loader2 } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { useUIStore } from '../../store/useUIStore';
import TemplateImportModal from '../../components/modules/settings/TemplateImportModal';

interface Container { id: string; title: string; }

export default function SettingsPage() {
  const { userName, userTitle, university, updateProfile } = useGameStore();
  const { showDialog } = useUIStore();
  
  const [name, setName] = useState(userName);
  const [title, setTitle] = useState(userTitle);
  const [uni, setUni] = useState(university);
  const [isSaved, setIsSaved] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const [importData, setImportData] = useState<any>(null);
  const [containers, setContainers] = useState<Container[]>([]);
  const [selectedExportId, setSelectedExportId] = useState('');

  useEffect(() => { loadContainers(); }, []);

  const loadContainers = async () => {
    if (window.api) {
      const data = await window.api.getContainers();
      setContainers(data);
      if (data.length > 0) setSelectedExportId(data[0].id);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(name, title, uni);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
    showDialog({ title: 'Profil Tersimpan', message: 'Identitas baru Anda telah diperbarui.', type: 'success' });
  };

  const handleBackup = async () => {
    if (!window.api) return;
    setIsProcessing(true);
    try {
      const success = await window.api.backupData();
      if (success) showDialog({ title: 'Backup Sukses', message: 'Database berhasil diamankan.', type: 'success' });
    } catch (error) {
      showDialog({ title: 'Backup Gagal', message: 'Terjadi kesalahan sistem.', type: 'danger' });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRestore = () => {
    if (!window.api) return;
    showDialog({
      title: 'Restore Data?',
      message: 'PERINGATAN: Data saat ini akan ditimpa total oleh file backup. Aplikasi akan restart.',
      type: 'danger',
      onConfirm: async () => {
        setIsProcessing(true);
        try {
          await window.api.restoreData();
        } catch (error) {
          showDialog({ title: 'Restore Gagal', message: 'File backup tidak valid.', type: 'danger' });
          setIsProcessing(false);
        }
      }
    });
  };

  const handleSelectTemplate = async () => {
    if (!window.api) return;
    try {
      const data = await window.api.readTemplate();
      if (data) {
        setImportData(data);
      }
    } catch (error) {
      console.error(error);
      showDialog({ title: 'File Tidak Valid', message: 'File rusak atau bukan template Isomer yang valid.', type: 'danger' });
    }
  };

  const executeImport = async (options: any) => {
    if (!window.api || !importData) return;
    setIsProcessing(true);
    try {
      await window.api.importTemplate(importData, options);
      setImportData(null);
      loadContainers();
      showDialog({ 
        title: 'Import Berhasil', 
        message: `Template "${importData.metadata.name}" berhasil diimport.`, 
        type: 'success' 
      });
    } catch (error) {
      showDialog({ title: 'Import Gagal', message: 'Gagal menulis data ke database.', type: 'danger' });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleExport = async () => {
    if (!window.api || !selectedExportId) return;
    setIsProcessing(true);
    try {
      const success = await window.api.exportSemester(selectedExportId, name);
      if (success) {
        showDialog({ title: 'Export Berhasil', message: 'Template berhasil disimpan.', type: 'success' });
      }
    } catch (error) {
      showDialog({ title: 'Export Gagal', message: 'Terjadi kesalahan.', type: 'danger' });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-10">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Pengaturan</h1>
        <p className="text-slate-500 mt-1">Kelola profil, data, dan template.</p>
      </div>

      <form onSubmit={handleSave} className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-yellow-400" />
        <h2 className="font-bold text-slate-900 border-b border-slate-100 pb-4">Profil Pengguna</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2"><User size={14} /> Nama Panggilan</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2"><GraduationCap size={14} /> Gelar</label>
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2"><Building2 size={14} /> Universitas</label>
              <input type="text" value={uni} onChange={(e) => setUni(e.target.value)} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
            </div>
          </div>
        </div>
        <div className="flex justify-end pt-2">
           <button type="submit" className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white transition-all shadow-lg shadow-blue-500/30 ${isSaved ? 'bg-green-500' : 'bg-blue-600 hover:bg-blue-700'}`}>
             <Save size={18} /> {isSaved ? 'Tersimpan!' : 'Simpan Profil'}
           </button>
        </div>
      </form>

      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-6">
        <h2 className="font-bold text-slate-900 border-b border-slate-100 pb-4 flex items-center gap-2">
          <Share2 size={18} className="text-blue-600" /> Share Template
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-blue-50 p-5 rounded-xl border border-blue-100 flex flex-col justify-between">
            <div className="mb-4">
              <h3 className="font-bold text-blue-900">Import Template</h3>
              <p className="text-xs text-blue-700 mt-1">
                Masukkan file <strong>.istpl</strong> dari teman untuk menyalin semester mereka.
              </p>
            </div>
            <button 
              onClick={handleSelectTemplate}
              className="w-full px-4 py-2.5 bg-white border border-blue-200 text-blue-700 font-bold rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm flex items-center justify-center gap-2"
            >
              <FileInput size={16} /> Pilih File
            </button>
          </div>

          <div className="bg-indigo-50 p-5 rounded-xl border border-indigo-100 flex flex-col justify-between">
            <div className="mb-4">
              <h3 className="font-bold text-indigo-900">Export Template</h3>
              <p className="text-xs text-indigo-700 mt-1 mb-2">
                Pilih semester yang ingin dibagikan:
              </p>
              <select 
                className="w-full px-3 py-2 rounded-lg text-sm border border-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={selectedExportId}
                onChange={(e) => setSelectedExportId(e.target.value)}
              >
                {containers.length === 0 && <option value="">Belum ada semester</option>}
                {containers.map(c => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>
            <button 
              onClick={handleExport}
              disabled={containers.length === 0 || isProcessing}
              className="w-full px-4 py-2.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-sm flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? <Loader2 size={16} className="animate-spin" /> : <><Share2 size={16} /> Export File</>}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-6">
        <h2 className="font-bold text-slate-900 border-b border-slate-100 pb-4">System Backup</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button onClick={handleBackup} disabled={isProcessing} className="p-4 bg-slate-50 border border-slate-200 rounded-xl hover:border-blue-400 hover:bg-white transition-all text-left group">
            <div className="flex items-center gap-2 font-bold text-slate-700 group-hover:text-blue-600 mb-1"><Download size={18} /> Backup Database</div>
            <p className="text-xs text-slate-500">Simpan seluruh data ke file .db aman.</p>
          </button>
          <button onClick={handleRestore} disabled={isProcessing} className="p-4 bg-red-50/50 border border-red-100 rounded-xl hover:border-red-300 hover:bg-white transition-all text-left group">
            <div className="flex items-center gap-2 font-bold text-red-700 group-hover:text-red-600 mb-1"><UploadCloud size={18} /> Restore Database</div>
            <p className="text-xs text-red-600/70">Timpa data saat ini dengan backup.</p>
          </button>
        </div>
      </div>

      {importData && (
        <TemplateImportModal 
          data={importData}
          containers={containers} // Passing containers untuk cek duplikat
          existingTitles={containers.map(c => c.title)}
          onClose={() => setImportData(null)} 
          onConfirm={executeImport}
          isProcessing={isProcessing}
        />
      )}
    </div>
  );
}